import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import { Browser, remote } from 'webdriverio';
import LoginPage from '../../pages/authentication/login.page';
import dotenv from 'dotenv';
import InventoryPage from '../../pages/inventory/inventoryPage';
import CartPage from '../../pages/cart/cartPage';
dotenv.config();

export class MobileWorld extends World {
  driver!: Browser; // Appium session
  loginPage!: LoginPage;
  inventoryPage!: InventoryPage;
  cartPage!: CartPage;

  constructor(options: IWorldOptions) {
    super(options);
  }

  /**
   * Launch the mobile app with the given capabilities (Android defaults when omitted).
   */
  async launchApp(caps?: WebdriverIO.Capabilities) {
    const { androidCaps } = await import('../../configs/android.capabilities');
    const capabilities = caps ?? androidCaps;

    this.driver = await remote({
        port: 4723,
        logLevel: 'error',
        capabilities,
    });

    this.loginPage = new LoginPage(this.driver);
    this.inventoryPage = new InventoryPage(this.driver);
    this.cartPage = new CartPage(this.driver);
}


  /**
   * End the Appium session.
   */
  async closeApp() {
    if (this.driver) {
      try {
        await this.driver.deleteSession();
      } catch (err) {
        console.error('Failed to close the app session:', err);
      }
    }
  }
}

setWorldConstructor(MobileWorld);
