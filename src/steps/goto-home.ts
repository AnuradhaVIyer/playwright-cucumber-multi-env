import { Given } from '@cucumber/cucumber';


Given('I am on the Sauce Demo login page', async function () {
  const burl: string = process.env.BASE_URL!;
  await this.page.goto(burl); 
});