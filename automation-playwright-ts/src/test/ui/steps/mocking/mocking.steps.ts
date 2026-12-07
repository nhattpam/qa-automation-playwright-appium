import { Given, Then, When } from '@cucumber/cucumber';
import { DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../../../support/world';

Given('the fruits API is mocked to return:', async function (this: CustomWorld, table: DataTable) {
  const fruits = table.hashes().map((row, index) => ({ name: row.name, id: index + 1 }));
  await this.fruitsPage.mockFruits(fruits);
});

Given('the fruits API is mocked to return an empty list', async function (this: CustomWorld) {
  await this.fruitsPage.mockFruits([]);
});

Given('the fruits API is mocked to fail with status {int}', async function (this: CustomWorld, status: number) {
  await this.fruitsPage.mockServerError(status);
});

Given('the real fruits API response gets an extra fruit {string}', async function (this: CustomWorld, name: string) {
  await this.fruitsPage.appendToRealResponse({ name, id: 9999 });
});

When('I open the fruits page', async function (this: CustomWorld) {
  await this.fruitsPage.open();
});

Then('the page should list exactly:', async function (this: CustomWorld, table: DataTable) {
  await this.fruitsPage.assertShows(table.raw().flat());
});

Then('the page should list {string} together with the real fruits', async function (this: CustomWorld, name: string) {
  await this.fruitsPage.assertContains(name);
  expect(this.fruitsPage.realFruitCount).toBeGreaterThan(0);
  await expect(this.fruitsPage.items).toHaveCount(this.fruitsPage.realFruitCount + 1);
});

Then('the page should list no fruits', async function (this: CustomWorld) {
  await expect(this.fruitsPage.heading).toBeVisible();
  await expect(this.fruitsPage.items).toHaveCount(0);
});

Then('the whole page should be blank', async function (this: CustomWorld) {
  await expect(this.fruitsPage.heading).toBeHidden();
});
