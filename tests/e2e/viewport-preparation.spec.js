import { test, expect } from '@playwright/test'

// Focused regression coverage for the Phase 09C useNearViewport preparation
// mechanism. Verifies deferral, advance preparation, latching (no unmount),
// direct hash navigation, rapid scroll, and cleanup without weakening any
// existing assertion.

const planetReq = (req) => req.url().includes('/planet/')
const earthCanvas = '.hash-span#contact ~ div canvas'
const ballSelector = '.hash-span#tech ~ div canvas'

test('VP01 Earth resources deferred at startup but all canvases stay mounted', async ({ page }) => {
  const planet = []
  page.on('request', (r) => { if (planetReq(r)) planet.push(r.url()) })
  await page.goto('/', { waitUntil: 'load' })
  await page.waitForTimeout(2500)
  // Inner scene deferred; Canvas/context invariant preserved.
  expect(planet.length).toBe(0)
  expect(await page.locator('canvas').count()).toBe(16)
  expect(await page.locator(ballSelector).count()).toBe(13)
})

test('VP02 scrolling to contact prepares Earth once and keeps it mounted', async ({ page }) => {
  const planet = []
  page.on('request', (r) => { if (planetReq(r)) planet.push(r.url()) })
  await page.goto('/', { waitUntil: 'load' })
  await page.locator('.hash-span#contact').scrollIntoViewIfNeeded()
  await expect.poll(async () => planet.length, { timeout: 15000 }).toBe(4)
  // Scroll away then back: no duplicate preparation, scene remains mounted.
  await page.locator('.hash-span#hero').scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)
  await page.locator('.hash-span#contact').scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)
  expect(planet.length).toBe(4)
  expect(await page.locator(earthCanvas).count()).toBe(1)
})

test('VP03 direct hash navigation to contact prepares Earth immediately', async ({ page }) => {
  const planet = []
  page.on('request', (r) => { if (planetReq(r)) planet.push(r.url()) })
  await page.goto('/#contact', { waitUntil: 'load' })
  await expect.poll(async () => planet.length, { timeout: 15000 }).toBe(4)
})

test('VP04 direct hash navigation to tech does not load Earth', async ({ page }) => {
  const planet = []
  page.on('request', (r) => { if (planetReq(r)) planet.push(r.url()) })
  await page.goto('/#tech', { waitUntil: 'load' })
  await page.waitForTimeout(1500)
  expect(planet.length).toBe(0)
  expect(await page.locator(ballSelector).count()).toBe(13)
})

test('VP05 rapid scroll to contact produces visible Earth without blank section', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' })
  await page.waitForTimeout(1000)
  for (let i = 0; i < 25; i += 1) { await page.mouse.wheel(0, 1500); await page.waitForTimeout(20) }
  // Ink-based visible readiness (same technique as existing animation specs).
  await expect.poll(async () => page.evaluate((sel) => {
    const c = document.querySelector(sel); if (!c) return 0
    const s = document.createElement('canvas'); s.width = 32; s.height = 32
    const x = s.getContext('2d'); x.drawImage(c, 0, 0, 32, 32)
    const d = x.getImageData(0, 0, 32, 32).data
    let ink = 0; for (let p = 0; p < d.length; p += 4) if (d[p] + d[p + 1] + d[p + 2] > 40) ink += 1
    return ink
  }, earthCanvas), { timeout: 15000 }).toBeGreaterThan(100)
})

test('VP06 live resize does not duplicate preparation requests', async ({ page }) => {
  const planet = []
  page.on('request', (r) => { if (planetReq(r)) planet.push(r.url()) })
  await page.goto('/#contact', { waitUntil: 'load' })
  await expect.poll(async () => planet.length, { timeout: 15000 }).toBe(4)
  const before = planet.length
  for (const w of [390, 820, 1920, 1280]) { await page.setViewportSize({ width: w, height: 900 }); await page.waitForTimeout(300) }
  expect(planet.length).toBe(before)
  expect(await page.locator('canvas').count()).toBeGreaterThanOrEqual(15)
})
