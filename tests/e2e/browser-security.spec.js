/* global process */
import { test, expect } from '@playwright/test'
import { spawn } from 'node:child_process'

const ENFORCE = 'http://127.0.0.1:4181'
const REPORT = 'http://127.0.0.1:4182'
const processes = []

async function startServer(port, flag) {
  const child = spawn('node', ['tools/security-preview.mjs', flag], {
    env: { ...process.env, PORT: String(port) },
    stdio: 'ignore',
  })
  processes.push(child)
  for (let i = 0; i < 40; i += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/`)
      if (response.ok) return
    } catch { /* not ready */ }
    await new Promise((resolve) => setTimeout(resolve, 250))
  }
  throw new Error(`security preview server did not start on ${port}`)
}

test.beforeAll(async () => {
  await startServer(4181, '--enforce')
  await startServer(4182, '--report')
})

test.afterAll(() => {
  for (const child of processes) child.kill()
})

test('enforced CSP and security headers are present on the local production build', async ({ page }) => {
  const response = await page.request.get(ENFORCE)
  expect(response.status()).toBe(200)
  const headers = response.headers()
  expect(headers['content-security-policy']).toContain("script-src 'self' 'wasm-unsafe-eval'")
  expect(headers['content-security-policy']).toContain('frame-ancestors \'none\'')
  expect(headers['content-security-policy']).toContain('connect-src \'self\' https://api.emailjs.com')
  expect(headers['x-content-type-options']).toBe('nosniff')
  expect(headers['x-frame-options']).toBe('DENY')
  expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin')
  expect(headers['permissions-policy']).toContain('camera=()')
})

test('legitimate resources load without CSP violations under enforced policy', async ({ page }) => {
  await page.addInitScript(() => {
    window.__csp = []
    document.addEventListener('securitypolicyviolation', (event) => {
      window.__csp.push({ directive: event.violatedDirective, blocked: event.blockedURI })
    })
  })
  const failed = []
  page.on('requestfailed', (request) => failed.push(request.url()))
  await page.goto(ENFORCE)
  await page.waitForTimeout(2000)
  const state = await page.evaluate(() => ({
    violations: window.__csp,
    canvases: document.querySelectorAll('canvas').length,
    balls: document.querySelectorAll('.hash-span#tech ~ div canvas').length,
    animations: document.getAnimations().filter((a) => a.playState === 'running' && a.animationName).length,
    fonts: document.fonts.size,
  }))
  expect(state.violations).toEqual([])
  expect(state.canvases).toBe(16)
  expect(state.balls).toBe(13)
  expect(state.animations).toBeGreaterThan(0)
  expect(state.fonts).toBeGreaterThan(0)
  expect(failed).toEqual([])
})

test('prohibited inline script and external image are blocked by enforced policy', async ({ page }) => {
  await page.addInitScript(() => {
    window.__csp = []
    document.addEventListener('securitypolicyviolation', (event) => window.__csp.push(event.violatedDirective))
  })
  await page.goto(ENFORCE)
  const result = await page.evaluate(async () => {
    const script = document.createElement('script')
    script.textContent = 'window.__evil = 1'
    document.head.appendChild(script)
    const image = document.createElement('img')
    image.src = 'https://example.invalid/blocked.png'
    document.body.appendChild(image)
    await new Promise((resolve) => setTimeout(resolve, 500))
    return { evil: !!window.__evil, directives: window.__csp }
  })
  expect(result.evil).toBe(false)
  expect(result.directives).toContain('script-src-elem')
  expect(result.directives).toContain('img-src')
})

test('external anchors and programmatic navigation isolate the opener', async ({ page }) => {
  await page.addInitScript(() => {
    window.__opens = []
    window.open = (...args) => { window.__opens.push(args); return null }
  })
  await page.goto(ENFORCE)
  const rels = await page.evaluate(() => [...document.querySelectorAll('a[target="_blank"]')].map((a) => a.rel))
  expect(rels.length).toBeGreaterThan(0)
  expect(rels.every((rel) => rel.includes('noopener'))).toBe(true)
  await page.locator('.hash-span#works').scrollIntoViewIfNeeded()
  await page.locator('.hash-span#works ~ div div.cursor-pointer').first().click({ force: true })
  const opens = await page.evaluate(() => window.__opens)
  expect(opens.length).toBeGreaterThan(0)
  expect(opens.every((args) => args[1] === '_blank' && args[2].includes('noopener'))).toBe(true)
})

test('framing is denied and sensitive browser features are disabled', async ({ page }) => {
  await page.goto(ENFORCE)
  const features = await page.evaluate(() => ({
    camera: document.featurePolicy?.allowsFeature('camera'),
    geolocation: document.featurePolicy?.allowsFeature('geolocation'),
  }))
  expect(features.camera).toBe(false)
  expect(features.geolocation).toBe(false)

  const harness = await page.context().newPage()
  await harness.setContent(`<iframe src="${ENFORCE}"></iframe>`)
  await harness.waitForTimeout(1200)
  const framed = await harness.evaluate(() => {
    const frame = document.querySelector('iframe')
    try { return !!frame.contentWindow.location.href } catch { return false }
  })
  expect(framed).toBe(false)
  await harness.close()
})

test('static assets use correct MIME types with nosniff', async ({ page }) => {
  const html = await (await page.request.get(ENFORCE)).text()
  const scriptPath = html.match(/src="(\.\/assets\/[^"]+\.js)"/)?.[1]?.replace(/^\./, '')
  const cssPath = html.match(/href="(\.\/assets\/[^"]+\.css)"/)?.[1]?.replace(/^\./, '')
  expect(scriptPath).toBeTruthy()
  expect(cssPath).toBeTruthy()
  const checks = [
    [scriptPath, 'text/javascript'],
    [cssPath, 'text/css'],
    ['/logo.svg', 'image/svg+xml'],
    ['/planet/scene.gltf', 'model/gltf+json'],
  ]
  for (const [path, expectedType] of checks) {
    const response = await page.request.get(`${ENFORCE}${path}`)
    expect(response.status()).toBe(200)
    expect(response.headers()['x-content-type-options']).toBe('nosniff')
    expect(response.headers()['content-type']).toContain(expectedType)
  }
})

test('report-only policy is delivered without blocking resources', async ({ page }) => {
  const response = await page.request.get(REPORT)
  expect(response.headers()['content-security-policy-report-only']).toContain('default-src')
  expect(response.headers()['content-security-policy']).toBeUndefined()
  await page.addInitScript(() => {
    window.__csp = []
    document.addEventListener('securitypolicyviolation', (event) => window.__csp.push(event.violatedDirective))
  })
  await page.goto(REPORT)
  await page.waitForTimeout(1500)
  expect(await page.evaluate(() => window.__csp)).toEqual([])
})

test('contact form still submits under enforced policy with mocked EmailJS', async ({ page }) => {
  let requests = 0
  await page.route('https://api.emailjs.com/**', async (route) => {
    requests += 1
    await route.fulfill({ status: 200, body: 'OK' })
  })
  await page.goto(ENFORCE)
  await page.getByLabel('Name').fill('Ada')
  await page.getByLabel('Email').fill('ada@example.com')
  await page.getByLabel('Message').fill('CSP compatibility test')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByRole('status')).toContainText('Thank you')
  expect(requests).toBe(1)
})
