import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  private readonly pageTitle: Locator;
  private readonly cartBadge: Locator;
  private readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.pageTitle = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink  = page.locator('.shopping_cart_link');
  }

  async getTitle(): Promise<string> {
    await this.pageTitle.waitFor({ state: 'visible', timeout: 5000 });
    return (await this.pageTitle.textContent()) ?? '';
  }

  async addItemToCart(itemName: string): Promise<void> {
    const slug = this.slugify(itemName);
    await this.page.locator(`[data-test="add-to-cart-${slug}"]`).click();
  }

  async removeItemFromCart(itemName: string): Promise<void> {
    const slug = this.slugify(itemName);
    await this.page.locator(`[data-test="remove-${slug}"]`).click();
  }

  async getCartBadgeCount(): Promise<string | null> {
    if (await this.cartBadge.isVisible()) {
      return this.cartBadge.textContent();
    }
    return null;
  }

  async navigateToCart(): Promise<void> {
    await this.cartLink.click();
  }

  private slugify(name: string): string {
    return name.toLowerCase().replace(/\s+/g, '-');
  }
}
