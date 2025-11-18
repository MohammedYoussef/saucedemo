import { Page, Locator } from '@playwright/test';

/**
 * Inventory Page Object Model
 * Represents the products/inventory page
 */
export class InventoryPage {
  readonly page: Page;
  readonly productsContainer: Locator;
  readonly pageTitle: Locator;
  readonly cartBadge: Locator;
  readonly cartIcon: Locator;
  readonly menuButton: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsContainer = page.locator('[data-test="inventory-container"]');
    this.pageTitle = page.locator('.title');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  /**
   * Get product locator by name
   * @param productName - Name of the product
   * @returns Locator for the product item
   */
  getProductByName(productName: string): Locator {
    return this.page.locator('[data-test="inventory-item"]')
      .filter({ hasText: productName });
  }

  /**
   * Add product to cart by name
   * @param productName - Name of product to add
   */
  async addProductToCart(productName: string) {
    const product = this.getProductByName(productName);
    const addButton = product.locator('button').filter({ hasText: 'Add to cart' });
    await addButton.click();
  }

  /**
   * Add product to cart by data-test id
   * @param productId - Product identifier (e.g., 'sauce-labs-backpack')
   */
  async addProductToCartById(productId: string) {
    await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
  }

  /**
   * Remove product from cart by name
   * @param productName - Name of product to remove
   */
  async removeProductFromCart(productName: string) {
    const product = this.getProductByName(productName);
    const removeButton = product.locator('button').filter({ hasText: 'Remove' });
    await removeButton.click();
  }

  /**
   * Get cart item count
   * @returns Number of items in cart
   */
  async getCartItemCount(): Promise<number> {
    if (await this.cartBadge.isVisible()) {
      const count = await this.cartBadge.textContent();
      return parseInt(count || '0');
    }
    return 0;
  }

  /**
   * Navigate to shopping cart
   */
  async goToCart() {
    await this.cartIcon.click();
  }

  /**
   * Get product price by name
   * @param productName - Name of the product
   * @returns Price as string
   */
  async getProductPrice(productName: string): Promise<string | null> {
    const product = this.getProductByName(productName);
    const priceElement = product.locator('[data-test="inventory-item-price"]');
    return await priceElement.textContent();
  }

  /**
   * Get all product names
   * @returns Array of all product names
   */
  async getAllProductNames(): Promise<string[]> {
    const productNames = await this.page
      .locator('[data-test="inventory-item-name"]')
      .allTextContents();
    return productNames;
  }

  /**
   * Sort products
   * @param sortOption - Sort option (az, za, lohi, hilo)
   */
  async sortProducts(sortOption: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(sortOption);
  }

  /**
   * Open hamburger menu
   */
  async openMenu() {
    await this.menuButton.click();
  }

  /**
   * Logout from application
   */
  async logout() {
    await this.openMenu();
    await this.page.locator('[data-test="logout-sidebar-link"]').click();
  }
}
