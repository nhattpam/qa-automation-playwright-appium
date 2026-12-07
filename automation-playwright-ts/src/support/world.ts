import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { APIRequestContext, APIResponse, BrowserContext, Page } from '@playwright/test';
import { LoginPage } from '../pages/authentication/LoginPage';
import { InventoryPage } from '../pages/inventory/InventoryPage';
import { CartPage } from '../pages/cart/CartPage';
import { CheckoutPage } from '../pages/checkout/CheckoutPage';
import { FruitsPage } from '../pages/mocking/FruitsPage';

// One World per scenario. Browser scenarios get a fresh context + page from the hooks;
// API scenarios get a fresh request context. Nothing is shared between scenarios.
export class CustomWorld extends World {
  context?: BrowserContext;
  private _page?: Page;
  private _api?: APIRequestContext;

  // API scenario state
  response?: APIResponse;
  accessToken?: string;

  // Page objects are created once the page exists
  loginPage!: LoginPage;
  inventoryPage!: InventoryPage;
  cartPage!: CartPage;
  checkoutPage!: CheckoutPage;
  fruitsPage!: FruitsPage;

  constructor(options: IWorldOptions) {
    super(options);
  }

  get page(): Page {
    if (!this._page) throw new Error('No browser page: this step needs a UI scenario (not tagged @api)');
    return this._page;
  }

  set page(page: Page) {
    this._page = page;
    this.loginPage = new LoginPage(page);
    this.inventoryPage = new InventoryPage(page);
    this.cartPage = new CartPage(page);
    this.checkoutPage = new CheckoutPage(page);
    this.fruitsPage = new FruitsPage(page);
  }

  get hasPage(): boolean {
    return this._page !== undefined;
  }

  get api(): APIRequestContext {
    if (!this._api) throw new Error('No API context: this step needs a scenario tagged @api');
    return this._api;
  }

  set api(api: APIRequestContext) {
    this._api = api;
  }

  get hasApi(): boolean {
    return this._api !== undefined;
  }
}

setWorldConstructor(CustomWorld);
