import { Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { InventoryAPI } from '../../../../api/InventoryAPI';
import { CustomWorld } from '../../../../support/world';

When('I request the inventory list', async function (this: CustomWorld) {
  this.response = await new InventoryAPI(this.api).getInventory();
});

When('I request the inventory list with limit {int} and skip {int}', async function (this: CustomWorld, limit: number, skip: number) {
  this.response = await new InventoryAPI(this.api).getInventory({ limit, skip });
});

When('I request product {string}', async function (this: CustomWorld, id: string) {
  this.response = await new InventoryAPI(this.api).getProduct(id);
});

When('I request products in category {string}', async function (this: CustomWorld, category: string) {
  this.response = await new InventoryAPI(this.api).getByCategory(category);
});

Then('every product should have category {string}', async function (this: CustomWorld, category: string) {
  const { products } = await this.response!.json();
  expect(products.length).toBeGreaterThan(0);
  for (const product of products) expect(product.category).toBe(category);
});

Then('the response should contain {int} products', async function (this: CustomWorld, count: number) {
  const { products } = await this.response!.json();
  expect(products).toHaveLength(count);
});
