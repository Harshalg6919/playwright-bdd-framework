import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { InventoryPage } from '../pages/InventoryPage';

When('I add {string} to the cart', async function (this: CustomWorld, itemName: string) {
  const inventory = new InventoryPage(this.page);
  await inventory.addItemToCart(itemName);
});

Given('I have added {string} to the cart', async function (this: CustomWorld, itemName: string) {
  const inventory = new InventoryPage(this.page);
  await inventory.addItemToCart(itemName);
});

When(
  'I add the following items to the cart:',
  async function (this: CustomWorld, dataTable: DataTable) {
    const inventory = new InventoryPage(this.page);
    const items = dataTable.raw().map((row) => row[0]);
    for (const item of items) {
      await inventory.addItemToCart(item);
    }
  }
);

When('I remove {string} from the cart', async function (this: CustomWorld, itemName: string) {
  const inventory = new InventoryPage(this.page);
  await inventory.removeItemFromCart(itemName);
});

Then('the cart badge should show {string}', async function (this: CustomWorld, expectedCount: string) {
  const inventory = new InventoryPage(this.page);
  const count = await inventory.getCartBadgeCount();
  expect(count).toBe(expectedCount);
});

Then('the cart badge should not be visible', async function (this: CustomWorld) {
  const inventory = new InventoryPage(this.page);
  const count = await inventory.getCartBadgeCount();
  expect(count).toBeNull();
});

Then('{string} should be visible in the cart', async function (this: CustomWorld, itemName: string) {
  const inventory = new InventoryPage(this.page);
  await inventory.navigateToCart();
  await expect(
    this.page.locator('.inventory_item_name', { hasText: itemName })
  ).toBeVisible();
});
