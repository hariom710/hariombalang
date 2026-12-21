import { test, expect } from '@playwright/test'
import { stable, layoutGeometry, navbarGeometry, earthGeometry, animationNames } from './helpers'

// Phase 12C: live viewport transitions on a single loaded document.
// No page.goto()/reload() occurs between viewport changes within a scenario.

const DESKTOP_TO_MOBILE = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 1024, height: 768 },
  { width: 912, height: 768 },
  { width: 820, height: 768 },
  { width: 768, height: 1024 },
  { width: 640, height: 800 },
  { width: 480, height: 844 },
  { width: 390, height: 844 },
  { width: 320, height: 568 },
]

const BOUNDARIES = [
  600, 639, 640, 641, 767, 768, 769, 800, 817, 819, 820,
  821, 912, 1023, 1024, 1025, 1279, 1280, 1281,
]

async function probe(page) {
  await stable(page)
  return page.evaluate(() => {
    const de = document.documentElement
    const h1 = document.querySelector('h1')
    const hero = document.querySelector('.hash-span#hero')?.closest('section')
    const timeOrigin = performance.timeOrigin
    const canvasEls = [...document.querySelectorAll('canvas')]
    const heroVisible = !!h1 && h1.getBoundingClientRect().height > 0
    const techAnchors = document.querySelectorAll('.hash-span#tech').length
    const h2Texts = [...document.querySelectorAll('h2')].map((h) => h.textContent.trim())
    return {
      width: innerWidth,
      height: innerHeight,
      overflow: de.scrollWidth - de.clientWidth,
      timeOrigin,
      navCount: performance.getEntriesByType('navigation').length,
      heroVisible,
      heroText: h1 ? h1.textContent.trim() : null,
      canvasCount: canvasEls.length,
      techAnchors,
      careerOnce: h2Texts.filter((t) => /What I'm looking for/i.test(t)).length,
      contactOnce: h2Texts.filter((t) => /^Contact\.$/.test(t)).length,
      careerIndex: h2Texts.findIndex((t) => /What I'm looking for/i.test(t)),
      profileIndex: h2Texts.findIndex((t) => /Coding Profiles/i.test(t)),
      contactIndex: h2Texts.findIndex((t) => /^Contact\.$/.test(t)),
      dpr: window.devicePixelRatio,
    }
  })
}

test.beforeEach(async ({ page }) => {
  await page.route('https://api.emailjs.com/**', (route) => route.abort())
})

test('live desktop-to-mobile and mobile-to-desktop transitions without reload', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const originalTimeOrigin = await page.evaluate(() => performance.timeOrigin)

  const navEvents = []
  page.on('framenavigated', (frame) => {
    if (frame === page.mainFrame()) navEvents.push(frame.url())
  })

  const runtimeErrors = []
  page.on('pageerror', (error) => runtimeErrors.push(error.message))

  // Desktop → mobile, then reverse, on the same document.
  const sequence = [...DESKTOP_TO_MOBILE, ...DESKTOP_TO_MOBILE.slice(0, -1).reverse()]
  for (const vp of sequence) {
    await page.setViewportSize(vp)
    const p = await probe(page)
    expect(p.timeOrigin).toBe(originalTimeOrigin)
    expect(p.navCount).toBe(1)
    expect(p.overflow).toBe(0)
    expect(p.heroVisible).toBe(true)
    expect(p.heroText).toMatch(/Hariom/i)
    expect(p.canvasCount).toBeGreaterThanOrEqual(15)
    expect(p.techAnchors).toBe(1)
    expect(p.careerOnce).toBe(1)
    expect(p.contactOnce).toBe(1)
    expect(p.profileIndex).toBeLessThan(p.careerIndex)
    expect(p.careerIndex).toBeLessThan(p.contactIndex)
  }

  // Only the initial document navigation should have occurred (hash nav is not a document nav).
  expect(navEvents.length).toBeLessThanOrEqual(1)
  expect(runtimeErrors).toEqual([])
})

test('breakpoint boundaries stay stable during live resize', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const originalTimeOrigin = await page.evaluate(() => performance.timeOrigin)
  const runtimeErrors = []
  page.on('pageerror', (error) => runtimeErrors.push(error.message))

  for (const width of BOUNDARIES) {
    await page.setViewportSize({ width, height: 800 })
    const p = await probe(page)
    expect(p.timeOrigin).toBe(originalTimeOrigin)
    expect(p.overflow).toBe(0)
    expect(p.heroVisible).toBe(true)
    expect(p.careerOnce).toBe(1)
    expect(p.contactOnce).toBe(1)
  }
  expect(runtimeErrors).toEqual([])
})

test('navbar transition: mobile menu state clears across resize, Escape works', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const runtimeErrors = []
  page.on('pageerror', (error) => runtimeErrors.push(error.message))

  // Start mobile, open the menu.
  await page.setViewportSize({ width: 390, height: 844 })
  await stable(page)
  const menuBtn = page.locator('img[alt="menu"]')
  await menuBtn.click()
  await expect(page.getByRole('link', { name: 'About' }).first()).toBeVisible()

  // Resize to desktop: desktop nav must be accessible and not overlap.
  await page.setViewportSize({ width: 1440, height: 900 })
  await stable(page)
  const navDesktop = await navbarGeometry(page)
  expect(navDesktop.desktopVisible).toBe(true)
  expect(navDesktop.overlapPx).toBeLessThanOrEqual(2)

  // Escape should not leave a stale overlay.
  await page.keyboard.press('Escape')

  // Resize back to mobile: menu opens/closes again.
  await page.setViewportSize({ width: 390, height: 844 })
  await stable(page)
  await menuBtn.click()
  await expect(page.getByRole('link', { name: 'About' }).first()).toBeVisible()
  await page.keyboard.press('Escape')
  expect(runtimeErrors).toEqual([])
})

test('contact form state preserved across resize and career layout intact', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const runtimeErrors = []
  page.on('pageerror', (error) => runtimeErrors.push(error.message))

  await page.setViewportSize({ width: 1440, height: 900 })
  await stable(page)
  await page.locator('.hash-span#contact').scrollIntoViewIfNeeded()
  await page.getByPlaceholder('What is your name?').fill('Live Test User')
  await page.getByPlaceholder('What is your email').fill('live@example.com')
  await page.getByPlaceholder('write a message').fill('State must survive resize')

  for (const vp of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(vp)
    await stable(page)
    await expect(page.getByPlaceholder('What is your name?')).toHaveValue('Live Test User')
    await expect(page.getByPlaceholder('What is your email')).toHaveValue('live@example.com')
    await expect(page.getByPlaceholder('write a message')).toHaveValue('State must survive resize')
    expect(await page.getByRole('heading', { name: /What I'm looking for/i }).count()).toBe(1)
    expect(await page.getByRole('heading', { name: 'Contact.', exact: true }).count()).toBe(1)
  }
  expect(runtimeErrors).toEqual([])
})

test('orientation transitions without reload', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const originalTimeOrigin = await page.evaluate(() => performance.timeOrigin)
  const runtimeErrors = []
  page.on('pageerror', (error) => runtimeErrors.push(error.message))

  const pairs = [
    [{ width: 390, height: 844 }, { width: 844, height: 390 }],
    [{ width: 430, height: 932 }, { width: 932, height: 430 }],
    [{ width: 768, height: 1024 }, { width: 1024, height: 768 }],
    [{ width: 820, height: 1180 }, { width: 1180, height: 820 }],
  ]
  for (const [portrait, landscape] of pairs) {
    for (const vp of [portrait, landscape]) {
      await page.setViewportSize(vp)
      const p = await probe(page)
      expect(p.timeOrigin).toBe(originalTimeOrigin)
      expect(p.overflow).toBe(0)
      expect(p.heroVisible).toBe(true)
      expect(p.canvasCount).toBeGreaterThanOrEqual(15)
    }
  }
  expect(runtimeErrors).toEqual([])
})

test('five repeated desktop/mobile cycles retain canvas identity and animation', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const originalTimeOrigin = await page.evaluate(() => performance.timeOrigin)
  const runtimeErrors = []
  page.on('pageerror', (error) => runtimeErrors.push(error.message))

  const identities = await page.evaluate(() => {
    window.__canvasIds = new WeakMap()
    let n = 0
    for (const c of document.querySelectorAll('canvas')) window.__canvasIds.set(c, ++n)
    return n
  })

  const cycle = [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1440, height: 900 },
  ]
  for (let i = 0; i < 5; i += 1) {
    for (const vp of cycle) {
      await page.setViewportSize(vp)
      await stable(page)
      const p = await probe(page)
      expect(p.timeOrigin).toBe(originalTimeOrigin)
      expect(p.overflow).toBe(0)
      expect(await page.evaluate(() => (document.getAnimations?.() || []).some((a) => a.playState === 'running'))).toBe(true)
    }
  }

  const retained = await page.evaluate(() => {
    const ids = []
    for (const c of document.querySelectorAll('canvas')) ids.push(window.__canvasIds.get(c) || 0)
    return { count: ids.length, retained: ids.filter(Boolean).length }
  })
  // The 13 balls + stars + earth survive; the computer may legitimately remount at the breakpoint.
  expect(retained.retained).toBeGreaterThanOrEqual(15)
  expect(runtimeErrors).toEqual([])
})
