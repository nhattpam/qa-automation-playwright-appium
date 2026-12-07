import { Page, Locator, expect } from '@playwright/test';

const money = (text: string): number => Number(text.replace(/[^0-9.]/g, ''));

export class CheckoutPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly errorMessage: Locator;
  readonly itemPrices: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly completeHeader: Locator;

  constructor(private readonly page: Page) {
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.errorMessage = page.getByTestId('error');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.completeHeader = page.getByTestId('complete-header');
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async assertErrorContains(expected: string): Promise<void> {
    await expect(this.errorMessage).toContainText(expected);
  }

  // Business check: item total = sum of item prices, and total = item total + tax.
  async assertTotalsAddUp(): Promise<void> {
    await expect(this.total).toBeVisible();
    const prices = (await this.itemPrices.allTextContents()).map(money);
    const itemTotal = prices.reduce((sum, price) => sum + price, 0);
    expect(money(await this.subtotal.innerText())).toBeCloseTo(itemTotal, 2);
    const tax = money(await this.tax.innerText());
    expect(money(await this.total.innerText())).toBeCloseTo(itemTotal + tax, 2);
  }

  async assertOrderComplete(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }
}
