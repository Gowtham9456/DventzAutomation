import { defineConfig, devices } from '@playwright/test';
 
export default defineConfig({
  testDir: './tests',
 
  // Execute tests sequentially
  fullyParallel: false,
  workers: 1,
 
  // Test execution settings
  timeout: 60000,
 
  expect: {
    timeout: 10000,
  },
 
  // CI settings
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
 
  reporter: 'html',
 
  use: {
    trace: 'on-first-retry',
    actionTimeout: 30000,
    navigationTimeout: 30000,
  },
 
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});