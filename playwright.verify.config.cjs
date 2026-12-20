// Maintained verification config — points at a dedicated, freshly-built preview.
// Does NOT modify the owner's playwright.config.js. Set VERIFY_PORT to override.
const { defineConfig } = require('@playwright/test')
const port = process.env.VERIFY_PORT || '4199'
module.exports = defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  retries: 0,
  workers: 1,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${port}`,
    channel: 'chrome',
    viewport: { width: 1280, height: 720 },
    trace: 'off',
    screenshot: 'off',
    actionTimeout: 10000,
    navigationTimeout: 20000,
  },
})
