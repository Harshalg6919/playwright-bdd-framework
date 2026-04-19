import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { testUsers } from '../config/test-data';

Given('I am on the login page', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.goto();
});

When('I log in as {string}', async function (this: CustomWorld, userKey: string) {
  const loginPage = new LoginPage(this.page);
  const user = testUsers[userKey];
  if (!user) throw new Error(`Unknown test user: ${userKey}`);
  await loginPage.login(user.username, user.password);
});

When(
  'I enter username {string} and password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    const loginPage = new LoginPage(this.page);
    await loginPage.login(username, password);
  }
);

When('I click the login button', async function () {
  // The click is already performed inside LoginPage.login().
  // This step exists to keep the Gherkin readable.
});

Then('I should see the products page', async function (this: CustomWorld) {
  await expect(this.page).toHaveURL(/inventory\.html/);
});

Then(
  'the page title should be {string}',
  async function (this: CustomWorld, expectedTitle: string) {
    const inventory = new InventoryPage(this.page);
    expect(await inventory.getTitle()).toBe(expectedTitle);
  }
);

Then(
  'I should see an error message containing {string}',
  async function (this: CustomWorld, expectedText: string) {
    const loginPage = new LoginPage(this.page);
    expect(await loginPage.isErrorVisible()).toBeTruthy();
    expect(await loginPage.getErrorMessage()).toContain(expectedText);
  }
);

Given('I am logged in as {string}', async function (this: CustomWorld, userKey: string) {
  const loginPage = new LoginPage(this.page);
  const user = testUsers[userKey];
  if (!user) throw new Error(`Unknown test user: ${userKey}`);
  await loginPage.goto();
  await loginPage.login(user.username, user.password);
});
