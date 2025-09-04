import { setWorldConstructor, World, IWorldOptions } from "@cucumber/cucumber";
import { Browser, BrowserContext, Page, chromium } from "playwright";
import dotenv from "dotenv";
import { getBrowserStackConfig } from "../config/browserstack.config";

dotenv.config();

class CustomWorld extends World {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  testName?: string;

  constructor(options: IWorldOptions) {
    super(options);
  }

  async launchBrowser() {
    if (process.env.BROWSERSTACK_RUN === "true") {
      const { wsEndpoint } = getBrowserStackConfig("chromium");
      console.log(`🔗 Connecting to BrowserStack at: ${wsEndpoint}`);
      this.browser = await chromium.connect(wsEndpoint);
    } else {
      this.browser = await chromium.launch({ headless: true });
    }

    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  async closeBrowser() {
    await this.page?.close().catch(() => {});
    await this.context?.close().catch(() => {});
    await this.browser?.close().catch(() => {});
  }
}

setWorldConstructor(CustomWorld);

export { CustomWorld };
