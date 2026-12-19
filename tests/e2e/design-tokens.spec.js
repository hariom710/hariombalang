import { test, expect } from '@playwright/test'

// Phase 10B focused tests: semantic token availability, dark-only behavior,
// and preservation of existing animated gradients / encoding.

const TOKENS = [
  '--color-bg-page', '--color-bg-hero', '--color-bg-section', '--color-bg-elevated',
  '--color-bg-interactive', '--color-bg-overlay',
  '--color-surface-primary', '--color-surface-secondary', '--color-surface-elevated',
  '--color-surface-input', '--color-surface-nav', '--color-surface-hover', '--color-surface-selected',
  '--color-text-primary', '--color-text-secondary', '--color-text-muted', '--color-text-accent',
  '--color-text-link', '--color-text-inverse', '--color-text-disabled',
  '--color-border-subtle', '--color-border-standard', '--color-border-strong',
  '--color-border-interactive', '--color-border-focus', '--color-border-decorative',
  '--color-action-primary', '--color-action-primary-hover', '--color-action-primary-active',
  '--color-action-secondary', '--color-action-secondary-hover', '--color-action-disabled',
  '--color-feedback-success', '--color-feedback-warning', '--color-feedback-error', '--color-feedback-info',
  '--color-decor-purple', '--color-decor-cyan', '--color-decor-emerald',
]

test('DT01 all semantic tokens are defined', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' })
  const values = await page.evaluate((names) => {
    const s = getComputedStyle(document.documentElement)
    return names.map((n) => [n, s.getPropertyValue(n).trim()])
  }, TOKENS)
  for (const [name, value] of values) expect(value, name + ' must be defined').not.toBe('')
})

test('DT02 interface is dark-only (no theme toggle or system switching)', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' })
  const state = await page.evaluate(() => ({
    scheme: getComputedStyle(document.documentElement).colorScheme,
    toggles: document.querySelectorAll('[aria-label*="theme" i], [class*="dark-mode" i], [data-theme]').length,
    bg: getComputedStyle(document.querySelector('#root > div')).backgroundColor,
  }))
  expect(state.scheme).toBe('dark')
  expect(state.toggles).toBe(0)
  expect(state.bg).toBe('rgb(7, 10, 19)')
})

test('DT03 preserved core class colors resolve through tokens', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' })
  const colors = await page.evaluate(() => {
    const get = (cls, prop) => {
      const el = document.querySelector('[class~="' + cls + '"]')
      return el ? getComputedStyle(el)[prop] : null
    }
    return {
      bgPrimary: get('bg-primary', 'backgroundColor'),
      bgTertiary: get('bg-tertiary', 'backgroundColor'),
      textSecondary: get('text-secondary', 'color'),
    }
  })
  expect(colors.bgPrimary).toBe('rgb(7, 10, 19)')
  expect(colors.bgTertiary).toBe('rgb(17, 24, 39)')
  expect(colors.textSecondary).toBe('rgb(199, 191, 234)')
})

test('DT04 existing animated gradients and keyframes remain present', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' })
  const state = await page.evaluate(() => {
    const rules = [...document.styleSheets].flatMap((s) => { try { return [...s.cssRules] } catch { return [] } })
    const keyframes = rules.filter((r) => r.type === CSSRule.KEYFRAMES_RULE).map((r) => r.name)
    // animate-spin-slow maps to @keyframes spin; education/timeline keyframes are named directly.
    return {
      spin: keyframes.includes('spin'),
      eduBreathe: keyframes.includes('edu-node-breathe'),
      timelineShift: keyframes.includes('timeline-border-shift'),
      running: document.getAnimations().filter((a) => a.playState === 'running').length,
    }
  })
  expect(state.spin).toBe(true)
  expect(state.eduBreathe).toBe(true)
  expect(state.timelineShift).toBe(true)
  expect(state.running).toBeGreaterThan(0)
})

test('DT05 FE-I-42 encoding preserved (no mojibake in education DOM)', async ({ page }) => {
  await page.goto('/#about', { waitUntil: 'load' })
  await page.locator('.hash-span#about').scrollIntoViewIfNeeded()
  const text = await page.evaluate(() => document.body.innerText)
  for (const bad of ['â€“', 'â€”', 'ðŸ']) expect(text.includes(bad)).toBe(false)
  expect(text).toContain('🎓')
  expect(text).toContain('📅 2022 – 2026')
})
