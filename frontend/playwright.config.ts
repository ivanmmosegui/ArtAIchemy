import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: false,
  retries: 2,
  workers: 1,
  timeout: 60000,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:4201',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { 
        ...devices['Desktop Safari'],
        actionTimeout: 60000,
        navigationTimeout: 60000,
      },
      fullyParallel: false,
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
    {
      name: 'Microsoft Edge',
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
    },
  ],
  webServer: [
    {
      command: 'ng serve --configuration=testing --port=4201',
      url: 'http://localhost:4201',
      name: 'Frontend',
      reuseExistingServer: true
    },
    {
      command: 'pip install -r requirements-render.txt && python app.py',
      url: 'http://localhost:5001',
      name: 'Backend',
      timeout: 120 * 1000,
      cwd: '../backend',
      reuseExistingServer: true,
      env: {
        TESTING: 'true',
        PORT: '5001'
      }
    }
  ]
});
