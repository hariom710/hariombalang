import { test, expect } from '@playwright/test'

// Confirmed defect correction: a failed 3D model request must not unmount the
// entire React tree. The boundary isolates genuine failures only.
test('failed hero model isolates 3D error without blanking the portfolio', async ({ page }) => {
  await page.route('**/desktop_pc/scene.bin', route => route.abort())
  await page.goto('/', { waitUntil: 'load' })
  await expect(page.locator('h1')).toContainText('Hariom')
  await expect(page.locator('main')).toBeVisible()
  await expect(page.locator('#contact')).toHaveCount(1)
  // Other canvases remain mounted and animated.
  expect(await page.locator('canvas').count()).toBeGreaterThanOrEqual(14)
})
