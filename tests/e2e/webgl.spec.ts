import { test, expect } from '@playwright/test'

test.describe('WebGL unavailability and context loss handling', () => {
  test('renders static fallbacks and keeps essential content intact when WebGL is unavailable', async ({ page }) => {
    const pageErrors: string[] = []
    page.on('pageerror', (err) => pageErrors.push(err.message))

    await page.addInitScript(() => {
      const originalGetContext = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
        if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
          return null
        }
        return originalGetContext.call(this, type, ...(args as []))
      }
    })

    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('domcontentloaded')

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('navigation')).toBeVisible()
    await expect(page.getByTestId('computers-fallback')).toBeVisible()

    await expect(page.getByTestId('tech-section')).toBeVisible()
    expect(await page.getByTestId('ball-fallback').count()).toBeGreaterThan(0)

    const contactHeading = page.getByRole('heading', { name: 'Contact.' })
    await contactHeading.scrollIntoViewIfNeeded()
    await expect(contactHeading).toBeVisible()
    await expect(page.getByTestId('earth-fallback')).toBeVisible()
    await expect(page.getByTestId('stars-fallback')).toBeAttached()
    await expect(page.locator('footer')).toBeVisible()

    expect(pageErrors).toEqual([])
  })

  test('handles WebGL context loss on initialized canvases without blanking essential content', async ({ page }) => {
    const pageErrors: string[] = []
    page.on('pageerror', (err) => pageErrors.push(err.message))

    await page.addInitScript(() => {
      const captured: Array<{
        canvas: HTMLCanvasElement
        ext: { loseContext: () => void } | null
      }> = []
      const originalGetContext = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
        const ctx = originalGetContext.call(this, type, ...(args as []))
        if (ctx && (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl')) {
          const gl = ctx as WebGLRenderingContext
          const ext =
            typeof gl.getExtension === 'function' ? gl.getExtension('WEBGL_lose_context') : null
          captured.push({ canvas: this, ext })
        }
        return ctx
      }
      ;(window as unknown as { __capturedWebGL?: typeof captured }).__capturedWebGL = captured
    })

    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await expect(page.locator('canvas').first()).toBeVisible()
    // Allow R3F onCreated listeners to attach to live DOM canvases
    await expect
      .poll(
        () =>
          page.evaluate(() => {
            const entries =
              (
                window as unknown as {
                  __capturedWebGL?: Array<{ canvas: HTMLCanvasElement }>
                }
              ).__capturedWebGL || []
            return entries.filter((e) => e.canvas.isConnected).length
          }),
        { timeout: 10000 },
      )
      .toBeGreaterThan(0)
    await page.waitForTimeout(300)

    const lossMode = await page.evaluate(() => {
      const entries =
        (
          window as unknown as {
            __capturedWebGL?: Array<{
              canvas: HTMLCanvasElement
              ext: { loseContext: () => void } | null
            }>
          }
        ).__capturedWebGL || []

      let realExtensionCount = 0
      let syntheticCount = 0

      for (const entry of entries) {
        if (!entry.canvas.isConnected) continue
        if (entry.ext) {
          try {
            entry.ext.loseContext()
            realExtensionCount += 1
          } catch {
            entry.canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true }))
            syntheticCount += 1
          }
        } else {
          entry.canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true }))
          syntheticCount += 1
        }
      }

      return {
        totalCaptured: entries.length,
        realExtensionCount,
        syntheticCount,
      }
    })

    console.log('WEBGL_CONTEXT_LOSS_MODE=' + JSON.stringify(lossMode))
    expect(lossMode.realExtensionCount + lossMode.syntheticCount).toBeGreaterThan(0)

    await expect(page.getByTestId('computers-fallback')).toBeVisible({ timeout: 10000 })
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('navigation')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Contact.' })).toBeAttached()
    await expect(page.locator('footer')).toBeAttached()
    expect(pageErrors).toEqual([])
  })
})
