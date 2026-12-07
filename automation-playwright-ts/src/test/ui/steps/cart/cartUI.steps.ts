import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../../../support/world';

Then('the cart title should be visible', async function (this: CustomWorld) {
  await this.cartPage.assertPageLoaded();
});

Then('the cart item should show name, price, description and quantity', async function (this: CustomWorld) {
  await this.cartPage.assertCartItemStructure();
});

Then('the checkout button should be visible', async function (this: CustomWorld) {
  await expect(this.cartPage.checkoutButton).toBeVisible();
});
