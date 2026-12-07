import { Given, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { AuthAPI } from '../../../../api/AuthAPI';
import { CustomWorld } from '../../../../support/world';

When('I log in via API with username {string} and password {string}', async function (this: CustomWorld, username: string, password: string) {
  this.response = await new AuthAPI(this.api).login(username, password);
});

Given('I am logged in via API as {string} with password {string}', async function (this: CustomWorld, username: string, password: string) {
  const response = await new AuthAPI(this.api).login(username, password);
  expect(response.status()).toBe(200);
  this.accessToken = (await response.json()).accessToken;
});

// token: "valid" = the token from the login step, "none" = no header, anything else is sent as-is.
When('I request the current user with a {string} token', async function (this: CustomWorld, token: string) {
  const value = token === 'valid' ? this.accessToken : token === 'none' ? undefined : token;
  this.response = await new AuthAPI(this.api).me(value);
});
