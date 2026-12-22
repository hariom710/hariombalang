import { test, expect, type Page, type Locator } from '@playwright/test'
import { createHash } from 'crypto'

/**
 * Earth rotation + offscreen pausing/resumption + manual interaction coverage.
 *
 * `preserveDrawingBuffer: true` is a pre-existing production setting (present
 * since the first commit c60712c, not added for tests), so `toDataURL()` reads
 * the actual WebGL drawing buffer. That isolates the signal to the Earth globe:
 * the animated star field is a DIFFERENT canvas behind it and the drei HTML
 * loader is a DOM overlay, neither of which appear in this canvas's buffer.
 *
 * A non-blank guard prevents a cleared/empty buffer from satisfying the
 * "static" assertions (which would otherwise be a false positive).
 */
const MIN_RENDER_BYTES = 2000

function earthSection(page: Page): Locator {
  return page.locator('#contact').locator('xpath=ancestor::section[1]')
}

async function earthCanvas(page: Page): Promise<Locator> {
  const canvas = earthSection(page).locator('canvas').first()
  await expect(canvas).toBeVisible({ timeout: 15000 })
  return canvas
}

async function waitForEarthReady(page: Page): Promise<void> {
  // Suspense fallback is a DOM overlay (.canvas-loader) inside this section.
  await expect(earthSection(page).locator('.canvas-loader')).toHaveCount(0, { timeout: 20000 })
  await page.waitForTimeout(500)
}

async function earthFrame(page: Page): Promise<{ hash: string; bytes: number }> {
  const canvas = await earthCanvas(page)
  const dataUrl = await canvas.evaluate((el) => (el as HTMLCanvasElement).toDataURL('image/png'))
  return {
    hash: createHash('sha256').update(dataUrl).digest('hex').slice(0, 16),
    bytes: dataUrl.length,
  }
}

async function assertEarthRendered(page: Page): Promise<string> {
  const frame = await earthFrame(page)
  expect(frame.bytes, 'Earth WebGL buffer must contain a rendered globe, not a blank/cleared buffer').toBeGreaterThan(MIN_RENDER_BYTES)
  return frame.hash
}

async function scrollToEarth(page: Page): Promise<void> {
  await page.locator('#contact').scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)
  await waitForEarthReady(page)
}

async function scrollAwayFromEarth(page: Page): Promise<void> {
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(1000)
}

/** A point on the canvas that is actually inside the viewport. */
async function visibleEarthPoint(page: Page, canvas: Locator): Promise<{ x: number; y: number }> {
  const box = await canvas.boundingBox()
  expect(box).not.toBeNull()
  if (!box) throw new Error('Earth canvas has no bounding box')
  const x = box.x + box.width / 2
  const y = (Math.max(box.y, 0) + Math.min(box.y + box.height, page.viewportSize()?.height ?? 800)) / 2
  const tag = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.tagName ?? 'none', { x, y })
  expect(tag, 'interaction point must land on the Earth canvas').toBe('CANVAS')
  return { x, y }
}

/** Poll until damping settles (two consecutive identical frames). */
async function waitForStableFrame(page: Page): Promise<string> {
  let previous = (await earthFrame(page)).hash
  for (let i = 0; i < 12; i++) {
    await page.waitForTimeout(300)
    const next = (await earthFrame(page)).hash
    if (next === previous) return next
    previous = next
  }
  return previous
}

test.describe('Earth rotation & offscreen resumption (normal browsing)', () => {
  test.use({ reducedMotion: 'no-preference' })

  test('rotates continuously when visible, freezes offscreen, and resumes on return', async ({ page }) => {
    const pageErrors: string[] = []
    page.on('pageerror', (err) => pageErrors.push(err.message))

    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await expect(page.locator('#root')).toHaveAttribute('data-hydrated', 'true')

    // 1. Active rotation: three samples over ~5s must ALL differ. Requiring a
    //    continuously changing buffer rules out a one-off camera/load transition.
    await scrollToEarth(page)
    const active = [await assertEarthRendered(page)]
    for (let i = 0; i < 2; i++) {
      await page.waitForTimeout(2500)
      active.push(await assertEarthRendered(page))
    }
    expect(new Set(active).size, 'Earth must keep rotating (three distinct frames)').toBe(3)

    // 2. Offscreen pause: frameloop="never" must freeze the buffer (two samples
    //    identical), with a non-blank guard so a cleared buffer cannot pass.
    await scrollAwayFromEarth(page)
    const pausedA = await assertEarthRendered(page)
    await page.waitForTimeout(2500)
    const pausedB = await assertEarthRendered(page)
    expect(pausedB, 'Earth buffer must stay frozen while offscreen').toBe(pausedA)

    // 3. Resumption: returning to viewport must restart rotation.
    await scrollToEarth(page)
    const resumedA = await assertEarthRendered(page)
    await page.waitForTimeout(2500)
    const resumedB = await assertEarthRendered(page)
    expect(resumedB, 'Earth rotation must resume after returning to viewport').not.toBe(resumedA)

    expect(pageErrors).toEqual([])
  })
})

test.describe('Earth manual interaction & reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('stays static under reduced motion but supports manual mouse and touch rotation', async ({ page }) => {
    const pageErrors: string[] = []
    page.on('pageerror', (err) => pageErrors.push(err.message))

    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await expect(page.locator('#root')).toHaveAttribute('data-hydrated', 'true')
    await scrollToEarth(page)

    // autoRotate is disabled under reduced motion -> baseline must be static.
    const staticA = await assertEarthRendered(page)
    await page.waitForTimeout(2500)
    const staticB = await assertEarthRendered(page)
    expect(staticB, 'autoRotate must be disabled under reduced motion').toBe(staticA)

    const canvas = await earthCanvas(page)
    const { x, y } = await visibleEarthPoint(page, canvas)

    // Manual MOUSE drag: any buffer change here is attributable to the drag,
    // since autoRotate is off and the static baseline was just verified.
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + 90, y, { steps: 10 })
    await page.mouse.up()
    const afterMouse = await waitForStableFrame(page)
    expect(afterMouse, 'mouse drag must rotate the Earth').not.toBe(staticA)

    // Manual TOUCH drag via CDP (real touch events -> pointerType touch).
    // Wait for damping to settle first so the change is attributable to touch.
    const client = await page.context().newCDPSession(page)
    await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] })
    await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + 90, y }] })
    await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    const afterTouch = await waitForStableFrame(page)
    expect(afterTouch, 'touch drag must rotate the Earth').not.toBe(afterMouse)

    expect(pageErrors).toEqual([])
  })
})
