import { Page, Locator } from '@playwright/test';

export class CartPage {
  private readonly checkoutButton: Locator;
  private readonly cartItems: Locator;

  constructor(private readonly page: Page) {
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.cartItems      = page.locator('.cart_item');
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async getItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async hasItem(itemName: string): Promise<boolean> {
    return this.page
      .locator('.inventory_item_name', { hasText: itemName })
      .isVisible();
  }
}
