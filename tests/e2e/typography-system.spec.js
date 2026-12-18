import { test, expect } from '@playwright/test'

// Phase 10C focused tests: typography/spacing tokens, heading hierarchy,
// typewriter layout stability, overflow prevention across widths, and
// preservation of the existing visual appearance.

const TYPO_TOKENS = [
  '--font-sans', '--text-hero', '--text-section-head', '--text-card-head',
  '--text-body', '--text-eyebrow', '--text-caption', '--line-body',
  '--line-heading', '--tracking-eyebrow', '--fluid-hero', '--fluid-section-head',
  '--fluid-body',
]
const SPACE_TOKENS = [
  '--space-1', '--space-2', '--space-3', '--space-4', '--space-6', '--space-8',
  '--space-10', '--space-12', '--space-16', '--space-gutter', '--space-section',
  '--content-width',
]

test('TY01 typography and spacing tokens are defined', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' })
  const values = await page.evaluate((names) => {
    const s = getComputedStyle(document.documentElement)
    return names.map((n) => [n, s.getPropertyValue(n).trim()])
  }, [...TYPO_TOKENS, ...SPACE_TOKENS])
  for (const [name, value] of values) expect(value, name + ' must be defined').not.toBe('')
})

test('TY02 heading hierarchy uses one H1 and logical H2/H3', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' })
  const h = await page.evaluate(() => ({
    h1: document.querySelectorAll('h1').length,
    h2: document.querySelectorAll('h2').length,
    h3: document.querySelectorAll('h3').length,
  }))
  expect(h.h1).toBe(1)
  expect(h.h2).toBeGreaterThan(0)
  expect(h.h3).toBeGreaterThan(0)
})

test('TY03 fluid tokens preserve current breakpoint sizes', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' })
  const h1 = await page.locator('h1').first().evaluate((e) => getComputedStyle(e).fontSize)
  // Existing h1 at desktop is 80px; token mirrors current value.
  const token = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--text-hero').trim())
  expect(token).toBe('80px')
  expect(h1).toBe('80px')
})

test('TY04 typewriter area does not cause horizontal overflow at small widths', async ({ page }) => {
  for (const width of [320, 360, 390, 414]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/', { waitUntil: 'load' })
    await page.waitForTimeout(600)
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(over, 'no overflow at ' + width).toBeLessThanOrEqual(1)
  }
})

test('TY05 no horizontal overflow at R01–R19 width set', async ({ page }) => {
  for (const width of [320, 375, 480, 600, 768, 820, 912, 1024, 1280, 1440, 1920, 2560, 3840]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/', { waitUntil: 'load' })
    await page.waitForTimeout(400)
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(over, 'no overflow at ' + width).toBeLessThanOrEqual(1)
  }
})

test('TY06 Poppins font family retained (no replacement)', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' })
  const fonts = await page.evaluate(() => ({
    family: getComputedStyle(document.body).fontFamily,
    token: getComputedStyle(document.documentElement).getPropertyValue('--font-sans').trim(),
  }))
  expect(fonts.family).toContain('Poppins')
  expect(fonts.token).toContain('Poppins')
})
