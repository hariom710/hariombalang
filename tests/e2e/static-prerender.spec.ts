import { test, expect } from '@playwright/test'

const ESSENTIAL_HEADINGS = [
  'Overview.',
  'Education.',
  'Experience',
  'Projects.',
  'Certificates.',
  'Coding Profiles.',
  'Contact.',
]

test.describe('Phase 05 Static Rendering Architecture (AT-058 / ADR-001)', () => {
  test('serves raw prerendered HTML containing all essential content before JS executes', async ({ request }) => {
    const response = await request.get('/')
    expect(response.status()).toBe(200)

    const html = await response.text()
    expect(html).toContain('data-prerendered="true"')
    expect(html).toContain('data-hydrated="false"')
    expect(html).toContain('Hariom')
    for (const marker of ESSENTIAL_HEADINGS) {
      expect(html).toContain(marker)
    }
    expect(html).toContain('https://drive.google.com/file/d/')
    expect(html).toContain('hariombalang')
    expect(html).not.toMatch(/<link[^>]+rel="canonical"[^>]+harry-portfolio\.git/i)
    expect(html).toContain('property="og:image"')
    expect(html).toContain('name="google-site-verification"')
    expect(html).toMatch(/<meta[^>]+name="x-build-commit"[^>]+content="[^"]+"/i)

    const buildInfoRes = await request.get('/build-info.json')
    expect(buildInfoRes.status()).toBe(200)
    const buildInfo = await buildInfoRes.json()
    expect(buildInfo.commit).toBeTruthy()
    expect(buildInfo.nodeVersion).toMatch(/^v\d+/)
    expect(buildInfo.builtAt).toBeTruthy()

    const jsonLdMatch = html.match(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i)
    expect(jsonLdMatch).not.toBeNull()
    const jsonLd = JSON.parse(jsonLdMatch![1])
    expect(jsonLd['@type']).toBe('Person')
    expect(jsonLd.name).toBe('Hariom Balang')
    expect(jsonLd.worksFor?.name).toBe('Capgemini')
    expect(jsonLd.sameAs).toContain('https://github.com/hariom710')

    const ogImgRes = await request.get('/og-image.png')
    expect(ogImgRes.status()).toBe(200)
    const robotsRes = await request.get('/robots.txt')
    expect(robotsRes.status()).toBe(200)
    expect(await robotsRes.text()).toContain('User-agent:')
  })

  test('renders visible essential portfolio content with JavaScript completely disabled', async ({ browser }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 1280, height: 800 },
    })
    const page = await context.newPage()

    await page.goto('/')
    await expect(page.locator('#root')).toHaveAttribute('data-prerendered', 'true')
    await expect(page.locator('#root')).toHaveAttribute('data-hydrated', 'false')

    const h1 = page.getByRole('heading', { level: 1 })
    await expect(h1).toBeVisible()
    await expect(h1).toContainText('Hariom')

    for (const headingName of ESSENTIAL_HEADINGS) {
      const heading = page.getByRole('heading', { name: headingName })
      await heading.scrollIntoViewIfNeeded()
      await expect(heading).toBeVisible()
      const opacity = await heading.evaluate((el) => Number(getComputedStyle(el).opacity))
      expect(opacity).toBeGreaterThanOrEqual(0.99)
    }

    await expect(page.getByTestId('computers-fallback')).toBeVisible()
    await expect(page.getByTestId('earth-fallback')).toBeVisible()
    await expect(page.locator('form input[name="email"]')).toBeVisible()
    await expect(page.locator('footer')).toBeVisible()

    await context.close()
  })

  test('preserves visible essential content when client JS chunks fail to load', async ({ page }) => {
    const abortedJs: string[] = []
    await page.route('**/assets/*.js', (route) => {
      abortedJs.push(route.request().url())
      return route.abort('failed')
    })

    await page.goto('/')
    expect(abortedJs.length).toBeGreaterThanOrEqual(1)
    await expect(page.locator('#root')).toHaveAttribute('data-hydrated', 'false')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    for (const headingName of ['Overview.', 'Experience', 'Projects.', 'Contact.']) {
      const heading = page.getByRole('heading', { name: headingName })
      await heading.scrollIntoViewIfNeeded()
      await expect(heading).toBeVisible()
    }
  })

  test('hydrates cleanly without hydration mismatch errors or content removal', async ({ page }) => {
    const pageErrors: string[] = []
    const hydrationIssues: string[] = []

    page.on('pageerror', (err) => pageErrors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error' || msg.type() === 'warning') {
        const text = msg.text()
        if (/hydrat|did not match|418|425/i.test(text)) {
          hydrationIssues.push(text)
        }
      }
    })

    await page.goto('/')
    await expect(page.locator('#root')).toHaveAttribute('data-prerendered', 'true')
    await expect(page.locator('#root')).toHaveAttribute('data-hydrated', 'true')

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    for (const headingName of ESSENTIAL_HEADINGS) {
      const heading = page.getByRole('heading', { name: headingName })
      await heading.scrollIntoViewIfNeeded()
      await expect(heading).toBeVisible()
    }

    expect(hydrationIssues).toEqual([])
    expect(pageErrors).toEqual([])
  })
})
