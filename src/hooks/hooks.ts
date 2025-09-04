import {
  BeforeAll,
  AfterAll,
  Before,
  After,
  setDefaultTimeout,
  ITestCaseHookParameter,
} from "@cucumber/cucumber";
import { Browser, chromium } from "playwright";
import { getBrowserStackConfig } from "../config/browserstack.config";
import { CustomWorld } from "./world";

setDefaultTimeout(60000);

let browser: Browser;

BeforeAll(async function () {
  const isBrowserStackRun = process.env.BROWSERSTACK_RUN === "true";
  console.log("✅ Browser opened.");
  if (isBrowserStackRun) {
    const { wsEndpoint } = getBrowserStackConfig("chrome");
    browser = await chromium.connect(wsEndpoint);
  } else {
    browser = await chromium.launch({ headless: false });
  }
});

AfterAll(async function () {
  await browser?.close().catch(() => {});
  console.log("✅ Browser closed.");
});

Before(async function (this: CustomWorld, scenario: ITestCaseHookParameter) {
  this.testName = scenario.pickle.name;
  console.log(`🎬 Starting scenario: ${this.testName}`);
  this.context = await browser.newContext();
  this.page = await this.context.newPage();

  /*if (process.env.BROWSERSTACK_RUN === "true") {
    await this.page.evaluate((_title) => {
      // @ts-ignore
      return window.browserstack_executor({
        action: "setSessionName",
        arguments: { name: _title },
      });
    }, this.testName);
  }*/

  
});

After(async function (this: CustomWorld, scenario: ITestCaseHookParameter) {
  console.log(`🏁 Finished scenario: ${this.testName}`);

  if (process.env.BROWSERSTACK_RUN === "true" && this.page) {
    const status = scenario.result?.status === "PASSED" ? "passed" : "failed";
   
    /* await this.page.evaluate((_status) => {
      // @ts-ignore
      return window.browserstack_executor({
        action: "setSessionStatus",
        arguments: {
          status: _status,
          reason: _status === "passed" ? "Scenario passed" : "Scenario failed",
        },
      });
    }, status);
  }*/

  await this.page?.close();
  await this.context?.close();
}
});
