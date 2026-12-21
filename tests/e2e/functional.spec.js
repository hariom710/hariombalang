import { test, expect } from '@playwright/test'
import { stable } from './helpers'

let emailjsBlocked = false

test.beforeEach(async ({ page }) => {
  emailjsBlocked = false
  page.on('dialog', (dialog) => dialog.accept())
  await page.route('https://api.emailjs.com/**', (route) => {
    emailjsBlocked = true
    return route.abort()
  })
})

test('application renders expected content and links (T005/T007/T008/T009)', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  await expect(page.getByText('Hariom', { exact: false }).first()).toBeVisible()
  // OD-16 approved headings; Certificates section displays "Certifications."
  for (const heading of ['Overview.', 'Education.', 'Experience.', 'Projects.', 'Certifications.', 'Coding Profiles.', 'Contact.']) {
    await expect(page.getByRole('heading', { name: heading, exact: false }).first()).toBeVisible()
  }
  await expect(page.locator('.hash-span')).toHaveCount(9)
  await expect(page.locator('img')).not.toHaveCount(0)
  const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length)
  expect(broken).toBe(0)
  await expect(page.getByRole('link', { name: 'Resume' }).first()).toHaveAttribute('href', /drive\.google\.com/)
  expect(await page.locator('a[href*="github.com"]').count()).toBeGreaterThanOrEqual(2)
  expect(await page.getByRole('link', { name: /View Profile/i }).count()).toBe(4)
  expect(await page.getByRole('link', { name: /View Credential/i }).count()).toBe(8)
})

test('desktop and mobile menu navigation work (T003/T005)', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  await page.locator('nav a[href="#work"]').first().click()
  await expect(page).toHaveURL(/#work$/)
  await page.setViewportSize({ width: 390, height: 844 })
  await stable(page)
  await page.locator('img[alt="menu"]').click()
  await expect(page.getByRole('link', { name: 'About' }).first()).toBeVisible()
  const contactLink = page.getByRole('link', { name: 'Contact' }).last()
  await expect(contactLink).toBeVisible()
  await contactLink.click()
  await expect(page).toHaveURL(/#contact$/)
  const menu = page.locator('div.black-gradient.absolute')
  await expect(menu).toBeHidden()
})

test('contact form validation is safe and no real EmailJS request is sent (T010-T012/T023/T024)', async ({ page }) => {
  await page.goto('/#contact')
  await stable(page)
  await expect(page.getByLabel('Name')).toBeVisible()
  await expect(page.getByLabel('Email')).toBeVisible()
  await expect(page.getByLabel('Message')).toBeVisible()
  await page.getByRole('button', { name: 'Send' }).click()
  expect(emailjsBlocked).toBe(false)
  await page.getByLabel('Name').fill('Ada')
  await page.getByLabel('Email').fill('ada@example.com')
  await page.getByLabel('Message').fill('Hello from regression test')
  await page.evaluate(() => {
    window.__dialogs = []
    window.addEventListener('dialog', () => {})
  })
  await page.getByRole('button', { name: 'Send' }).click()
  await expect.poll(() => emailjsBlocked).toBe(true)
  expect(await page.locator('form button').textContent()).toBeTruthy()
})

test('direct hash navigation scrolls to its section after mount (FE-I-23)', async ({ page }) => {
  await page.goto('/#about')
  await stable(page)
  await expect.poll(() => page.evaluate(() => Math.round(scrollY)), { timeout: 8000 }).toBeGreaterThan(0)
  expect(await page.evaluate(() => location.hash)).toBe('#about')
})
