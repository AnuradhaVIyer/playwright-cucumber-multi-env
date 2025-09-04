import { test, expect } from './custom-test';

/*test.beforeEach(async ({ page }, testInfo) => {
  if (process.env.BROWSERSTACK_RUN === 'true') {
    // 👇 update the test name dynamically
    await page.evaluate((_testTitle) => {
      // BrowserStack JS executor updates the session name
      // see: https://www.browserstack.com/docs/automate/playwright/mark-test
      // @ts-ignore
      return window.browserstack_executor({
        action: 'setSessionName',
        arguments: { name: _testTitle },
      });
    }, testInfo.title);
  }
});*/

test('login to the application', async ({ page }) => {
  const username = process.env.APP_USERNAME!;
  const password = process.env.APP_PASSWORD!;
  const url = process.env.BASE_URL!; 

  await page.goto(url); // Uses the baseURL from playwright.config.ts

  console.log(`Attempting to log in with user: ${username}`);
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL("inventory.html");
});

test('invalid login', async ({ page }) => {
  const username = process.env.APP_INVALID_USERNAME!;
  const password = process.env.APP_PASSWORD!;
  const url = process.env.BASE_URL!; 
  const errorMessage = "Epic sadface: Username and password do not match any user in this service";

  await page.goto(url); // Uses the baseURL from playwright.config.ts

  console.log(`Attempting to log in with user: ${username}`);
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="error"]')).toContainText(errorMessage);
});