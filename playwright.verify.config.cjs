// Temporary verification config — points at the verified 4180 production preview.
// Does not modify the owner's playwright.config.js.
const { defineConfig } = require('@playwright/test')
module.exports = defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  retries: 0,
  workers: 1,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4180',
    channel: 'chrome',
    viewport: { width: 1280, height: 720 },
    trace: 'off',
    screenshot: 'off',
    actionTimeout: 10000,
    navigationTimeout: 20000,
  },
})
