import { Page, Locator } from '@playwright/test';

/**
 * Checkout Page Object Model
 * Represents checkout information and overview pages
 */
export class CheckoutPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly finishButton: Locator;
  readonly errorMessage: Locator;

  // Overview page elements
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly paymentInfo: Locator;
  readonly shippingInfo: Locator;

  // Complete page elements
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.errorMessage = page.locator('[data-test="error"]');

    // Overview elements
    this.subtotal = page.locator('[data-test="subtotal-label"]');
    this.tax = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.paymentInfo = page.locator('[data-test="payment-info-value"]');
    this.shippingInfo = page.locator('[data-test="shipping-info-value"]');

    // Complete page elements
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeText = page.locator('[data-test="complete-text"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  /**
   * Fill checkout information form
   * @param firstName - Customer's first name
   * @param lastName - Customer's last name
   * @param postalCode - Customer's postal/zip code
   */
  async fillCheckoutInformation(
    firstName: string,
    lastName: string,
    postalCode: string
  ) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  /**
   * Continue to next step
   */
  async continue() {
    await this.continueButton.click();
  }

  /**
   * Cancel checkout and return to cart
   */
  async cancel() {
    await this.cancelButton.click();
  }

  /**
   * Complete the order
   */
  async finishOrder() {
    await this.finishButton.click();
  }

  /**
   * Get subtotal amount
   * @returns Subtotal as string
   */
  async getSubtotal(): Promise<string | null> {
    return await this.subtotal.textContent();
  }

  /**
   * Get tax amount
   * @returns Tax as string
   */
  async getTax(): Promise<string | null> {
    return await this.tax.textContent();
  }

  /**
   * Get total amount
   * @returns Total as string
   */
  async getTotal(): Promise<string | null> {
    return await this.total.textContent();
  }

  /**
   * Extract numeric value from price string
   * @param priceText - Price text like "Item total: $29.99"
   * @returns Numeric value
   */
  extractPrice(priceText: string): number {
    const match = priceText.match(/\$(\d+\.\d{2})/);
    return match ? parseFloat(match[1]) : 0;
  }

  /**
   * Verify price calculations
   * @returns True if subtotal + tax = total
   */
  async verifyPriceCalculation(): Promise<boolean> {
    const subtotalText = await this.getSubtotal();
    const taxText = await this.getTax();
    const totalText = await this.getTotal();

    if (!subtotalText || !taxText || !totalText) return false;

    const subtotalValue = this.extractPrice(subtotalText);
    const taxValue = this.extractPrice(taxText);
    const totalValue = this.extractPrice(totalText);

    const calculatedTotal = subtotalValue + taxValue;

    // Allow for small floating-point rounding differences
    return Math.abs(calculatedTotal - totalValue) < 0.01;
  }

  /**
   * Get order completion message
   * @returns Completion message text
   */
  async getCompletionMessage(): Promise<string | null> {
    return await this.completeHeader.textContent();
  }

  /**
   * Go back to products page after order completion
   */
  async backToProducts() {
    await this.backHomeButton.click();
  }

  /**
   * Get error message
   * @returns Error message text
   */
  async getErrorMessage(): Promise<string | null> {
    if (await this.errorMessage.isVisible()) {
      return await this.errorMessage.textContent();
    }
    return null;
  }
}
