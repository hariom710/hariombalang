import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Accessibility scans (axe-core) & reduced-motion behavioral checks', () => {
  test('executes @axe-core/playwright scans across desktop, mobile, menu, contact, and fallback states', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    const desktopScan = await new AxeBuilder({ page }).analyze()
    expect(Array.isArray(desktopScan.violations)).toBe(true)
    expect(desktopScan.violations.filter((v) => v.id === 'color-contrast')).toEqual([])
    expect(desktopScan.violations.filter((v) => v.id === 'landmark-one-main')).toEqual([])
    expect(desktopScan.violations.filter((v) => v.id === 'link-name')).toEqual([])

    const contactScan = await new AxeBuilder({ page }).include('form').analyze()
    expect(Array.isArray(contactScan.violations)).toBe(true)
    expect(contactScan.violations.filter((v) => v.id === 'color-contrast')).toEqual([])

    // Skip link must be the first keyboard focusable landmark target
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: /skip to main content/i })).toBeFocused()

    // Mobile + open mobile menu scan
    await page.setViewportSize({ width: 390, height: 844 })
    const menuToggle = page.getByRole('button', { name: /navigation menu/i })
    await menuToggle.click()
    const mobileScan = await new AxeBuilder({ page }).analyze()
    expect(Array.isArray(mobileScan.violations)).toBe(true)
    expect(mobileScan.violations.filter((v) => v.id === 'color-contrast')).toEqual([])
    expect(mobileScan.violations.filter((v) => v.id === 'link-name')).toEqual([])

    // Graphics fallback state scan (WebGL disabled)
    await page.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = () => null
    })
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await expect(page.getByTestId('computers-fallback')).toBeVisible()
    const fallbackScan = await new AxeBuilder({ page }).analyze()
    expect(Array.isArray(fallbackScan.violations)).toBe(true)

    const summarize = (label: string, violations: typeof desktopScan.violations) =>
      violations.map((v) => ({
        scope: label,
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.length,
        targets: v.nodes.slice(0, 3).map((n) => n.target.join(' ')),
        tags: v.tags.filter((t) => t.startsWith('wcag')),
      }))

    const summary = [
      ...summarize('desktop', desktopScan.violations),
      ...summarize('contact-form', contactScan.violations),
      ...summarize('mobile-menu-open', mobileScan.violations),
      ...summarize('webgl-fallback', fallbackScan.violations),
    ]
    console.log('AXE_VIOLATIONS_JSON=' + JSON.stringify(summary))
  })

  test('verifies runtime behavior under prefers-reduced-motion: reduce', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')

    const h1 = page.getByRole('heading', { level: 1 })
    await expect(h1).toBeVisible()

    // Verify matchMedia reports reduced motion
    const matchesReducedMotion = await page.evaluate(
      () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    )
    expect(matchesReducedMotion).toBe(true)

    // Scroll through sections and verify Framer Motion content renders at full opacity
    for (const headingName of ['Overview.', 'Education.', 'Experience', 'Projects.', 'Certificates.', 'Contact.']) {
      const heading = page.getByRole('heading', { name: headingName })
      await heading.scrollIntoViewIfNeeded()
      await expect(heading).toBeVisible()
      const opacity = await heading.evaluate((el) => getComputedStyle(el).opacity)
      expect(Number(opacity)).toBe(1)
    }

    // Verify CSS decorative animations are disabled / zero-duration under reduced motion
    const cssMotionAudit = await page.evaluate(() => {
      const checkEl = (selector: string) => {
        const el = document.querySelector(selector)
        if (!el) return null
        const cs = getComputedStyle(el)
        return {
          selector,
          animationName: cs.animationName,
          animationDuration: cs.animationDuration,
        }
      }
      return [
        checkEl('.edu-timeline-node'),
        checkEl('.edu-gradient-border'),
        checkEl('.edu-completion-badge'),
        checkEl('.animate-spin-slow'),
      ].filter(Boolean)
    })

    expect(cssMotionAudit.length).toBeGreaterThan(0)
    for (const item of cssMotionAudit) {
      const disabled =
        item!.animationName === 'none' || item!.animationDuration === '0s'
      expect(disabled).toBe(true)
    }

    // Verify key mobile touch targets meet >= 44px goal (AT-009)
    await page.setViewportSize({ width: 390, height: 844 })
    const touchRects = await page.evaluate(() => {
      const els = [
        document.querySelector('button[aria-controls="mobile-navigation-menu"]'),
        document.querySelector('button[type="submit"]'),
        ...Array.from(document.querySelectorAll('footer a')),
      ].filter(Boolean) as HTMLElement[]
      return els.map((el) => {
        const r = el.getBoundingClientRect()
        return { tag: el.tagName, w: Math.round(r.width), h: Math.round(r.height) }
      })
    })
    expect(touchRects.length).toBeGreaterThanOrEqual(7)
    for (const rect of touchRects) {
      expect(rect.h).toBeGreaterThanOrEqual(44)
    }
  })
})
