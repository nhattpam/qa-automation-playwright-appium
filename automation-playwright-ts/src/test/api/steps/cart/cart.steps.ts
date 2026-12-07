import { Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CartAPI } from '../../../../api/CartAPI';
import { CustomWorld } from '../../../../support/world';

When('I add product {int} to the cart', async function (this: CustomWorld, productId: number) {
  this.response = await new CartAPI(this.api).addToCart(productId);
});

When('I add product {int} with quantity {int} to the cart', async function (this: CustomWorld, productId: number, quantity: number) {
  this.response = await new CartAPI(this.api).addToCart(productId, quantity);
});

// Business rule: each line total = price x quantity, and the cart total is the sum of the lines.
Then('the cart totals should be calculated correctly', async function (this: CustomWorld) {
  const cart = await this.response!.json();
  let sum = 0;
  for (const line of cart.products) {
    expect(line.total).toBeCloseTo(line.price * line.quantity, 2);
    sum += line.total;
  }
  expect(cart.total).toBeCloseTo(sum, 2);
  expect(cart.totalQuantity).toBe(cart.products.reduce((n: number, line: { quantity: number }) => n + line.quantity, 0));
});
