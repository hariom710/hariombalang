import { test, expect } from '@playwright/test'

test.describe('Smoke verification against isolated production preview', () => {
  test('renders React root, hero heading, navigation, all core sections, and footer without fatal JS errors', async ({ page }) => {
    const pageErrors: string[] = []
    const fatalConsoleErrors: string[] = []

    page.on('pageerror', (err) => {
      pageErrors.push(err.message)
    })
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text()
        if (/ReferenceError|TypeError|SyntaxError|Suspense is not defined|computeBoundingSphere.*NaN/i.test(text)) {
          fatalConsoleErrors.push(text)
        }
      }
    })

    await page.goto('/')
    await page.waitForLoadState('domcontentloaded')

    // React root populated
    const rootChildCount = await page.locator('#root > *').count()
    expect(rootChildCount).toBeGreaterThan(0)

    // Hero heading (semantic h1)
    const heroHeading = page.getByRole('heading', { level: 1 })
    await expect(heroHeading).toBeVisible()
    await expect(heroHeading).toContainText('Hariom')

    // Navigation bar and links
    const nav = page.getByRole('navigation')
    await expect(nav).toBeVisible()
    await expect(nav.getByRole('link', { name: 'About' })).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Work' })).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Contact' })).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Resume' })).toBeVisible()

    // Section-scoped checks (no ambiguous .first() matching navbar or prose)
    const overviewHeading = page.getByRole('heading', { name: 'Overview.' })
    await overviewHeading.scrollIntoViewIfNeeded()
    await expect(overviewHeading).toBeVisible()

    const educationHeading = page.getByRole('heading', { name: 'Education.' })
    await educationHeading.scrollIntoViewIfNeeded()
    await expect(educationHeading).toBeVisible()

    const experienceHeading = page.getByRole('heading', { name: 'Experience' })
    await experienceHeading.scrollIntoViewIfNeeded()
    await expect(experienceHeading).toBeVisible()

    const techSection = page.getByTestId('tech-section')
    await techSection.scrollIntoViewIfNeeded()
    await expect(techSection).toBeVisible()

    const projectsHeading = page.getByRole('heading', { name: 'Projects.' })
    await projectsHeading.scrollIntoViewIfNeeded()
    await expect(projectsHeading).toBeVisible()

    const certificatesHeading = page.getByRole('heading', { name: 'Certificates.' })
    await certificatesHeading.scrollIntoViewIfNeeded()
    await expect(certificatesHeading).toBeVisible()

    const contactHeading = page.getByRole('heading', { name: 'Contact.' })
    await contactHeading.scrollIntoViewIfNeeded()
    await expect(contactHeading).toBeVisible()
    await expect(page.locator('#contact').locator('..').locator('form')).toBeVisible()

    const footer = page.locator('footer')
    await footer.scrollIntoViewIfNeeded()
    await expect(footer).toBeVisible()

    expect(pageErrors).toEqual([])
    expect(fatalConsoleErrors).toEqual([])
  })
})
