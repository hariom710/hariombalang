/* global process */
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  retries: 0,
  workers: 1,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4199',
    channel: 'chrome',
    viewport: { width: 1280, height: 720 },
    trace: 'off',
    screenshot: 'off',
    actionTimeout: 10000,
    navigationTimeout: 20000,
  },
  webServer: {
    command: 'npm run build && npx vite preview --port 4199 --strictPort',
    url: 'http://localhost:4199',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
})
