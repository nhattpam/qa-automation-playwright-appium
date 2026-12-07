import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../../../../support/world';


Then('the inventory list should be visible', async function (this: CustomWorld) {
  await this.inventoryPage.assertPageLoaded();
});

When('I add {string} to the cart', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage.addProductToCart(productName);
});

When('I remove {string} from the cart', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage.removeProductFromCart(productName);
});

Then('the cart badge should show {int}', async function (this: CustomWorld, expectedCount: number) {
  await this.inventoryPage.assertCartBadgeCount(expectedCount);
});

When('I click the cart icon', async function (this: CustomWorld) {
  await this.inventoryPage.goToCart();
});

Then('I should be redirected to the cart page', async function (this: CustomWorld) {
  await this.cartPage.assertPageLoaded();
});

When('I sort products by {string}', async function (this: CustomWorld, option: string) {
  await this.inventoryPage.sortBy(option);
});

Then('products should be sorted by {word} {word}', async function (this: CustomWorld, field: string, direction: string) {
  await this.inventoryPage.assertSorted(field as 'name' | 'price', direction as 'asc' | 'desc');
});
