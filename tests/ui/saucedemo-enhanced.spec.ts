import { test, expect } from '../../fixtures/pages.fixture';
import { USERS, PRODUCTS, CHECKOUT_INFO, URLS, ERROR_MESSAGES, SORT_OPTIONS } from '../../fixtures/testData';

/**
 * Enhanced UI Test Suite using Page Object Model
 * Comprehensive test coverage for all SauceDemo features
 */

test.describe('Authentication Tests', () => {
  test('should login successfully with standard user', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    // Verify successful login
    await expect(inventoryPage.productsContainer).toBeVisible();
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  test('should show error for locked out user', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.locked.username, USERS.locked.password);

    // Verify error message
    await expect(loginPage.errorMessage).toBeVisible();
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('locked out');
  });

  test('should show error for invalid credentials', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.invalid.username, USERS.invalid.password);

    // Verify error message
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('do not match');
  });

  test('should show error when username is missing', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('', USERS.standard.password);

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Username is required');
  });

  test('should show error when password is missing', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, '');

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Password is required');
  });

  test('should logout successfully', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    await inventoryPage.logout();

    // Verify back on login page
    await expect(page).toHaveURL(URLS.base);
    await expect(loginPage.loginButton).toBeVisible();
  });
});

test.describe('Product Catalog Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
  });

  test('should display all 6 products', async ({ inventoryPage }) => {
    const productNames = await inventoryPage.getAllProductNames();
    expect(productNames.length).toBe(6);
  });

  test('should sort products by name A-Z', async ({ inventoryPage }) => {
    await inventoryPage.sortProducts(SORT_OPTIONS.nameAsc);

    const productNames = await inventoryPage.getAllProductNames();
    const sortedNames = [...productNames].sort((a, b) => a.localeCompare(b));

    expect(productNames).toEqual(sortedNames);
  });

  test('should sort products by name Z-A', async ({ inventoryPage }) => {
    await inventoryPage.sortProducts(SORT_OPTIONS.nameDesc);

    const productNames = await inventoryPage.getAllProductNames();
    const sortedNames = [...productNames].sort((a, b) => b.localeCompare(a));

    expect(productNames).toEqual(sortedNames);
  });

  test('should display product price', async ({ inventoryPage }) => {
    const price = await inventoryPage.getProductPrice(PRODUCTS.backpack.name);
    expect(price).toContain('$');
    expect(price).toContain(PRODUCTS.backpack.price.toString());
  });
});

test.describe('Shopping Cart Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
  });

  test('should add single item to cart', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCartById(PRODUCTS.backpack.id);

    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(1);
  });

  test('should add multiple items to cart', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCartById(PRODUCTS.backpack.id);
    await inventoryPage.addProductToCartById(PRODUCTS.bikeLight.id);
    await inventoryPage.addProductToCartById(PRODUCTS.tshirt.id);

    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(3);
  });

  test('should remove item from cart', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCartById(PRODUCTS.backpack.id);
    await inventoryPage.removeProductFromCart(PRODUCTS.backpack.name);

    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(0);
  });

  test('should display correct items in cart page', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCartById(PRODUCTS.backpack.id);
    await inventoryPage.addProductToCartById(PRODUCTS.bikeLight.id);
    await inventoryPage.goToCart();

    const cartItemCount = await cartPage.getCartItemsCount();
    expect(cartItemCount).toBe(2);

    // Verify specific items
    await expect(cartPage.getCartItemByName(PRODUCTS.backpack.name)).toBeVisible();
    await expect(cartPage.getCartItemByName(PRODUCTS.bikeLight.name)).toBeVisible();
  });

  test('should remove item from cart page', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCartById(PRODUCTS.backpack.id);
    await inventoryPage.addProductToCartById(PRODUCTS.bikeLight.id);
    await inventoryPage.goToCart();

    await cartPage.removeItemFromCart(PRODUCTS.backpack.name);

    const cartItemCount = await cartPage.getCartItemsCount();
    expect(cartItemCount).toBe(1);
  });

  test('should continue shopping from cart', async ({ inventoryPage, cartPage, page }) => {
    await inventoryPage.addProductToCartById(PRODUCTS.backpack.id);
    await inventoryPage.goToCart();
    await cartPage.continueShopping();

    await expect(page).toHaveURL(URLS.inventory);
  });
});

test.describe('Checkout Flow Tests', () => {
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.addProductToCartById(PRODUCTS.backpack.id);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
  });

  test('should complete checkout successfully', async ({ checkoutPage, page }) => {
    await checkoutPage.fillCheckoutInformation(
      CHECKOUT_INFO.valid.firstName,
      CHECKOUT_INFO.valid.lastName,
      CHECKOUT_INFO.valid.postalCode
    );
    await checkoutPage.continue();

    // Verify on overview page
    await expect(page).toHaveURL(URLS.checkoutStepTwo);
    await expect(checkoutPage.pageTitle).toHaveText('Checkout: Overview');

    // Verify price calculation
    const isValid = await checkoutPage.verifyPriceCalculation();
    expect(isValid).toBe(true);

    // Complete order
    await checkoutPage.finishOrder();

    // Verify order completion
    await expect(page).toHaveURL(URLS.checkoutComplete);
    const completionMessage = await checkoutPage.getCompletionMessage();
    expect(completionMessage).toContain('Thank you');
  });

  test('should show error when first name is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillCheckoutInformation('', 'Doe', '12345');
    await checkoutPage.continue();

    const errorMessage = await checkoutPage.getErrorMessage();
    expect(errorMessage).toContain('First Name is required');
  });

  test('should show error when last name is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillCheckoutInformation('John', '', '12345');
    await checkoutPage.continue();

    const errorMessage = await checkoutPage.getErrorMessage();
    expect(errorMessage).toContain('Last Name is required');
  });

  test('should show error when postal code is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillCheckoutInformation('John', 'Doe', '');
    await checkoutPage.continue();

    const errorMessage = await checkoutPage.getErrorMessage();
    expect(errorMessage).toContain('Postal Code is required');
  });

  test('should cancel checkout and return to cart', async ({ checkoutPage, page }) => {
    await checkoutPage.cancel();

    await expect(page).toHaveURL(URLS.cart);
  });
});

test.describe('End-to-End Complete Purchase Flow', () => {
  test('should complete full purchase with multiple items', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    page
  }) => {
    // Login
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    // Add multiple products
    await inventoryPage.addProductToCartById(PRODUCTS.backpack.id);
    await inventoryPage.addProductToCartById(PRODUCTS.bikeLight.id);
    await inventoryPage.addProductToCartById(PRODUCTS.tshirt.id);

    // Verify cart badge
    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(3);

    // Go to cart
    await inventoryPage.goToCart();

    // Verify items in cart
    const cartItemsCount = await cartPage.getCartItemsCount();
    expect(cartItemsCount).toBe(3);

    // Proceed to checkout
    await cartPage.proceedToCheckout();

    // Fill checkout information
    await checkoutPage.fillCheckoutInformation(
      CHECKOUT_INFO.valid.firstName,
      CHECKOUT_INFO.valid.lastName,
      CHECKOUT_INFO.valid.postalCode
    );
    await checkoutPage.continue();

    // Verify overview page
    await expect(page).toHaveURL(URLS.checkoutStepTwo);

    // Verify price calculations
    const isPriceValid = await checkoutPage.verifyPriceCalculation();
    expect(isPriceValid).toBe(true);

    // Complete order
    await checkoutPage.finishOrder();

    // Verify success
    await expect(page).toHaveURL(URLS.checkoutComplete);
    const completionMessage = await checkoutPage.getCompletionMessage();
    expect(completionMessage).toContain('Thank you for your order');

    // Return to products
    await checkoutPage.backToProducts();
    await expect(page).toHaveURL(URLS.inventory);
  });
});
