import { Page, Locator } from '@playwright/test';

/**
 * Cart Page Object Model
 * Represents the shopping cart page
 */
export class CartPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  /**
   * Get cart item by product name
   * @param productName - Name of the product
   * @returns Locator for cart item
   */
  getCartItemByName(productName: string): Locator {
    return this.cartItems.filter({ hasText: productName });
  }

  /**
   * Get number of items in cart
   * @returns Number of cart items
   */
  async getCartItemsCount(): Promise<number> {
    return await this.cartItems.count();
  }

  /**
   * Remove item from cart by name
   * @param productName - Name of product to remove
   */
  async removeItemFromCart(productName: string) {
    const item = this.getCartItemByName(productName);
    const removeButton = item.locator('button').filter({ hasText: 'Remove' });
    await removeButton.click();
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  /**
   * Continue shopping
   */
  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  /**
   * Check if cart is empty
   * @returns True if cart has no items
   */
  async isCartEmpty(): Promise<boolean> {
    const count = await this.getCartItemsCount();
    return count === 0;
  }

  /**
   * Get item quantity by name
   * @param productName - Name of the product
   * @returns Quantity as number
   */
  async getItemQuantity(productName: string): Promise<number> {
    const item = this.getCartItemByName(productName);
    const quantity = await item.locator('[data-test="item-quantity"]').textContent();
    return parseInt(quantity || '1');
  }
}
