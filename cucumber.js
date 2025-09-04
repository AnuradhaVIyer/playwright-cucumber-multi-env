// cucumber.js
module.exports = {
  default: {
    require: [
      "env-setup.ts", //env setup
      //"src/pages/**/*.ts",               // your page definitions
      "src/steps/**/*.ts",         // your step definitions
      "src/hooks/**/*.ts"          // beforeAll/afterAll etc.
    ],
    requireModule: ["ts-node/register"],
    format: [
      "progress",
      "json:reports/cucumber-report.json",
      "html:reports/cucumber-report.html",
      "allure-cucumberjs/reporter"
    ],
    paths: ["features/**/*.feature"],
    
  }
};
