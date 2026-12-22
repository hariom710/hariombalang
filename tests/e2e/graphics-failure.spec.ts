import { test, expect } from '@playwright/test'

test.describe('Graphics failure injection & external link security', () => {
  test('isolates desktop computer GLTF model request failure', async ({ page }) => {
    const intercepted: string[] = []
    const pageErrors: string[] = []
    page.on('pageerror', (err) => pageErrors.push(err.message))

    await page.route('**/desktop_pc/**', (route) => {
      intercepted.push(route.request().url())
      return route.abort('failed')
    })

    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')

    await expect.poll(() => intercepted.length, { timeout: 15000 }).toBeGreaterThan(0)
    await expect(page.getByTestId('computers-fallback')).toBeVisible({ timeout: 15000 })

    await expect(page.locator('#root > *')).not.toHaveCount(0)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('navigation')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Contact.' })).toBeAttached()
    await expect(page.locator('footer')).toBeAttached()
    expect(pageErrors).toEqual([])
  })

  test('isolates Earth GLTF model request failure while keeping contact form usable', async ({ page }) => {
    const intercepted: string[] = []
    const pageErrors: string[] = []
    page.on('pageerror', (err) => pageErrors.push(err.message))

    await page.route('**/planet/**', (route) => {
      intercepted.push(route.request().url())
      return route.abort('failed')
    })

    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')

    const contactHeading = page.getByRole('heading', { name: 'Contact.' })
    await contactHeading.scrollIntoViewIfNeeded()

    await expect.poll(() => intercepted.length, { timeout: 15000 }).toBeGreaterThan(0)
    await expect(page.getByTestId('earth-fallback')).toBeVisible({ timeout: 15000 })
    await expect(contactHeading).toBeVisible()
    await expect(page.locator('form')).toBeVisible()
    await expect(page.getByRole('heading', { level: 1 })).toBeAttached()
    expect(pageErrors).toEqual([])
  })

  test('isolates technology SVG texture request failures without crashing page', async ({ page }) => {
    const intercepted: string[] = []
    const pageErrors: string[] = []
    page.on('pageerror', (err) => pageErrors.push(err.message))

    await page.route('**/assets/*.svg*', (route) => {
      const url = route.request().url()
      if (!url.includes('logo')) {
        intercepted.push(url)
        return route.abort('failed')
      }
      return route.continue()
    })

    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')

    const techSection = page.getByTestId('tech-section')
    await techSection.scrollIntoViewIfNeeded()

    await expect.poll(() => intercepted.length, { timeout: 15000 }).toBeGreaterThan(0)
    await expect(techSection).toBeVisible()
    await expect(page.getByRole('heading', { level: 1 })).toBeAttached()
    await expect(page.locator('form')).toBeAttached()
    await expect(page.locator('footer')).toBeAttached()
    expect(pageErrors).toEqual([])
  })

  test('Stars geometry renders without computeBoundingSphere NaN console errors', async ({ page }) => {
    const nanErrors: string[] = []
    const pageErrors: string[] = []
    page.on('pageerror', (err) => pageErrors.push(err.message))
    page.on('console', (msg) => {
      const text = msg.text()
      if (/computeBoundingSphere|Computed radius is NaN/i.test(text)) {
        nanErrors.push(text)
      }
    })

    await page.goto('/')
    const footer = page.locator('footer')
    await footer.scrollIntoViewIfNeeded()
    await page.waitForTimeout(500)

    expect(nanErrors).toEqual([])
    expect(pageErrors).toEqual([])
  })

  test('enforces noopener and noreferrer on all window.open calls and external anchors (SEC-06)', async ({ page }) => {
    await page.addInitScript(() => {
      const calls: Array<{ url: string; target: string; features: string }> = []
      window.open = ((url?: string | URL, target?: string, features?: string) => {
        calls.push({
          url: String(url || ''),
          target: String(target || ''),
          features: String(features || ''),
        })
        return null
      }) as typeof window.open
      ;(window as unknown as { __windowOpenCalls?: typeof calls }).__windowOpenCalls = calls
    })

    await page.goto('/')

    // Trigger window.open on Works card icon button and Certificates card icon button
    const worksButtons = page.locator('#works').locator('..').locator('.card-img_hover > button')
    await worksButtons.first().scrollIntoViewIfNeeded()
    await expect(worksButtons.first()).toBeVisible()
    await worksButtons.first().click()

    const certButtons = page.locator('#certificates').locator('..').locator('.card-img_hover > button')
    await certButtons.first().scrollIntoViewIfNeeded()
    await expect(certButtons.first()).toBeVisible()
    await certButtons.first().click()

    const openCalls = await page.evaluate(
      () =>
        (window as unknown as {
          __windowOpenCalls?: Array<{ url: string; target: string; features: string }>
        }).__windowOpenCalls || [],
    )

    expect(openCalls.length).toBe(2)
    for (const call of openCalls) {
      expect(call.target).toBe('_blank')
      expect(call.features).toContain('noopener')
      expect(call.features).toContain('noreferrer')
    }

    const externalAnchors = await page.locator('a[target="_blank"]').all()
    expect(externalAnchors.length).toBeGreaterThan(0)
    for (const anchor of externalAnchors) {
      const rel = (await anchor.getAttribute('rel')) || ''
      expect(rel).toContain('noopener')
      expect(rel).toContain('noreferrer')
    }
  })
})
