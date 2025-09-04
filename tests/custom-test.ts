import { test as baseTest, Browser, BrowserContext, Page, chromium } from "@playwright/test";
import { getBrowserStackConfig } from "../src/config/browserstack.config";

const isBrowserStackRun = process.env.BROWSERSTACK_RUN === "true";
const browserName = process.env.BROWSER_NAME || "chrome";

export const test = baseTest.extend<{
  browser: Browser;
  context: BrowserContext;
  page: Page;
}>({
  browser: async ({}, use) => {
    let browser: Browser;

    if (isBrowserStackRun) {
      const { wsEndpoint } = getBrowserStackConfig(browserName);
      console.log(`Connecting to BrowserStack at: ${wsEndpoint}`);
      browser = await chromium.connect({ wsEndpoint });
    } else {
      browser = await chromium.launch({ headless: false });
    }

    await use(browser);

    if (!isBrowserStackRun) {
      await browser.close();
    }
  },

  context: async ({ browser }, use) => {
    const context = await browser.newContext();
    await use(context);
    await context.close();
  },

  page: async ({ context }, use) => {
    const page = await context.newPage();
    await use(page);
    await page.close();
  },
});

export { expect } from "@playwright/test";
