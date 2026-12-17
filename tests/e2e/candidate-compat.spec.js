import { test, expect } from '@playwright/test'

const ballSelector = '.hash-span#tech ~ div canvas'
const readCanvas = (locator, size = 32) => locator.evaluate((c, size) => {
  const scratch = document.createElement('canvas')
  scratch.width = size
  scratch.height = size
  const ctx = scratch.getContext('2d')
  ctx.drawImage(c, 0, 0, size, size)
  const d = ctx.getImageData(0, 0, size, size).data
  let hash = 0
  let ink = 0
  for (let p = 0; p < d.length; p += 4) {
    hash = (hash * 31 + d[p] + d[p + 1] * 3 + d[p + 2] * 7) | 0
    if (d[p] + d[p + 1] + d[p + 2] > 40) ink += 1
  }
  return { hash, ink }
}, size)

test('C01 all 13 technology balls are individually visible and animated (desktop)', async ({ page }) => {
  await page.goto('/')
  await page.locator('.hash-span#tech').scrollIntoViewIfNeeded()
  await expect.poll(async () => page.locator(ballSelector).count(), { timeout: 15000 }).toBe(13)
  for (let i = 0; i < 13; i += 1) {
    const canvas = page.locator(ballSelector).nth(i)
    await expect.poll(async () => (await readCanvas(canvas)).ink, { timeout: 15000 }).toBeGreaterThan(40)
    const frames = []
    for (let s = 0; s < 3; s += 1) {
      frames.push((await readCanvas(canvas)).hash)
      await page.waitForTimeout(400)
    }
    expect(new Set(frames).size, `ball ${i} should change frames`).toBeGreaterThan(1)
  }
})

test('C02 all 13 technology balls render on mobile width', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.locator('.hash-span#tech').scrollIntoViewIfNeeded()
  await expect.poll(async () => page.locator(ballSelector).count(), { timeout: 15000 }).toBe(13)
  for (let i = 0; i < 13; i += 1) {
    const canvas = page.locator(ballSelector).nth(i)
    // Mobile balls start at the default 300x150 until R3F sizes and renders them.
    await expect.poll(async () => (await readCanvas(canvas, 24)).ink, { timeout: 15000 }).toBeGreaterThan(10)
  }
})

test('C03 Tilt replacement preserves pointer tracking and reset', async ({ page }) => {
  await page.goto('/')
  await page.locator('.hash-span#about').scrollIntoViewIfNeeded()
  const tilt = page.locator('.hash-span#about ~ div div[style*="preserve-3d"]').first()
  await expect(tilt).toHaveCount(1)
  await tilt.scrollIntoViewIfNeeded()
  const before = await tilt.evaluate((el) => el.style.transform)
  const box = await tilt.boundingBox()
  await page.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.25)
  await page.waitForTimeout(100)
  const moved = await tilt.evaluate((el) => el.style.transform)
  expect(moved).not.toBe(before)
  expect(moved).toContain('rotateX')
  expect(moved).toContain('scale3d')
  await page.mouse.move(0, 0)
  await page.waitForTimeout(100)
  const reset = await tilt.evaluate((el) => el.style.transform)
  expect(reset).toContain('rotateX(0deg)')
  expect(reset).toContain('rotateY(0deg)')
})

test('C04 Tilt respects reduced motion (max angle zero)', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('.hash-span#work').scrollIntoViewIfNeeded()
  const tilt = page.locator('.hash-span#work ~ div div[style*="preserve-3d"]').first()
  await expect(tilt).toHaveCount(1)
  await tilt.scrollIntoViewIfNeeded()
  const box = await tilt.boundingBox()
  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.2)
  await page.waitForTimeout(100)
  const transform = await tilt.evaluate((el) => el.style.transform)
  expect(transform === '' || transform.includes('rotateX(0deg)')).toBe(true)
})
