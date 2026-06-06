import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export async function loginAs(page: Page, username: string, password: string) {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(username, password);
}

export async function loginAsStandardUser(page: Page) {
  await loginAs(
    page,
    process.env.VALID_USERNAME || 'standard_user',
    process.env.VALID_PASSWORD || 'secret_sauce'
  );
}

export const TEST_DATA = {
  validUser: {
    username: process.env.VALID_USERNAME || 'standard_user',
    password: process.env.VALID_PASSWORD || 'secret_sauce',
  },
  lockedUser: {
    username: process.env.LOCKED_USERNAME || 'locked_out_user',
    password: process.env.VALID_PASSWORD || 'secret_sauce',
  },
  invalidUser: {
    username: 'invalid_user',
    password: 'wrong_password',
  },
  checkoutInfo: {
    firstName: 'Prayuj',
    lastName: 'Gamal',
    postalCode: '44600',
  },
  products: {
    backpack: 'Sauce Labs Backpack',
    bikeLight: 'Sauce Labs Bike Light',
    boltTShirt: 'Sauce Labs Bolt T-Shirt',
  },
};
