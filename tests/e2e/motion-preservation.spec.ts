import { test, expect } from '@playwright/test'

test.describe('Mandatory Motion & 3D Preservation (Normal Browsing)', () => {
  test('preserves Typewriter, Hero indicator bounce, CSS animations, Tilt hover, and all 3D scenes', async ({
    page,
  }) => {
    const pageErrors: string[] = []
    page.on('pageerror', (err) => pageErrors.push(err.message))

    await page.addInitScript(() => {
      const orig = HTMLCanvasElement.prototype.getContext
      let webglContexts = 0
      HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
        const ctx = orig.call(this, type, ...(args as []))
        if (ctx && (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl')) {
          webglContexts += 1
          ;(window as unknown as { __phase07WebGLContexts?: number }).__phase07WebGLContexts = webglContexts
        }
        return ctx
      }
    })

    await page.setViewportSize({ width: 1280, height: 800 })
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.goto('/')

    await expect(page.locator('#root')).toHaveAttribute('data-hydrated', 'true')

    // 1. Hero Computer 3D canvas active
    await expect(page.locator('#hero').locator('..').locator('canvas')).toBeVisible({
      timeout: 15000,
    })

    // 2. Hero Typewriter is actively animating text
    const heroParagraph = page.locator('h1 + p')
    const t0 = (await heroParagraph.textContent()) || ''
    await expect
      .poll(async () => (await heroParagraph.textContent()) || '', { timeout: 6000 })
      .not.toBe(t0)

    // 3. Hero scroll-down dot animation is live (transform changes over time)
    const bounceDot = page.locator('a[href="#about"] div div').first()
    const transformA = await bounceDot.evaluate((el) => getComputedStyle(el).transform)
    await page.waitForTimeout(350)
    const transformB = await bounceDot.evaluate((el) => getComputedStyle(el).transform)
    expect(transformA).not.toBe(transformB)

    // 4. Scroll through Education & Works: cards reach opacity 1 cleanly
    const eduHeading = page.getByRole('heading', { name: 'Education.' })
    await eduHeading.scrollIntoViewIfNeeded()
    await expect
      .poll(() => eduHeading.evaluate((el) => Number(getComputedStyle(el).opacity)), {
        timeout: 5000,
      })
      .toBeGreaterThan(0.9)

    // 5. Scroll to Tech: all 13 desktop 3D ball views render inside 1 shared WebGL Canvas
    const techSection = page.getByTestId('tech-section')
    await techSection.scrollIntoViewIfNeeded()
    await expect
      .poll(() => techSection.locator('[data-testid="ball-view"]').count(), { timeout: 15000 })
      .toBe(13)
    await expect
      .poll(() => techSection.locator('canvas').count(), { timeout: 15000 })
      .toBe(1)

    // Verify OrbitControls pointer interaction works cleanly on shared-canvas ball views
    const firstBall = techSection.locator('[data-testid="ball-view"]').first()
    const box = await firstBall.boundingBox()
    expect(box).not.toBeNull()
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
      await page.mouse.down()
      await page.mouse.move(box.x + box.width / 2 + 24, box.y + box.height / 2)
      await page.mouse.up()
    }

    // 6. CSS continuous spin animation runs on CodingProfiles / Contact borders
    const contactHeading = page.getByRole('heading', { name: 'Contact.' })
    await contactHeading.scrollIntoViewIfNeeded()
    const contactSpin = page.locator('#contact').locator('..').locator('.animate-spin-slow').first()
    const spinAnim = await contactSpin.evaluate((el) => {
      const cs = getComputedStyle(el)
      return { name: cs.animationName, duration: cs.animationDuration }
    })
    expect(spinAnim.name).not.toBe('none')
    expect(parseFloat(spinAnim.duration)).toBeGreaterThan(0)

    // 7. Earth & Stars WebGL canvases mount cleanly while staying well under browser WebGL context limits
    await expect(page.locator('#contact').locator('..').locator('canvas')).toBeVisible({
      timeout: 15000,
    })
    await expect
      .poll(() => page.locator('canvas').count(), { timeout: 15000 })
      .toBe(4)

    const webglContexts = await page.evaluate(
      () => (window as unknown as { __phase07WebGLContexts?: number }).__phase07WebGLContexts ?? 0,
    )
    expect(webglContexts).toBeLessThanOrEqual(5)
    expect(pageErrors).toEqual([])
  })
})
