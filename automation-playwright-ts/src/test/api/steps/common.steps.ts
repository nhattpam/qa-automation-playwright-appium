import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { validateSchema } from '../../../api/schemaValidator';
import { CustomWorld } from '../../../support/world';

// Reads a dot path such as "products.0.title" from the JSON body.
async function field(world: CustomWorld, path: string): Promise<unknown> {
  const body = await world.response!.json();
  return path.split('.').reduce<any>((value, key) => value?.[key], body);
}

Then('the response status should be {int}', async function (this: CustomWorld, statusCode: number) {
  expect(this.response!.status()).toBe(statusCode);
});

Then('the response header {string} should contain {string}', async function (this: CustomWorld, headerName: string, expectedValue: string) {
  expect(this.response!.headers()[headerName.toLowerCase()]).toContain(expectedValue);
});

Then('the response body should have property {string}', async function (this: CustomWorld, path: string) {
  expect(await field(this, path)).toBeDefined();
});

Then('the response field {string} should be {string}', async function (this: CustomWorld, path: string, expected: string) {
  expect(String(await field(this, path))).toBe(expected);
});

Then('the response should match the {string} schema', async function (this: CustomWorld, schemaName: string) {
  validateSchema(schemaName, await this.response!.json());
});
