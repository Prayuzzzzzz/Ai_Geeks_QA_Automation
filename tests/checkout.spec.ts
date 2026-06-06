import { test, expect } from '../fixtures';
import { TEST_DATA, loginAsStandardUser } from '../utils/helpers';

test.describe('Cart & Checkout Tests', () => {

  test.beforeEach(async ({ page, inventoryPage }) => {
    await loginAsStandardUser(page);
    await inventoryPage.addItemToCart(TEST_DATA.products.backpack);
    await inventoryPage.addItemToCart(TEST_DATA.products.bikeLight);
  });

  // TC-12: Cart shows correct items
  test('TC-12: should show correct items in cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goToCart();
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(2);
  });

  // TC-13: Remove item from cart page
  test('TC-13: should remove item from cart page', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goToCart();
    await cartPage.removeItem(TEST_DATA.products.backpack);
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(1);
  });

  // TC-14: Complete checkout flow
  test('TC-14: should complete full checkout flow', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillDetails(
      TEST_DATA.checkoutInfo.firstName,
      TEST_DATA.checkoutInfo.lastName,
      TEST_DATA.checkoutInfo.postalCode
    );
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();
    const msg = await checkoutPage.getConfirmationMessage();
    expect(msg).toContain('Thank you for your order');
  });

  // TC-15: Checkout with empty form (negative)
  test('TC-15 [Negative]: should show error on empty checkout form', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.clickContinue();
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('First Name is required');
  });

});
