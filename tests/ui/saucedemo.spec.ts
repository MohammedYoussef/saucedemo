import { test, expect } from '@playwright/test';
import { URLS, PRODUCTS, CHECKOUT_INFO } from '../../fixtures/testData';

/**
 * UI Test Suite for SauceDemo E-Commerce Application
 *
 * NOTE: Authentication is handled by auth.setup.ts
 * All tests in this file start already logged in via storageState
 */

test.describe('SauceDemo E-Commerce User Journey', () => {
  test('Complete user workflow: Add to Cart -> Checkout', async ({ page }) => {
    /**
     * STEP 1: Navigate to Inventory (already logged in via storageState)
     */
    await test.step('Navigate to inventory page', async () => {
      await page.goto(URLS.inventory);

      // Verify we are logged in and on the inventory page
      const productsContainer = page.locator('[data-test="inventory-container"]');
      await expect(productsContainer).toBeVisible();

      const pageTitle = page.locator('.title');
      await expect(pageTitle).toHaveText('Products');
    });

    /**
     * STEP 2: Add Item to Cart
     */
    await test.step('Add Sauce Labs Backpack to cart', async () => {
      const productItem = page.locator('[data-test="inventory-item"]')
        .filter({ hasText: PRODUCTS.backpack.name });

      await expect(productItem).toBeVisible();

      const addToCartButton = productItem.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
      await addToCartButton.click();

      const removeButton = productItem.locator('[data-test="remove-sauce-labs-backpack"]');
      await expect(removeButton).toBeVisible();
    });

    /**
     * STEP 3: Verify Cart Badge Updated
     */
    await test.step('Verify shopping cart badge shows 1 item', async () => {
      const cartBadge = page.locator('[data-test="shopping-cart-badge"]');

      await expect(cartBadge).toBeVisible();
      await expect(cartBadge).toHaveText('1');
    });

    /**
     * STEP 4: Navigate to Cart
     */
    await test.step('Navigate to shopping cart', async () => {
      const cartIcon = page.locator('[data-test="shopping-cart-link"]');
      await cartIcon.click();

      await expect(page).toHaveURL(URLS.cart);
    });

    /**
     * STEP 5: Verify Item in Cart
     */
    await test.step('Verify Sauce Labs Backpack is in the cart', async () => {
      const cartItem = page.locator('[data-test="inventory-item"]')
        .filter({ hasText: PRODUCTS.backpack.name });

      await expect(cartItem).toBeVisible();

      const itemName = cartItem.locator('[data-test="inventory-item-name"]');
      await expect(itemName).toHaveText(PRODUCTS.backpack.name);
    });

    /**
     * STEP 6: Proceed to Checkout
     */
    await test.step('Click Checkout button', async () => {
      const checkoutButton = page.locator('[data-test="checkout"]');
      await checkoutButton.click();

      await expect(page).toHaveURL(URLS.checkoutStepOne);
    });

    /**
     * STEP 7: Fill Checkout Information
     */
    await test.step('Fill checkout form with personal information', async () => {
      const checkoutTitle = page.locator('.title');
      await expect(checkoutTitle).toHaveText('Checkout: Your Information');

      const firstNameInput = page.locator('[data-test="firstName"]');
      await firstNameInput.fill(CHECKOUT_INFO.valid.firstName);

      const lastNameInput = page.locator('[data-test="lastName"]');
      await lastNameInput.fill(CHECKOUT_INFO.valid.lastName);

      const postalCodeInput = page.locator('[data-test="postalCode"]');
      await postalCodeInput.fill(CHECKOUT_INFO.valid.postalCode);

      const continueButton = page.locator('[data-test="continue"]');
      await continueButton.click();
    });

    /**
     * STEP 8: Final Verification - Checkout Overview
     */
    await test.step('Verify checkout overview page and total price', async () => {
      await expect(page).toHaveURL(URLS.checkoutStepTwo);

      const overviewTitle = page.locator('.title');
      await expect(overviewTitle).toHaveText('Checkout: Overview');

      const cartItem = page.locator('[data-test="inventory-item"]')
        .filter({ hasText: PRODUCTS.backpack.name });
      await expect(cartItem).toBeVisible();

      const subtotal = page.locator('[data-test="subtotal-label"]');
      await expect(subtotal).toBeVisible();
      await expect(subtotal).toContainText('Item total:');

      const tax = page.locator('[data-test="tax-label"]');
      await expect(tax).toBeVisible();
      await expect(tax).toContainText('Tax:');

      const total = page.locator('[data-test="total-label"]');
      await expect(total).toBeVisible();
      await expect(total).toContainText('Total:');

      const totalText = await total.textContent();
      expect(totalText).toMatch(/\$\d+\.\d{2}/);

      const finishButton = page.locator('[data-test="finish"]');
      await expect(finishButton).toBeVisible();
      await expect(finishButton).toBeEnabled();
    });
  });

  /**
   * Test: Verify Logout Functionality
   */
  test('User can logout successfully', async ({ page }) => {
    // Navigate to inventory (already logged in via storageState)
    await page.goto(URLS.inventory);
    await expect(page).toHaveURL(URLS.inventory);

    // Open menu
    const menuButton = page.locator('#react-burger-menu-btn');
    await menuButton.click();

    // Click logout
    const logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    await logoutLink.click();

    // Verify redirected to login page
    await expect(page).toHaveURL(URLS.base);

    // Verify login form is visible
    const loginButton = page.locator('[data-test="login-button"]');
    await expect(loginButton).toBeVisible();
  });

  /**
   * Test: Verify Cart Badge Updates When Removing Items
   */
  test('Cart badge updates correctly when item is removed', async ({ page }) => {
    // Navigate to inventory (already logged in via storageState)
    await page.goto(URLS.inventory);

    // Add item to cart
    const addToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    await addToCartButton.click();

    // Verify badge shows 1
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText('1');

    // Remove item from cart
    const removeButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
    await removeButton.click();

    // Verify badge is no longer visible (count is 0)
    await expect(cartBadge).not.toBeVisible();
  });
});
