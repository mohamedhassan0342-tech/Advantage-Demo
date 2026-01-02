// @ts-check
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",

  /* Execution */
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,

  /* Timeouts */
  timeout: 60 * 1000,
  expect: {
    timeout: 15 * 1000,
  },

  /* Reporter */
  reporter: "html",

  /* Shared settings */
  use: {
    baseURL: "https://www.advantageonlineshopping.com",
    headless: false,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },

  /* Browser */
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  outputDir: "test-results",
});
