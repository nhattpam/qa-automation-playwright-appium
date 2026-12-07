import { APIRequestContext } from '@playwright/test';

export class CartAPI {
  constructor(private readonly api: APIRequestContext) {}

  addToCart(productId: number, quantity = 1, userId = 1) {
    return this.api.post('/carts/add', {
      data: { userId, products: [{ id: productId, quantity }] },
    });
  }
}
