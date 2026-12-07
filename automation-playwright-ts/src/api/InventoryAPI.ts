import { APIRequestContext } from '@playwright/test';

export class InventoryAPI {
  constructor(private readonly api: APIRequestContext) {}

  getInventory(params: Record<string, string | number> = {}) {
    return this.api.get('/products', { params });
  }

  getProduct(id: string) {
    return this.api.get(`/products/${id}`);
  }

  getByCategory(category: string) {
    return this.api.get(`/products/category/${encodeURIComponent(category)}`);
  }
}
