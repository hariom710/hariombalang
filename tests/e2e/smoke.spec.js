import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  // Guarantee that smoke tests can never trigger a real EmailJS delivery.
  await page.route('https://api.emailjs.com/**', (route) => route.abort())
})

test('portfolio loads with expected sections and canvases', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Hariom Balang/)
  await expect(page.locator('.hash-span#hero')).toHaveCount(1)
  for (const id of ['about', 'work', 'tech', 'works', 'certificates', 'profiles', 'contact', 'footer']) {
    await expect(page.locator(`.hash-span#${id}`)).toHaveCount(1)
  }
  expect(await page.locator('canvas').count()).toBe(16)
})

test('desktop navigation reaches a valid anchor', async ({ page }) => {
  await page.goto('/')
  await page.locator('nav a[href="#about"]').first().click()
  await expect(page).toHaveURL(/#about$/)
  const y = await page.evaluate(() => Math.round(window.scrollY))
  expect(y).toBeGreaterThan(0)
})

test.describe('mobile viewport', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('renders mobile layout and expected canvas count', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('img[alt="menu"]')).toBeVisible()
    await page.locator('img[alt="menu"]').click()
    await expect(page.getByRole('link', { name: 'About' }).first()).toBeVisible()
    expect(await page.locator('canvas').count()).toBe(15)
  })
})
