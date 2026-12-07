import { Page, Locator, expect } from '@playwright/test';
import { config } from '../../support/config';

type Fruit = { name: string; id: number };

// demo.playwright.dev/api-mocking renders a list from GET /api/v1/fruits.
// SauceDemo has no API calls, so this public demo app is used to show network mocking.
export class FruitsPage {
  private static readonly API = '*/**/api/v1/fruits';
  readonly heading: Locator;
  readonly items: Locator;
  realFruitCount = 0;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Render a List of Fruits' });
    this.items = page.getByRole('listitem');
  }

  // Waits for the fruits call, so later assertions run after the app has handled the response
  // (otherwise "page is blank" could pass before the app has even rendered).
  async open(): Promise<void> {
    await Promise.all([
      this.page.waitForResponse((response) => response.url().includes('/api/v1/fruits')),
      this.page.goto(`${config.mockDemoUrl}/`),
    ]);
  }

  // Full mock: the server is never called.
  async mockFruits(fruits: Fruit[]): Promise<void> {
    await this.page.route(FruitsPage.API, (route) => route.fulfill({ json: fruits }));
  }

  async mockServerError(status: number): Promise<void> {
    await this.page.route(FruitsPage.API, (route) => route.fulfill({ status, json: { error: 'mocked failure' } }));
  }

  // Partial mock: call the real API, then change its response before the page sees it.
  async appendToRealResponse(fruit: Fruit): Promise<void> {
    await this.page.route(FruitsPage.API, async (route) => {
      const response = await route.fetch();
      const fruits: Fruit[] = await response.json();
      this.realFruitCount = fruits.length;
      await route.fulfill({ response, json: [...fruits, fruit] });
    });
  }

  async assertShows(names: string[]): Promise<void> {
    await expect(this.items).toHaveText(names);
  }

  async assertContains(name: string): Promise<void> {
    await expect(this.items.filter({ hasText: name })).toBeVisible();
  }
}
