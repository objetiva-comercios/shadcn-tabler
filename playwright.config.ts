import { defineConfig, devices } from '@playwright/test'

/**
 * Playwright visual regression configuration for shadcn-tabler component showcase.
 * Three viewport projects: desktop (1280x720), mobile-sm (576px), tablet-md (768px).
 * Baselines generated on Windows, Chromium headless.
 * Regenerate with --update-snapshots when environment changes.
 */
export default defineConfig({
  testDir: './tests/visual',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  reporter: 'list',

  use: {
    baseURL: 'http://localhost:3210',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },

  expect: {
    toHaveScreenshot: {
      maxDiffPixels: 50,
      threshold: 0.1,
      animations: 'disabled',
    },
  },

  projects: [
    {
      name: 'desktop',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 720 },
      },
    },
    {
      name: 'mobile-sm',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 576, height: 900 },
      },
    },
    {
      name: 'tablet-md',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 768, height: 1024 },
      },
    },
  ],

  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3210',
    reuseExistingServer: true,
    timeout: 120000,
  },
})
