import { When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage, ShippingInfo } from '../pages/CheckoutPage';

When('I navigate to the cart', async function (this: CustomWorld) {
  const inventory = new InventoryPage(this.page);
  await inventory.navigateToCart();
});

When('I proceed to checkout', async function (this: CustomWorld) {
  const cart = new CartPage(this.page);
  await cart.proceedToCheckout();
});

When(
  'I enter shipping information:',
  async function (this: CustomWorld, dataTable: DataTable) {
    const data = dataTable.rowsHash();
    const info: ShippingInfo = {
      firstName: data.firstName,
      lastName:  data.lastName,
      zipCode:   data.zipCode,
    };
    const checkout = new CheckoutPage(this.page);
    await checkout.fillShippingInfo(info);
    await checkout.continueCheckout();
  }
);

When('I submit shipping information with an empty first name', async function (this: CustomWorld) {
  const checkout = new CheckoutPage(this.page);
  await checkout.fillShippingInfo({ firstName: '', lastName: 'Doe', zipCode: '94103' });
  await checkout.continueCheckout();
});

When('I confirm the order', async function (this: CustomWorld) {
  const checkout = new CheckoutPage(this.page);
  await checkout.finishCheckout();
});

Then('I should see the order confirmation {string}', async function (this: CustomWorld, expectedText: string) {
  const checkout = new CheckoutPage(this.page);
  const message = await checkout.getConfirmationMessage();
  expect(message).toBe(expectedText);
});

Then('I should see a checkout error {string}', async function (this: CustomWorld, expectedText: string) {
  const checkout = new CheckoutPage(this.page);
  const error = await checkout.getErrorMessage();
  expect(error).toContain(expectedText);
});
