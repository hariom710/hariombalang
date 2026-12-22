import { test, expect } from '@playwright/test'

test.describe('Contact form mocked integration (no real submissions)', () => {
  test.beforeEach(async ({ page }) => {
    // Safety block on any unexpected outbound EmailJS or external mail traffic
    await page.route('**/*emailjs*/**', (route) => route.abort('failed'))
  })

  test('rejects whitespace-only fields and invalid email without sending EmailJS requests', async ({ page }) => {
    const emailRequests: string[] = []
    await page.route('https://api.emailjs.com/**', (route) => {
      emailRequests.push(route.request().url())
      return route.fulfill({ status: 200, contentType: 'text/plain', body: 'OK' })
    })

    const dialogs: string[] = []
    page.on('dialog', async (dialog) => {
      dialogs.push(dialog.message())
      await dialog.accept()
    })

    await page.goto('/')
    const form = page.locator('form')
    await form.scrollIntoViewIfNeeded()
    await expect(form).toBeVisible()

    // 1. Whitespace-only input bypasses HTML required, caught by handleSubmit trim() check
    await form.locator('input[name="name"]').fill('   ')
    await form.locator('input[name="email"]').fill('valid@example.com')
    await form.locator('textarea[name="message"]').fill('Test message')
    await form.locator('button[type="submit"]').click()

    await expect(form.locator('[data-testid="contact-status"]')).toBeVisible()
    await expect(form.locator('[data-testid="contact-status"]')).toHaveAttribute('role', 'alert')
    await expect(form.locator('[data-testid="contact-status"]')).toContainText('Please fill all fields')
    await expect(form.locator('input[name="name"]')).toHaveAttribute('aria-invalid', 'true')
    expect(dialogs).toEqual([])
    expect(emailRequests).toEqual([])

    // 2. Invalid email blocked by native type="email" constraint validation
    await form.locator('input[name="name"]').fill('Test User')
    await form.locator('input[name="email"]').fill('not-an-email')
    await form.locator('textarea[name="message"]').fill('Test message')
    await form.locator('button[type="submit"]').click()

    const emailInvalid = await form
      .locator('input[name="email"]')
      .evaluate((el) => (el as HTMLInputElement).validity.typeMismatch)
    expect(emailInvalid).toBe(true)
    expect(emailRequests).toEqual([])
  })

  test('shows loading state, sends mocked payload, resets on success, and recovers from failure', async ({ page }) => {
    let shouldFail = true
    let releaseRequest: (() => void) | null = null
    const capturedBodies: string[] = []

    await page.route('https://api.emailjs.com/**', async (route) => {
      capturedBodies.push(route.request().postData() || '')
      await new Promise<void>((resolve) => {
        releaseRequest = resolve
      })
      if (shouldFail) {
        return route.fulfill({
          status: 500,
          contentType: 'text/plain',
          body: 'Mocked EmailJS outage',
        })
      }
      return route.fulfill({ status: 200, contentType: 'text/plain', body: 'OK' })
    })

    const dialogs: string[] = []
    page.on('dialog', async (dialog) => {
      dialogs.push(dialog.message())
      await dialog.accept()
    })

    await page.goto('/')
    const form = page.locator('form')
    await form.scrollIntoViewIfNeeded()

    await form.locator('input[name="name"]').fill('Automated Test')
    await form.locator('input[name="email"]').fill('tester@example.com')
    await form.locator('textarea[name="message"]').fill('Mocked failure then recovery test')

    const submitBtn = form.locator('button[type="submit"]')
    await submitBtn.click()

    await expect.poll(() => Boolean(releaseRequest)).toBe(true)
    await expect(submitBtn).toHaveText('Sending...')
    await expect(submitBtn).toBeDisabled()
    await expect(form.locator('[data-testid="contact-status"]')).toContainText('Sending message')
    // Duplicate submission prevented while request is in flight
    await submitBtn.click({ force: true })
    expect(capturedBodies.length).toBe(1)

    releaseRequest!()
    releaseRequest = null

    await expect(form.locator('[data-testid="contact-status"]')).toHaveAttribute('role', 'alert')
    await expect(form.locator('[data-testid="contact-status"]')).toContainText('Message could not be sent')
    await expect(submitBtn).toHaveText('Send')
    await expect(submitBtn).toBeEnabled()
    expect(dialogs).toEqual([])

    // Preserves form values on failure for recovery
    await expect(form.locator('input[name="name"]')).toHaveValue('Automated Test')
    await expect(form.locator('textarea[name="message"]')).toHaveValue('Mocked failure then recovery test')

    // Retry with mocked 200 OK
    shouldFail = false
    await submitBtn.click()

    await expect.poll(() => Boolean(releaseRequest)).toBe(true)
    await expect(submitBtn).toHaveText('Sending...')
    releaseRequest!()
    releaseRequest = null

    await expect(form.locator('[data-testid="contact-status"]')).toHaveAttribute('role', 'status')
    await expect(form.locator('[data-testid="contact-status"]')).toContainText('Thank you! Your message has been sent.')
    expect(dialogs).toEqual([])

    await expect(submitBtn).toHaveText('Send')
    await expect(form.locator('input[name="name"]')).toHaveValue('')
    await expect(form.locator('input[name="email"]')).toHaveValue('')
    await expect(form.locator('textarea[name="message"]')).toHaveValue('')
    expect(capturedBodies.length).toBe(2)
    expect(capturedBodies[1]).toContain('Automated Test')
    expect(capturedBodies[1]).not.toContain('b1865741@gmail.com')
  })

  test('silently drops automated submissions when hidden honeypot field is filled', async ({ page }) => {
    const emailRequests: string[] = []
    await page.route('https://api.emailjs.com/**', (route) => {
      emailRequests.push(route.request().url())
      return route.fulfill({ status: 200, contentType: 'text/plain', body: 'OK' })
    })

    await page.goto('/')
    const form = page.locator('form')
    await form.scrollIntoViewIfNeeded()

    await form.locator('input[name="name"]').fill('Bot Sender')
    await form.locator('input[name="email"]').fill('bot@example.com')
    await form.locator('textarea[name="message"]').fill('Automated bot payload')
    await form.locator('input[name="website"]').evaluate((el) => {
      const input = el as HTMLInputElement
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
      setter?.call(input, 'https://spam.example.com')
      input.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await form.locator('button[type="submit"]').click()

    await page.waitForTimeout(300)
    expect(emailRequests).toEqual([])
  })
})
