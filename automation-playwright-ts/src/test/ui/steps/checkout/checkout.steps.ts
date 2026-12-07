import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../../../../support/world';

When('I enter checkout information {string} {string} {string}', async function (this: CustomWorld, firstName: string, lastName: string, postalCode: string) {
  await this.checkoutPage.fillInformation(firstName, lastName, postalCode);
});

When('I finish the order', async function (this: CustomWorld) {
  await this.checkoutPage.finish();
});

Then('the order totals should add up', async function (this: CustomWorld) {
  await this.checkoutPage.assertTotalsAddUp();
});

Then('the order should be complete', async function (this: CustomWorld) {
  await this.checkoutPage.assertOrderComplete();
});

Then('I should see the checkout error {string}', async function (this: CustomWorld, expected: string) {
  await this.checkoutPage.assertErrorContains(expected);
});
