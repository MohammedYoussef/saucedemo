import { test, expect, Page } from '@playwright/test';

/**
 * UI Test Suite for SauceDemo E-Commerce Application
 *
 * This test suite automates a complete user workflow including:
 * - User login
 * - Product selection and cart management
 * - Checkout process with personal information
 */

// Test data constants
const TEST_DATA = {
  credentials: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  urls: {
    base: 'https://www.saucedemo.com/',
    inventory: 'https://www.saucedemo.com/inventory.html',
    cart: 'https://www.saucedemo.com/cart.html',
    checkoutStepOne: 'https://www.saucedemo.com/checkout-step-one.html',
    checkoutStepTwo: 'https://www.saucedemo.com/checkout-step-two.html',
  },
  product: {
    name: 'Sauce Labs Backpack',
  },
  checkoutInfo: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345',
  },
};

test.describe('SauceDemo E-Commerce User Journey', () => {
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    // Create a new page for each test to ensure test isolation
    page = await browser.newPage();
  });

  test.afterEach(async () => {
    // Clean up: close the page after each test
    await page.close();
  });

  test('Complete user workflow: Login -> Add to Cart -> Checkout', async () => {
    /**
     * STEP 1: Navigate to the Website
     */
    await test.step('Navigate to SauceDemo homepage', async () => {
      await page.goto(TEST_DATA.urls.base);

      // Verify the page loaded correctly
      await expect(page).toHaveTitle(/Swag Labs/);
    });

    /**
     * STEP 2: Perform Login
     */
    await test.step('Login with standard user credentials', async () => {
      // Locate and fill the username field using data-test attribute (robust locator)
      const usernameInput = page.locator('[data-test="username"]');
      await usernameInput.fill(TEST_DATA.credentials.username);

      // Locate and fill the password field
      const passwordInput = page.locator('[data-test="password"]');
      await passwordInput.fill(TEST_DATA.credentials.password);

      // Click the login button
      const loginButton = page.locator('[data-test="login-button"]');
      await loginButton.click();
    });

    /**
     * STEP 3: Verify Successful Login
     */
    await test.step('Verify login was successful', async () => {
      // Assert URL changed to inventory page
      await expect(page).toHaveURL(TEST_DATA.urls.inventory);

      // Assert products container is visible
      const productsContainer = page.locator('[data-test="inventory-container"]');
      await expect(productsContainer).toBeVisible();

      // Additional verification: check page title
      const pageTitle = page.locator('.title');
      await expect(pageTitle).toHaveText('Products');
    });

    /**
     * STEP 4: Add Item to Cart
     */
    await test.step('Add Sauce Labs Backpack to cart', async () => {
      // Locate the specific product by name
      const productItem = page.locator('[data-test="inventory-item"]')
        .filter({ hasText: TEST_DATA.product.name });

      // Verify the product is visible
      await expect(productItem).toBeVisible();

      // Click "Add to cart" button for this specific product
      const addToCartButton = productItem.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
      await addToCartButton.click();

      // Verify the button text changed to "Remove"
      const removeButton = productItem.locator('[data-test="remove-sauce-labs-backpack"]');
      await expect(removeButton).toBeVisible();
    });

    /**
     * STEP 5: Verify Cart Badge Updated
     */
    await test.step('Verify shopping cart badge shows 1 item', async () => {
      // Locate shopping cart badge
      const cartBadge = page.locator('[data-test="shopping-cart-badge"]');

      // Assert badge is visible and shows "1"
      await expect(cartBadge).toBeVisible();
      await expect(cartBadge).toHaveText('1');
    });

    /**
     * STEP 6: Navigate to Cart
     */
    await test.step('Navigate to shopping cart', async () => {
      // Click on shopping cart icon
      const cartIcon = page.locator('[data-test="shopping-cart-link"]');
      await cartIcon.click();

      // Verify we are on the cart page
      await expect(page).toHaveURL(TEST_DATA.urls.cart);
    });

    /**
     * STEP 7: Verify Item in Cart
     */
    await test.step('Verify Sauce Labs Backpack is in the cart', async () => {
      // Locate the cart item by name
      const cartItem = page.locator('[data-test="inventory-item"]')
        .filter({ hasText: TEST_DATA.product.name });

      // Assert the item is visible in the cart
      await expect(cartItem).toBeVisible();

      // Additional verification: check item name
      const itemName = cartItem.locator('[data-test="inventory-item-name"]');
      await expect(itemName).toHaveText(TEST_DATA.product.name);
    });

    /**
     * STEP 8: Proceed to Checkout
     */
    await test.step('Click Checkout button', async () => {
      // Click the checkout button
      const checkoutButton = page.locator('[data-test="checkout"]');
      await checkoutButton.click();

      // Verify we are on checkout step one page
      await expect(page).toHaveURL(TEST_DATA.urls.checkoutStepOne);
    });

    /**
     * STEP 9: Fill Checkout Information
     */
    await test.step('Fill checkout form with personal information', async () => {
      // Verify we are on the correct page
      const checkoutTitle = page.locator('.title');
      await expect(checkoutTitle).toHaveText('Checkout: Your Information');

      // Fill first name
      const firstNameInput = page.locator('[data-test="firstName"]');
      await firstNameInput.fill(TEST_DATA.checkoutInfo.firstName);

      // Fill last name
      const lastNameInput = page.locator('[data-test="lastName"]');
      await lastNameInput.fill(TEST_DATA.checkoutInfo.lastName);

      // Fill postal code
      const postalCodeInput = page.locator('[data-test="postalCode"]');
      await postalCodeInput.fill(TEST_DATA.checkoutInfo.postalCode);

      // Click Continue button
      const continueButton = page.locator('[data-test="continue"]');
      await continueButton.click();
    });

    /**
     * STEP 10: Final Verification - Checkout Overview
     */
    await test.step('Verify checkout overview page and total price', async () => {
      // Verify we are on checkout step two (overview) page
      await expect(page).toHaveURL(TEST_DATA.urls.checkoutStepTwo);

      // Verify page title
      const overviewTitle = page.locator('.title');
      await expect(overviewTitle).toHaveText('Checkout: Overview');

      // Verify the product is listed in the overview
      const cartItem = page.locator('[data-test="inventory-item"]')
        .filter({ hasText: TEST_DATA.product.name });
      await expect(cartItem).toBeVisible();

      // Verify subtotal is displayed
      const subtotal = page.locator('[data-test="subtotal-label"]');
      await expect(subtotal).toBeVisible();
      await expect(subtotal).toContainText('Item total:');

      // Verify tax is displayed
      const tax = page.locator('[data-test="tax-label"]');
      await expect(tax).toBeVisible();
      await expect(tax).toContainText('Tax:');

      // Verify total price is displayed
      const total = page.locator('[data-test="total-label"]');
      await expect(total).toBeVisible();
      await expect(total).toContainText('Total:');

      // Extract and verify the total has a monetary value (contains $)
      const totalText = await total.textContent();
      expect(totalText).toMatch(/\$\d+\.\d{2}/);

      // Additional verification: Verify Finish button is available
      const finishButton = page.locator('[data-test="finish"]');
      await expect(finishButton).toBeVisible();
      await expect(finishButton).toBeEnabled();
    });
  });

  /**
   * Additional Test: Verify Logout Functionality
   * This test ensures users can properly log out of the application
   */
  test('User can logout successfully', async () => {
    // Navigate and login
    await page.goto(TEST_DATA.urls.base);
    await page.locator('[data-test="username"]').fill(TEST_DATA.credentials.username);
    await page.locator('[data-test="password"]').fill(TEST_DATA.credentials.password);
    await page.locator('[data-test="login-button"]').click();

    // Verify login
    await expect(page).toHaveURL(TEST_DATA.urls.inventory);

    // Open menu
    const menuButton = page.locator('#react-burger-menu-btn');
    await menuButton.click();

    // Click logout
    const logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    await logoutLink.click();

    // Verify redirected to login page
    await expect(page).toHaveURL(TEST_DATA.urls.base);

    // Verify login form is visible
    const loginButton = page.locator('[data-test="login-button"]');
    await expect(loginButton).toBeVisible();
  });

  /**
   * Additional Test: Verify Cart Badge Updates When Removing Items
   */
  test('Cart badge updates correctly when item is removed', async () => {
    // Login
    await page.goto(TEST_DATA.urls.base);
    await page.locator('[data-test="username"]').fill(TEST_DATA.credentials.username);
    await page.locator('[data-test="password"]').fill(TEST_DATA.credentials.password);
    await page.locator('[data-test="login-button"]').click();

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
