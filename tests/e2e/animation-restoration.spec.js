import { test, expect } from '@playwright/test'
import { stable, responsiveWidths } from './helpers'

// Sample rendered canvas pixels, not source or canvas presence.
const sampleCanvas = (page, index, selector = 'canvas') => page.evaluate(({ index, selector }) => {
  const canvas = [...document.querySelectorAll(selector)][index]
  if (!canvas) return { hash: 0, ink: 0 }
  const scratch = document.createElement('canvas')
  scratch.width = 48
  scratch.height = 48
  const ctx = scratch.getContext('2d')
  ctx.drawImage(canvas, 0, 0, 48, 48)
  const data = ctx.getImageData(0, 0, 48, 48).data
  let hash = 0
  let ink = 0
  for (let i = 0; i < data.length; i += 4) {
    hash = (hash * 31 + data[i] + data[i + 1] * 3 + data[i + 2] * 7) | 0
    if (data[i] + data[i + 1] + data[i + 2] > 40) ink += 1
  }
  return { hash, ink }
}, { index, selector })

const motion = async (page, read, samples = 4, gap = 450) => {
  const values = []
  for (let i = 0; i < samples; i += 1) {
    values.push(await read())
    await page.waitForTimeout(gap)
  }
  return values
}

const earthIndex = (page) => page.evaluate(() => {
  const canvases = [...document.querySelectorAll('canvas')]
  return canvases.findIndex((c) => c.width > 500 && c.width < 900)
})

test('T055 Earth rotates automatically without input under normal motion', async ({ page }) => {
  await page.goto('/')
  await page.locator('.hash-span#contact').scrollIntoViewIfNeeded()
  // Resolve the canvas index inside the poll: canvases start at 300x150 before R3F sizes them.
  await expect.poll(async () => (await sampleCanvas(page, await earthIndex(page))).ink, { timeout: 15000 }).toBeGreaterThan(100)
  const index = await earthIndex(page)
  expect(index).toBeGreaterThanOrEqual(0)
  const frames = await motion(page, () => sampleCanvas(page, index))
  expect(new Set(frames.map((f) => f.hash)).size).toBeGreaterThan(1)
})

test('T056 all 13 technology balls are visible and animated on desktop', async ({ page }) => {
  await page.goto('/')
  await page.locator('.hash-span#tech').scrollIntoViewIfNeeded()
  const selector = '.hash-span#tech ~ div canvas'
  await expect.poll(async () => page.locator(selector).count(), { timeout: 15000 }).toBe(13)
  const indices = [0, 6, 12]
  for (const index of indices) {
    await expect.poll(async () => (await sampleCanvas(page, index, selector)).ink, { timeout: 15000 }).toBeGreaterThan(100)
    const frames = await motion(page, () => sampleCanvas(page, index, selector), 3, 500)
    expect(new Set(frames.map((f) => f.hash)).size).toBeGreaterThan(1)
  }
})

test('T057 Experience travelling light has visible motion', async ({ page }) => {
  await page.goto('/')
  await page.locator('.hash-span#work').scrollIntoViewIfNeeded()
  await stable(page)
  const samples = await motion(page, () => page.evaluate(() => {
    const el = document.querySelector('.vertical-timeline')
    const cs = getComputedStyle(el, '::after')
    return { name: cs.animationName, top: cs.top, opacity: Number(cs.opacity) }
  }), 4, 350)
  expect(samples.every((s) => s.name === 'snake-travel')).toBe(true)
  expect(new Set(samples.map((s) => s.top)).size).toBeGreaterThan(1)
  expect(samples.some((s) => s.opacity > 0)).toBe(true)
})

test('T058 typewriter role text progresses under normal motion', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const texts = await motion(page, () => page.evaluate(() => {
    const section = document.querySelector('.hash-span#hero').closest('section')
    return section.querySelector('p span')?.textContent.trim() || ''
  }), 5, 350)
  expect(new Set(texts).size).toBeGreaterThan(1)
})

test('T059 all 13 technology balls animate on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.locator('.hash-span#tech').scrollIntoViewIfNeeded()
  const selector = '.hash-span#tech ~ div canvas'
  await expect.poll(async () => page.locator(selector).count(), { timeout: 15000 }).toBe(13)
  const staticLogos = await page.locator('.hash-span#tech ~ div img').count()
  expect(staticLogos).toBe(0)
  const frames = await motion(page, () => sampleCanvas(page, 12, selector), 3, 500)
  expect(new Set(frames.map((f) => f.hash)).size).toBeGreaterThan(1)
  expect(await page.evaluate(() => [...document.querySelectorAll('canvas')].filter((c) => {
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    return gl?.isContextLost()
  }).length)).toBe(0)
})

test('T060 live motion preference changes resume and pause 3D motion without reload', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('.hash-span#contact').scrollIntoViewIfNeeded()
  // Resolve the canvas index inside the poll: canvases start at 300x150 before R3F sizes them.
  await expect.poll(async () => (await sampleCanvas(page, await earthIndex(page))).ink, { timeout: 15000 }).toBeGreaterThan(100)
  const index = await earthIndex(page)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const earthFrames = async () => motion(page, () => sampleCanvas(page, index), 3, 350)
  await expect.poll(async () => new Set((await earthFrames()).map((f) => f.hash)).size, { timeout: 15000 }).toBeGreaterThan(1)
  await page.locator('.hash-span#tech').scrollIntoViewIfNeeded()
  const ballFrames = async () => motion(page, () => sampleCanvas(page, 6, '.hash-span#tech ~ div canvas'), 3, 350)
  await expect.poll(async () => new Set((await ballFrames()).map((f) => f.hash)).size, { timeout: 15000 }).toBeGreaterThan(1)
  expect((await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.animationName).length))).toBeGreaterThan(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.waitForTimeout(1200)
  expect(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.animationName).length)).toBe(0)
  expect(await page.evaluate(() => performance.getEntriesByType('navigation').length)).toBe(1)
})

test('T062 explicit reduced-motion keeps content visible and pauses decorative motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('.hash-span#tech').scrollIntoViewIfNeeded()
  const state = await page.evaluate(() => ({
    reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
    noPreference: matchMedia('(prefers-reduced-motion: no-preference)').matches,
    cssRunning: document.getAnimations().filter((a) => a.playState === 'running' && a.animationName).length,
    timelineAnimation: getComputedStyle(document.querySelector('.vertical-timeline'), '::after').animationName,
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    mains: document.querySelectorAll('main').length,
    balls: document.querySelectorAll('.hash-span#tech ~ div canvas').length,
    role: document.querySelector('.hash-span#hero')?.closest('section')?.querySelector('p span')?.textContent.trim(),
  }))
  expect(state.reduce).toBe(true)
  expect(state.noPreference).toBe(false)
  expect(state.cssRunning).toBe(0)
  expect(state.timelineAnimation).toBe('none')
  expect(state.scrollBehavior).toBe('auto')
  expect(state.mains).toBe(1)
  expect(state.balls).toBe(13)
  expect(state.role).toContain('Django Developer')
  const selector = '.hash-span#tech ~ div canvas'
  await expect.poll(async () => (await sampleCanvas(page, 6, selector)).ink, { timeout: 15000 }).toBeGreaterThan(100)
  const ball = await motion(page, () => sampleCanvas(page, 6, selector), 4, 400)
  expect(new Set(ball.slice(1).map((f) => f.hash)).size).toBe(1)
})

test('T061 animation inventory persists across representative responsive widths', async ({ page }) => {
  for (const width of [320, 390, 600, 768, 820, 1024, 1280, 1920, 2560, 3840]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await stable(page)
    const state = await page.evaluate(() => ({
      names: [...new Set(document.getAnimations().filter((a) => a.playState === 'running' && a.animationName).map((a) => a.animationName))],
      balls: [...document.querySelector('.hash-span#tech').closest('section').querySelectorAll('canvas')].length,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    }))
    expect(state.names).toContain('snake-travel')
    expect(state.names).toContain('edu-float')
    expect(state.balls).toBe(13)
    expect(state.overflow).toBeLessThanOrEqual(0)
  }
  expect(responsiveWidths).toContain(3840)
})
