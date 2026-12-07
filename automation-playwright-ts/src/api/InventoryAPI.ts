import { APIRequestContext } from '@playwright/test';

export class InventoryAPI {
  constructor(private readonly api: APIRequestContext) {}

  getInventory() {
    return this.api.get('/products');
  }
}
