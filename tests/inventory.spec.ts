import { test, expect } from '../fixtures';
import { TEST_DATA, loginAsStandardUser } from '../utils/helpers';

test.describe('Inventory / Product Tests', () => {

  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  // TC-06: Products are displayed
  test('TC-06: should display 6 products on inventory page', async ({ inventoryPage }) => {
    const count = await inventoryPage.getItemCount();
    expect(count).toBe(6);
  });

  // TC-07: Sort by price low to high
  test('TC-07: should sort products by price low to high', async ({ inventoryPage, page }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await page.locator('.inventory_item_price').allInnerTexts();
    const numericPrices = prices.map(p => parseFloat(p.replace('$', '')));
    const sorted = [...numericPrices].sort((a, b) => a - b);
    expect(numericPrices).toEqual(sorted);
  });

  // TC-08: Sort by name A-Z
  test('TC-08: should sort products by name A to Z', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('az');
    const names = await inventoryPage.getItemNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  // TC-09: Navigate to product detail
  test('TC-09: should navigate to product detail page', async ({ inventoryPage, page }) => {
    await inventoryPage.clickItemByName(TEST_DATA.products.backpack);
    await expect(page).toHaveURL(/inventory-item/);
    await expect(page.locator('.inventory_details_name')).toContainText(TEST_DATA.products.backpack);
  });

  // TC-10: Add item to cart from inventory
  test('TC-10: should add item to cart and update cart badge', async ({ inventoryPage }) => {
    await inventoryPage.addItemToCart(TEST_DATA.products.backpack);
    const count = await inventoryPage.getCartCount();
    expect(count).toBe('1');
  });

  // TC-11: Remove item from cart
  test('TC-11: should remove item from cart on inventory page', async ({ inventoryPage, page }) => {
    await inventoryPage.addItemToCart(TEST_DATA.products.backpack);
    await inventoryPage.removeItemFromCart(TEST_DATA.products.backpack);
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
  });

});
