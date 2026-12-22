import { test, expect } from '@playwright/test'

const viewports = [
  { name: 'mobile-320', width: 320, height: 568 },
  { name: 'mobile-360', width: 360, height: 800 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-414', width: 414, height: 896 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1024', width: 1024, height: 768 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1920', width: 1920, height: 1080 },
  { name: 'desktop-2560', width: 2560, height: 1440 },
  { name: 'landscape-844x390', width: 844, height: 390 },
  { name: 'landscape-568x320', width: 568, height: 320 },
]

test.describe('Responsive viewports & navigation verification', () => {
  for (const vp of viewports) {
    test(`verifies layout, navigation, contact form, and overflow at ${vp.name} (${vp.width}x${vp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height })
      await page.goto('/')

      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await expect(page.getByRole('navigation')).toBeVisible()

      const contactForm = page.locator('form')
      await contactForm.scrollIntoViewIfNeeded()
      await expect(contactForm).toBeVisible()
      await expect(page.locator('footer')).toBeVisible()

      // Scroll through About (Education) to trigger whileInView cards and measure overflow
      await page.getByRole('heading', { name: 'Education.' }).scrollIntoViewIfNeeded()
      await page.waitForTimeout(300)

      const metrics = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
      }))

      console.log(
        `VIEWPORT_METRICS=${JSON.stringify({ name: vp.name, width: vp.width, height: vp.height, ...metrics })}`,
      )

      // Mobile menu check on < 640px widths (click + Escape restore)
      if (vp.width < 640) {
        const menuToggle = page.getByRole('button', { name: /navigation menu/i })
        await expect(menuToggle).toBeVisible()
        await menuToggle.click()
        await expect(page.locator('#mobile-navigation-menu')).toBeVisible()
        await page.keyboard.press('Escape')
        await expect(page.locator('#mobile-navigation-menu')).toBeHidden()
        await expect(menuToggle).toBeFocused()
      }

      expect(metrics.clientWidth).toBeGreaterThan(0)
      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth)
    })
  }

  test('verifies in-page anchor links, direct hash navigation, reload with hash, and history navigation', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')

    // 1. In-page anchor navigation
    await page.getByRole('navigation').getByRole('link', { name: 'About' }).click()
    await expect(page).toHaveURL(/#about$/)

    await page.getByRole('navigation').getByRole('link', { name: 'Contact' }).click()
    await expect(page).toHaveURL(/#contact$/)

    // 2. Browser back / forward
    await page.goBack()
    await expect(page).toHaveURL(/#about$/)
    await page.goForward()
    await expect(page).toHaveURL(/#contact$/)

    // 3. Direct hash navigation in fresh load & reload with hash
    await page.goto('/#contact')
    await expect(page).toHaveURL(/#contact$/)
    const scrollAfterDirect = await page.evaluate(() => window.scrollY)
    await page.reload()
    await expect(page).toHaveURL(/#contact$/)
    const scrollAfterReload = await page.evaluate(() => window.scrollY)

    console.log(
      `NAVIGATION_HASH_METRICS=${JSON.stringify({ scrollAfterDirect, scrollAfterReload })}`,
    )
    expect(scrollAfterDirect).toBeGreaterThan(2000)
    expect(scrollAfterReload).toBeGreaterThan(2000)
    await expect(page.locator('#contact')).toBeAttached()
  })
})
