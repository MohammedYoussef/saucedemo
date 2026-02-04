import { test as setup, expect } from '@playwright/test';
import { USERS, URLS } from '../fixtures/testData';

const authFile = 'playwright/.auth/user.json';

/**
 * Authentication Setup
 * This runs ONCE before all tests and saves the authenticated state.
 * Other tests reuse this state via storageState in playwright.config.ts
 */
setup('authenticate as standard user', async ({ page }) => {
  // Navigate to login page
  await page.goto(URLS.base);
  await expect(page).toHaveTitle(/Swag Labs/);

  // Perform login with standard user credentials
  await page.locator('[data-test="username"]').fill(USERS.standard.username);
  await page.locator('[data-test="password"]').fill(USERS.standard.password);
  await page.locator('[data-test="login-button"]').click();

  // Verify successful login
  await expect(page).toHaveURL(URLS.inventory);
  await expect(page.locator('[data-test="inventory-container"]')).toBeVisible();
  await expect(page.locator('.title')).toHaveText('Products');

  // Save authentication state (cookies, localStorage) for reuse by other tests
  await page.context().storageState({ path: authFile });
});
