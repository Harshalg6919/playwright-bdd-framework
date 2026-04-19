import { Page, Locator } from '@playwright/test';

export interface ShippingInfo {
  firstName: string;
  lastName: string;
  zipCode: string;
}

export class CheckoutPage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly zipCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly finishButton: Locator;
  private readonly errorMessage: Locator;
  private readonly confirmationMessage: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput      = page.locator('[data-test="firstName"]');
    this.lastNameInput       = page.locator('[data-test="lastName"]');
    this.zipCodeInput        = page.locator('[data-test="postalCode"]');
    this.continueButton      = page.locator('[data-test="continue"]');
    this.finishButton        = page.locator('[data-test="finish"]');
    this.errorMessage        = page.locator('[data-test="error"]');
    this.confirmationMessage = page.locator('.complete-header');
  }

  async fillShippingInfo(info: ShippingInfo): Promise<void> {
    if (info.firstName) await this.firstNameInput.fill(info.firstName);
    if (info.lastName)  await this.lastNameInput.fill(info.lastName);
    if (info.zipCode)   await this.zipCodeInput.fill(info.zipCode);
  }

  async continueCheckout(): Promise<void> {
    await this.continueButton.click();
  }

  async finishCheckout(): Promise<void> {
    await this.finishButton.click();
  }

  async getConfirmationMessage(): Promise<string> {
    await this.confirmationMessage.waitFor({ state: 'visible', timeout: 5000 });
    return (await this.confirmationMessage.textContent()) ?? '';
  }

  async getErrorMessage(): Promise<string> {
    await this.errorMessage.waitFor({ state: 'visible', timeout: 3000 });
    return (await this.errorMessage.textContent()) ?? '';
  }
}
