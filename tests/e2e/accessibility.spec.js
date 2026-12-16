import { test, expect } from '@playwright/test'
import { stable } from './helpers'

test('landmarks and accessible link names', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const state = await page.evaluate(() => {
    const links = [...document.querySelectorAll('a')]
    return {
      mains: document.querySelectorAll('main').length,
      navs: document.querySelectorAll('nav').length,
      footers: document.querySelectorAll('footer').length,
      unnamed: links.filter((a) => !a.textContent.trim() && !a.getAttribute('aria-label') && !a.querySelector('img[alt]:not([alt=""])')).length,
      missingAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
    }
  })
  expect(state.mains).toBe(1)
  expect(state.navs).toBe(1)
  expect(state.footers).toBe(1)
  expect(state.unnamed).toBe(0)
  expect(state.missingAlt).toBe(0)
})

test('resume button text meets 4.5:1 contrast', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const ratio = await page.evaluate(() => {
    const el = [...document.querySelectorAll('a')].find((a) => a.textContent.trim() === 'Resume')
    if (!el) return 0
    const parse = (value) => value.match(/\d+/g).slice(0, 3).map(Number)
    const luminance = (rgb) => {
      const [r, g, b] = rgb.map((c) => {
        const s = c / 255
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
      })
      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const fg = luminance(parse(getComputedStyle(el).color))
    const bg = luminance(parse(getComputedStyle(el).backgroundColor))
    return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05)
  })
  expect(ratio).toBeGreaterThanOrEqual(4.5)
})

test('keyboard focus reaches interactive controls', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  await page.keyboard.press('Tab')
  const first = await page.evaluate(() => document.activeElement?.tagName)
  expect(['A', 'BUTTON', 'INPUT', 'TEXTAREA']).toContain(first)
})
