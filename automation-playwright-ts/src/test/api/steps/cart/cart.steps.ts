import { When } from '@cucumber/cucumber';
import { CartAPI } from '../../../../api/CartAPI';
import { CustomWorld } from '../../../../support/world';

When('I add product {int} to the cart', async function (this: CustomWorld, productId: number) {
  this.response = await new CartAPI(this.api).addToCart(productId);
});
