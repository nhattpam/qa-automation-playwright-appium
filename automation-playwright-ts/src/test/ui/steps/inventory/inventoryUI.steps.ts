import { Then } from '@cucumber/cucumber';
import { CustomWorld } from '../../../../support/world';

Then('each product card should show a name, description, price and Add to cart button', async function (this: CustomWorld) {
  await this.inventoryPage.assertAllProductsHaveRequiredElements();
});

Then('the shopping cart icon should be visible', async function (this: CustomWorld) {
  await this.inventoryPage.assertCartIconVisible();
});
