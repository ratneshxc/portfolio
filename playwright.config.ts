import { defineConfig, devices } from '@playwright/test';

const localChrome = process.env.PORTFOLIO_CHROME;
const port = process.env.PORTFOLIO_TEST_PORT || '4173';
const url = process.env.PORTFOLIO_TEST_URL || 'http://127.0.0.1:' + port;

export default defineConfig({
  testDir: './e2e',
  use: { baseURL: url, trace: 'retain-on-failure' },
  projects: localChrome
    ? [
        {
          name: 'chromium',
          use: { ...devices['Desktop Chrome'], launchOptions: { executablePath: localChrome } },
        },
      ]
    : [
        { name: 'chromium', use: devices['Desktop Chrome'] },
        { name: 'firefox', use: devices['Desktop Firefox'] },
        { name: 'webkit', use: devices['Desktop Safari'] },
      ],
  ...(process.env.PORTFOLIO_TEST_URL
    ? {}
    : {
        webServer: {
          command: 'pnpm preview --strictPort --port ' + port,
          url,
          reuseExistingServer: !process.env.CI,
        },
      }),
});
