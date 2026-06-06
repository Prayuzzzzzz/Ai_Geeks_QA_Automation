import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryItems: Locator;
  readonly sortDropdown: Locator;
  readonly cartIcon: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItems = page.locator('.inventory_item');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async getItemCount(): Promise<number> {
    return await this.inventoryItems.count();
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  async addItemToCart(itemName: string) {
    const item = this.page.locator('.inventory_item').filter({ hasText: itemName });
    await item.locator('button').click();
  }

  async removeItemFromCart(itemName: string) {
    const item = this.page.locator('.inventory_item').filter({ hasText: itemName });
    await item.locator('button').click();
  }

  async getCartCount(): Promise<string> {
    const badge = this.page.locator('.shopping_cart_badge');
    return await badge.innerText();
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async getItemNames(): Promise<string[]> {
    return await this.page.locator('.inventory_item_name').allInnerTexts();
  }

  async clickItemByName(name: string) {
    await this.page.locator('.inventory_item_name').filter({ hasText: name }).click();
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}
