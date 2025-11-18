/**
 * Test Data Configuration
 * Centralized test data management for all tests
 */

// User credentials for different user types
export const USERS = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  locked: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  problem: {
    username: 'problem_user',
    password: 'secret_sauce',
  },
  performance: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
  },
  error: {
    username: 'error_user',
    password: 'secret_sauce',
  },
  visual: {
    username: 'visual_user',
    password: 'secret_sauce',
  },
  invalid: {
    username: 'invalid_user',
    password: 'wrong_password',
  },
};

// Product information
export const PRODUCTS = {
  backpack: {
    name: 'Sauce Labs Backpack',
    id: 'sauce-labs-backpack',
    price: 29.99,
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    id: 'sauce-labs-bike-light',
    price: 9.99,
  },
  tshirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    id: 'sauce-labs-bolt-t-shirt',
    price: 15.99,
  },
  jacket: {
    name: 'Sauce Labs Fleece Jacket',
    id: 'sauce-labs-fleece-jacket',
    price: 49.99,
  },
  onesie: {
    name: 'Sauce Labs Onesie',
    id: 'sauce-labs-onesie',
    price: 7.99,
  },
  redTshirt: {
    name: 'Test.allTheThings() T-Shirt (Red)',
    id: 'test.allthethings()-t-shirt-(red)',
    price: 15.99,
  },
};

// Checkout information for different test scenarios
export const CHECKOUT_INFO = {
  valid: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345',
  },
  validAlternate: {
    firstName: 'Jane',
    lastName: 'Smith',
    postalCode: '54321',
  },
  specialCharacters: {
    firstName: "O'Brien",
    lastName: 'García-López',
    postalCode: '12345-6789',
  },
  longNames: {
    firstName: 'Christopher',
    lastName: 'Montgomery-Wellington',
    postalCode: '99999-9999',
  },
  invalidEmpty: {
    firstName: '',
    lastName: '',
    postalCode: '',
  },
};

// URL configurations
export const URLS = {
  base: 'https://www.saucedemo.com/',
  inventory: 'https://www.saucedemo.com/inventory.html',
  cart: 'https://www.saucedemo.com/cart.html',
  checkoutStepOne: 'https://www.saucedemo.com/checkout-step-one.html',
  checkoutStepTwo: 'https://www.saucedemo.com/checkout-step-two.html',
  checkoutComplete: 'https://www.saucedemo.com/checkout-complete.html',
};

// Expected error messages
export const ERROR_MESSAGES = {
  lockedUser: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  missingUsername: 'Epic sadface: Username is required',
  missingPassword: 'Epic sadface: Password is required',
  missingFirstName: 'Error: First Name is required',
  missingLastName: 'Error: Last Name is required',
  missingPostalCode: 'Error: Postal Code is required',
};

// Sort options
export const SORT_OPTIONS = {
  nameAsc: 'az',
  nameDesc: 'za',
  priceLowToHigh: 'lohi',
  priceHighToLow: 'hilo',
} as const;

// API endpoints
export const API_ENDPOINTS = {
  jsonPlaceholder: {
    baseURL: 'https://jsonplaceholder.typicode.com',
    posts: '/posts',
    users: '/users',
    comments: '/comments',
    albums: '/albums',
    photos: '/photos',
    todos: '/todos',
  },
};

// Test tags for categorization
export const TEST_TAGS = {
  smoke: '@smoke',
  regression: '@regression',
  critical: '@critical',
  api: '@api',
  ui: '@ui',
  authentication: '@auth',
  checkout: '@checkout',
  cart: '@cart',
};

// Tax rate for price calculations (8%)
export const TAX_RATE = 0.08;

// Timeout configurations
export const TIMEOUTS = {
  short: 5000,
  medium: 10000,
  long: 30000,
  veryLong: 60000,
};

// Expected order completion messages
export const SUCCESS_MESSAGES = {
  orderComplete: 'Thank you for your order!',
  orderCompleteText: 'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
};
