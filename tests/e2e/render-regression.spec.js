import { test, expect } from '@playwright/test'

// Regression protection for the Phase 11D-R2 black screen: a missing Framer
// Motion import caused a ReferenceError that a successful build did not catch.
// Verifies real rendered content and uncaught runtime errors.
test('portfolio renders meaningful content without runtime errors', async ({ page }) => {
  const runtimeErrors = []
  page.on('pageerror', (error) => runtimeErrors.push(error.message))

  await page.goto('/')

  // Hero heading visible (proves React mounted and text rendered).
  await expect(page.getByRole('heading', { name: /Hi, I'm Hariom/i })).toBeVisible()

  // Meaningful sections rendered.
  await expect(page.locator('.hash-span#about')).toHaveCount(1)
  await expect(page.locator('.hash-span#tech')).toHaveCount(1)
  await expect(page.locator('.hash-span#works')).toHaveCount(1)
  await expect(page.locator('.hash-span#certificates')).toHaveCount(1)
  await expect(page.locator('.hash-span#profiles')).toHaveCount(1)
  await expect(page.locator('.hash-span#contact')).toHaveCount(1)

  // Scroll to the actual Tech section, let its entrance animation run, then
  // verify the approved Tech Stack heading is visible.
  await page.locator('.hash-span#tech').scrollIntoViewIfNeeded()
  await expect(page.getByText('Tech Stack.', { exact: true })).toBeVisible()

  // No uncaught runtime errors (the missing motion import produced one).
  expect(runtimeErrors).toEqual([])
})
