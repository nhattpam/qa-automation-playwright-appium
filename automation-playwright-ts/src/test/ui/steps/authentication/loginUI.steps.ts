import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../../../support/world';

Then('I should see the login form', async function (this: CustomWorld) {
  await this.loginPage.assertFormVisible();
});

Then('the username placeholder should be {string}', async function (this: CustomWorld, expected: string) {
  await expect(this.loginPage.usernameInput).toHaveAttribute('placeholder', expected);
});

Then('the password placeholder should be {string}', async function (this: CustomWorld, expected: string) {
  await expect(this.loginPage.passwordInput).toHaveAttribute('placeholder', expected);
});
