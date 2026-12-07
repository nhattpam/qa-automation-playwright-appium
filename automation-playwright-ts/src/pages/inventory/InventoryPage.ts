import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly inventoryList: Locator;
  readonly inventoryItems: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.inventoryList = page.getByTestId('inventory-list');
    this.inventoryItems = page.getByTestId('inventory-item');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  private product(productName: string): Locator {
    return this.inventoryItems.filter({ hasText: productName });
  }

  async goto(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  async assertPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.inventoryList).toBeVisible();
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.product(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    await this.product(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  // Web-first: retries until the badge matches, instead of reading it once.
  async assertCartBadgeCount(expected: number): Promise<void> {
    if (expected === 0) {
      await expect(this.cartBadge).toBeHidden();
    } else {
      await expect(this.cartBadge).toHaveText(String(expected));
    }
  }

  async assertAllProductsHaveRequiredElements(): Promise<void> {
    await expect(this.inventoryItems).not.toHaveCount(0);
    for (const product of await this.inventoryItems.all()) {
      await expect(product.getByTestId('inventory-item-name')).toBeVisible();
      await expect(product.getByTestId('inventory-item-desc')).toBeVisible();
      await expect(product.getByTestId('inventory-item-price')).toBeVisible();
      await expect(product.getByRole('button', { name: 'Add to cart' })).toBeVisible();
    }
  }

  async assertCartIconVisible(): Promise<void> {
    await expect(this.cartLink).toBeVisible();
  }
}
