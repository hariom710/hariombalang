import { test, expect } from '@playwright/test'
import { responsiveWidths, stable, layoutGeometry } from './helpers'

const rIds = ['R01', 'R02', 'R03', 'R04', 'R05', 'R06', 'R07', 'R08', 'R09', 'R10', 'R11', 'R12', 'R13', 'R14', 'R15', 'R16', 'R17', 'R18', 'R19']

for (let i = 0; i < responsiveWidths.length; i += 1) {
  const width = responsiveWidths[i]
  const id = rIds[i]
  test(`${id} layout basics at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 })
    await page.goto('/')
    await stable(page)
    const g = await layoutGeometry(page)
    expect(g.sectionCount).toBe(9)
    expect(g.brokenImages).toBe(0)
    expect(g.footerVisible).toBe(true)
    expect(g.bodyHeight).toBeGreaterThan(1000)
    expect(g.navbarHeight).toBeLessThanOrEqual(80)
    expect(g.canvasCount).toBe(width <= 768 ? 15 : 16)
  })
}
