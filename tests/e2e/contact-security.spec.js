import { test, expect } from '@playwright/test'
import { stable } from './helpers'

const ENDPOINT = 'https://api.emailjs.com/**'

async function openContact(page) {
  await page.goto('/#contact')
  await stable(page)
  await expect(page.getByLabel('Name')).toBeVisible()
}

test('invalid input never produces an EmailJS request', async ({ page }) => {
  let requests = 0
  await page.route(ENDPOINT, (route) => { requests += 1; return route.abort() })
  await openContact(page)

  await page.getByRole('button', { name: 'Send' }).click()
  await page.getByLabel('Name').fill('   ')
  await page.getByLabel('Email').fill('ada@example.com')
  await page.getByLabel('Message').fill('Hello')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByRole('alert')).toContainText('fill all fields')

  await page.getByLabel('Name').fill('Ada')
  await page.getByLabel('Email').fill('not-an-email')
  expect(await page.getByLabel('Email').evaluate((el) => el.checkValidity())).toBe(false)
  await page.getByRole('button', { name: 'Send' }).click()

  await page.getByLabel('Email').fill('ada@example.com')
  await page.getByLabel('Message').fill('a'.repeat(2001))
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByRole('alert')).toContainText('too long')

  expect(requests).toBe(0)
})

test('valid submission sends only intended fields and clears the form', async ({ page }) => {
  const bodies = []
  await page.route(ENDPOINT, async (route) => {
    bodies.push(route.request().postData() || '')
    await route.fulfill({ status: 200, body: 'OK' })
  })
  await openContact(page)

  await page.getByLabel('Name').fill(' 张伟 ')
  await page.getByLabel('Email').fill(' ada@example.com ')
  await page.getByLabel('Message').fill('Line one\nLine two')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByRole('status')).toContainText('Thank you')

  expect(bodies).toHaveLength(1)
  expect(bodies[0]).toContain('张伟')
  expect(bodies[0]).toContain('ada@example.com')
  expect(bodies[0]).toContain('Line one')
  expect(bodies[0]).toContain('Line two')
  expect(await page.getByLabel('Name').inputValue()).toBe('')
  expect(await page.getByLabel('Message').inputValue()).toBe('')
})

test('rapid repeated clicks produce exactly one request', async ({ page }) => {
  let requests = 0
  await page.route(ENDPOINT, async (route) => {
    requests += 1
    await new Promise((resolve) => setTimeout(resolve, 400))
    await route.fulfill({ status: 200, body: 'OK' })
  })
  await openContact(page)
  await page.getByLabel('Name').fill('Ada')
  await page.getByLabel('Email').fill('ada@example.com')
  await page.getByLabel('Message').fill('Hello')

  const button = page.getByRole('button', { name: /Send|sending/ })
  await button.click()
  await button.click({ force: true })
  await button.click({ force: true })
  await expect(page.getByRole('status')).toContainText('Thank you')
  expect(requests).toBe(1)
})

test('provider rejection shows a friendly message and preserves input', async ({ page }) => {
  await page.route(ENDPOINT, (route) => route.fulfill({ status: 429, body: 'SENSITIVE_PROVIDER_DETAIL' }))
  await openContact(page)
  await page.getByLabel('Name').fill('Ada')
  await page.getByLabel('Email').fill('ada@example.com')
  await page.getByLabel('Message').fill('Please keep this text')
  await page.getByRole('button', { name: 'Send' }).click()

  await expect(page.getByRole('alert')).toContainText('could not be sent')
  expect(await page.getByLabel('Message').inputValue()).toBe('Please keep this text')
  expect(await page.getByRole('button', { name: 'Send' }).isDisabled()).toBe(false)
})

test('network failure is recoverable by retry without duplicating a successful send', async ({ page }) => {
  let attempts = 0
  await page.route(ENDPOINT, async (route) => {
    attempts += 1
    if (attempts === 1) return route.abort('failed')
    await route.fulfill({ status: 200, body: 'OK' })
  })
  await openContact(page)
  await page.getByLabel('Name').fill('Ada')
  await page.getByLabel('Email').fill('ada@example.com')
  await page.getByLabel('Message').fill('Retry test')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByRole('alert')).toContainText('could not be sent')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByRole('status')).toContainText('Thank you')
  expect(attempts).toBe(2)
})
