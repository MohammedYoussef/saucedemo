/**
 * Helper Utility Functions
 * Reusable functions for common test operations
 */

/**
 * Generate random string
 * @param length - Length of random string
 * @returns Random alphanumeric string
 */
export function generateRandomString(length: number = 10): string {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

/**
 * Generate random email
 * @param domain - Email domain (default: example.com)
 * @returns Random email address
 */
export function generateRandomEmail(domain: string = 'example.com'): string {
  const username = generateRandomString(8).toLowerCase();
  return `${username}@${domain}`;
}

/**
 * Generate random number within range
 * @param min - Minimum value
 * @param max - Maximum value
 * @returns Random number between min and max
 */
export function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Format currency
 * @param amount - Numeric amount
 * @returns Formatted currency string
 */
export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

/**
 * Extract numeric value from currency string
 * @param currencyString - String like "$29.99" or "Item total: $29.99"
 * @returns Numeric value
 */
export function extractNumericValue(currencyString: string): number {
  const match = currencyString.match(/\$?(\d+\.?\d*)/);
  return match ? parseFloat(match[1]) : 0;
}

/**
 * Wait for a specific condition with timeout
 * @param condition - Function that returns boolean
 * @param timeout - Maximum wait time in ms
 * @param interval - Check interval in ms
 * @returns Promise that resolves when condition is true
 */
export async function waitForCondition(
  condition: () => boolean | Promise<boolean>,
  timeout: number = 5000,
  interval: number = 100
): Promise<void> {
  const startTime = Date.now();

  while (Date.now() - startTime < timeout) {
    if (await condition()) {
      return;
    }
    await sleep(interval);
  }

  throw new Error(`Condition not met within ${timeout}ms`);
}

/**
 * Sleep/delay execution
 * @param ms - Milliseconds to sleep
 * @returns Promise that resolves after delay
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry function with exponential backoff
 * @param fn - Function to retry
 * @param maxRetries - Maximum number of retries
 * @param baseDelay - Base delay in ms
 * @returns Result of function execution
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> {
  let lastError: Error;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (attempt < maxRetries - 1) {
        const delay = baseDelay * Math.pow(2, attempt);
        await sleep(delay);
      }
    }
  }

  throw lastError!;
}

/**
 * Get current timestamp in ISO format
 * @returns ISO formatted timestamp
 */
export function getCurrentTimestamp(): string {
  return new Date().toISOString();
}

/**
 * Get formatted date
 * @param date - Date object (default: current date)
 * @returns Formatted date string (YYYY-MM-DD)
 */
export function getFormattedDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Calculate percentage
 * @param value - Current value
 * @param total - Total value
 * @param decimals - Number of decimal places
 * @returns Percentage value
 */
export function calculatePercentage(
  value: number,
  total: number,
  decimals: number = 2
): number {
  if (total === 0) return 0;
  return parseFloat(((value / total) * 100).toFixed(decimals));
}

/**
 * Deep clone an object
 * @param obj - Object to clone
 * @returns Cloned object
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Check if arrays are equal
 * @param arr1 - First array
 * @param arr2 - Second array
 * @returns True if arrays are equal
 */
export function areArraysEqual(arr1: any[], arr2: any[]): boolean {
  if (arr1.length !== arr2.length) return false;
  return arr1.every((value, index) => value === arr2[index]);
}

/**
 * Sort array of numbers
 * @param arr - Array to sort
 * @param ascending - Sort in ascending order (default: true)
 * @returns Sorted array
 */
export function sortNumbers(arr: number[], ascending: boolean = true): number[] {
  return [...arr].sort((a, b) => ascending ? a - b : b - a);
}

/**
 * Sort array of strings alphabetically
 * @param arr - Array to sort
 * @param ascending - Sort in ascending order (default: true)
 * @returns Sorted array
 */
export function sortStrings(arr: string[], ascending: boolean = true): string[] {
  return [...arr].sort((a, b) => {
    return ascending
      ? a.localeCompare(b)
      : b.localeCompare(a);
  });
}

/**
 * Remove duplicates from array
 * @param arr - Array with potential duplicates
 * @returns Array with unique values
 */
export function removeDuplicates<T>(arr: T[]): T[] {
  return [...new Set(arr)];
}

/**
 * Calculate sum of array
 * @param arr - Array of numbers
 * @returns Sum of all numbers
 */
export function sum(arr: number[]): number {
  return arr.reduce((acc, val) => acc + val, 0);
}

/**
 * Calculate average of array
 * @param arr - Array of numbers
 * @returns Average value
 */
export function average(arr: number[]): number {
  if (arr.length === 0) return 0;
  return sum(arr) / arr.length;
}

/**
 * Sanitize string for use in filename
 * @param str - String to sanitize
 * @returns Sanitized string safe for filenames
 */
export function sanitizeFilename(str: string): string {
  return str
    .replace(/[^a-z0-9]/gi, '_')
    .toLowerCase()
    .substring(0, 50);
}

/**
 * Log with timestamp
 * @param message - Message to log
 * @param level - Log level (info, warn, error)
 */
export function logWithTimestamp(
  message: string,
  level: 'info' | 'warn' | 'error' = 'info'
): void {
  const timestamp = getCurrentTimestamp();
  const logMessage = `[${timestamp}] [${level.toUpperCase()}] ${message}`;

  switch (level) {
    case 'error':
      console.error(logMessage);
      break;
    case 'warn':
      console.warn(logMessage);
      break;
    default:
      console.log(logMessage);
  }
}
