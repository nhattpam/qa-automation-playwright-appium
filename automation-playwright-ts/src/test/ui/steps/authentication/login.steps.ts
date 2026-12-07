import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../../../../support/world';

Given('I am on the SauceDemo login page', async function (this: CustomWorld) {
  await this.loginPage.goto();
});

When('I login with username {string} and password {string}', async function (this: CustomWorld, username: string, password: string) {
  await this.loginPage.login(username, password);
});

When('I click the login button', async function (this: CustomWorld) {
  await this.loginPage.clickLoginButton();
});

Then('I should be redirected to the inventory page', async function (this: CustomWorld) {
  await this.loginPage.assertLoginSuccess();
});

Then('I should see an error message containing {string}', async function (this: CustomWorld, expected: string) {
  await this.loginPage.assertErrorContains(expected);
});

// Session comes from the @authenticated hook (storageState), so no UI login per scenario.
Given('I am logged in as a standard user', async function (this: CustomWorld) {
  await this.inventoryPage.goto();
  await this.inventoryPage.assertPageLoaded();
});
