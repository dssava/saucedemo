import { defineConfig, devices } from '@playwright/test';
import { env } from './helpers/config/env';

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // Public demo services are occasionally flaky: one retry on CI only.
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI
    ? [['github'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'never' }]],
  use: { trace: 'on-first-retry', screenshot: 'only-on-failure', actionTimeout: 10_000, navigationTimeout: 20_000 },
  projects: [
    {
      name: 'ui',
      testDir: 'tests/ui',
      use: { ...devices['Desktop Chrome'], baseURL: env.uiUrl, testIdAttribute: 'data-test' },
    },
    { name: 'api', testDir: 'tests/api', use: { baseURL: env.apiUrl } },
  ],
});
