import { test, expect } from '../fixtures';
import { TEST_DATA } from '../utils/helpers';

test.describe('Login Tests', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  // TC-01: Valid login
  test('TC-01: should login successfully with valid credentials', async ({ loginPage, page }) => {
    await loginPage.login(TEST_DATA.validUser.username, TEST_DATA.validUser.password);
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  // TC-02: Invalid credentials (negative)
  test('TC-02 [Negative]: should show error for invalid credentials', async ({ loginPage }) => {
    await loginPage.login(TEST_DATA.invalidUser.username, TEST_DATA.invalidUser.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match');
  });

  // TC-03: Empty form submission (negative)
  test('TC-03 [Negative]: should show error when submitting empty form', async ({ loginPage }) => {
    await loginPage.login('', '');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username is required');
  });

  // TC-04: Locked out user (negative)
  test('TC-04 [Negative]: should show error for locked out user', async ({ loginPage }) => {
    await loginPage.login(TEST_DATA.lockedUser.username, TEST_DATA.lockedUser.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Sorry, this user has been locked out');
  });

  // TC-05: Logout
  test('TC-05: should logout successfully', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(TEST_DATA.validUser.username, TEST_DATA.validUser.password);
    await inventoryPage.logout();
    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();
  });

});
