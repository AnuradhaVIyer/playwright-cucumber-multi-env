// playwright.config.ts
import { defineConfig, devices } from "@playwright/test";
import { getBrowserStackConfig } from "./src/config/browserstack.config";
import * as dotenv from "dotenv";
import path from "path";

// Load env before using
dotenv.config({
  path: process.env.ENV_FILE || path.resolve(process.cwd(), ".env"),
});

const isBrowserStackRun = process.env.BROWSERSTACK_RUN === "true";

export default defineConfig({
  globalSetup: require.resolve("./global-setup"),
  testDir: "./tests",
  fullyParallel: false,
  retries: 1,
  reporter: [
    ['html'], 
    ['allure-playwright']  // <-- Add allure reporter
  ],
  use: {
    baseURL: process.env.BASE_URL,
    trace: "on-first-retry",
  },

  projects: isBrowserStackRun
    ? [
        {
          name: "Playwright BrowserStack",
          use: {
            ...devices["Desktop Chrome"],
            browserName: "chromium",
            connectOptions: {
              wsEndpoint: getBrowserStackConfig("chromium").wsEndpoint,
            },
            // The `connectOptions` property is for an existing browser session.
            // For BrowserStack, the Playwright Test runner provides a `browserstack` object
            // to automatically manage sessions. This is a common pattern for platforms
            // that don't pre-start sessions via a websocket URL.
            // However, your code seems to be using an external method to get the wsEndpoint.
            // This is the correct way to pass it to Playwright.
          },
        },
      ]
    : [
        {
          name: "local-chromium",
          use: { ...devices["Desktop Chrome"] },
        },
        {
          name: "local-firefox",
          use: { ...devices["Desktop Firefox"] },
        },
        {
          name: "local-webkit",
          use: { ...devices["Desktop Safari"] },
        },
      ],
});