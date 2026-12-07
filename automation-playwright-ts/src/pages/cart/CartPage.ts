import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly title: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.cartItems = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  private product(productName: string): Locator {
    return this.cartItems.filter({ hasText: productName });
  }

  async assertPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/cart\.html/);
    await expect(this.title).toHaveText('Your Cart');
  }

  // count() does not wait, so reading the list right after navigation could return [] (flaky).
  // Web-first assertions retry until the cart has rendered.
  async assertContains(productName: string): Promise<void> {
    await expect(this.product(productName)).toBeVisible();
  }

  async assertNotContains(productName: string): Promise<void> {
    await expect(this.product(productName)).toHaveCount(0);
  }

  async assertCartItemStructure(): Promise<void> {
    const item = this.cartItems.first();
    await expect(item.getByTestId('inventory-item-name')).toBeVisible();
    await expect(item.getByTestId('inventory-item-desc')).toBeVisible();
    await expect(item.getByTestId('inventory-item-price')).toBeVisible();
    await expect(item.getByTestId('item-quantity')).toBeVisible();
  }

  async removeProduct(productName: string): Promise<void> {
    await this.product(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async clickCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
