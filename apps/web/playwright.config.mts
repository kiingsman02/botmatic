import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./test/browser",

  testMatch: "**/*.spec.ts",

  fullyParallel: false,

  forbidOnly: Boolean(process.env.CI),
  failOnFlakyTests: Boolean(process.env.CI),

  retries: process.env.CI ? 1 : 0,

  workers: 1,

  timeout: 30000,

  expect: {
    timeout: 5000,
  },

  reporter: [
    ["list"],
    [
      "html",
      {
        outputFolder: "playwright-report",
        open: "never",
      },
    ],
  ],

  outputDir: "test-results",

  use: {
    baseURL: "http://127.0.0.1:3100",

    trace: "retain-on-failure",

    screenshot: "only-on-failure",

    video: "off",
  },

  projects: [
    {
      name: "chromium",

      use: {
        ...devices["Desktop Chrome"],
      },
    },
  ],

  webServer: {
    command: "pnpm run start:test",

    url: "http://127.0.0.1:3100",

    reuseExistingServer: false,

    timeout: 120000,
  },
});
