// src/config/browserstack.config.ts
export function getBrowserStackConfig(browserName: string = "chrome", testName?: string) {
  const username = process.env.BROWSERSTACK_USERNAME;
  const accessKey = process.env.BROWSERSTACK_ACCESS_KEY;

  if (!username || !accessKey) {
    throw new Error(
      "BROWSERSTACK_USERNAME and BROWSERSTACK_ACCESS_KEY environment variables are not set."
    );
  }

  const capabilities = {
    browser: browserName,
    browser_version: "latest",
    os: "Windows",
    os_version: "10",
    name: testName || `Playwright-Test-${browserName}`,
    build: `Playwright-Build-${Date.now()}`,
    "browserstack.username": username,
    "browserstack.accessKey": accessKey,
  };

  return {
    wsEndpoint: `wss://cdp.browserstack.com/playwright?caps=${encodeURIComponent(
      JSON.stringify(capabilities)
    )}`,
  };
}

