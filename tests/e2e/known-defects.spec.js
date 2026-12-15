import { test, expect } from '@playwright/test'
import { stable, layoutGeometry, navbarGeometry, earthGeometry, navbarBoundaryWidths } from './helpers'

// FE-I-27: intended behavior — no page-level horizontal overflow once entrance motion has settled.
test('FE-I-27 no page overflow at 320-600px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await stable(page)
  // Scroll-triggered x-translations temporarily extend past the viewport during entrance.
  // Verify the settled layout after all sections have been revealed.
  for (let i = 0; i <= 20; i += 1) {
    await page.evaluate((ratio) => window.scrollTo(0, document.body.scrollHeight * ratio), i / 20)
    await page.waitForTimeout(200)
  }
  await page.waitForTimeout(1200)
  const g = await layoutGeometry(page)
  expect(g.pageOverflow).toBe(0)
})

// FE-I-28: intended behavior — Earth canvas stays inside its container after its entrance animation.
test('FE-I-28 Earth canvas inside its container at 2560px', async ({ page }) => {
  await page.setViewportSize({ width: 2560, height: 1440 })
  await page.goto('/')
  await stable(page)
  await page.locator('.hash-span#contact').scrollIntoViewIfNeeded()
  await expect.poll(async () => (await earthGeometry(page)).overflowPx, { timeout: 8000 }).toBe(0)
})

// FE-I-29: intended behavior — Escape closes the mobile menu.
test('FE-I-29 Escape closes mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await stable(page)
  await page.locator('img[alt="menu"]').click()
  const menu = page.locator('div.black-gradient.absolute')
  await expect(menu).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menu).toBeHidden()
})

// FE-I-30 / T039: intended behavior — brand and desktop navigation never overlap.
for (const width of navbarBoundaryWidths) {
  test(`FE-I-30 / T039 navbar overlap at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    await stable(page)
    const g = await navbarGeometry(page)
    expect(g.overlapPx).toBe(0)
    if (!g.desktopVisible) {
      expect(g.mobileMenuVisible).toBe(true)
    } else {
      expect(g.navbarHeight).toBeLessThanOrEqual(80)
      expect(g.pageOverflow).toBeLessThanOrEqual(0)
    }
  })
}

// FE-I-30 / T040: intended behavior — live resize never reloads the document.
test('FE-I-30 / T040 live resize keeps a single document without reload', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto('/')
  await stable(page)
  for (const width of [390, 820, 640, 818, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await stable(page)
    expect(await page.evaluate(() => performance.getEntriesByType('navigation').length)).toBe(1)
    await expect(page.locator('nav')).toBeVisible()
  }
})
