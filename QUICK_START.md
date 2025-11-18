# 🚀 Quick Start Guide - Enhanced Framework

## Installation

```bash
cd D:\AI\qa-automation-assignment
npm install
npx playwright install
```

## Running Tests

### Original Tests (Basic)
```bash
# UI tests (original)
npx playwright test tests/ui/saucedemo.spec.ts

# API tests (original)
npx playwright test tests/api/jsonplaceholder.spec.ts
```

### Enhanced Tests (POM + Comprehensive Coverage)
```bash
# UI tests (enhanced with POM)
npx playwright test tests/ui/saucedemo-enhanced.spec.ts

# API tests (enhanced with more scenarios)
npx playwright test tests/api/jsonplaceholder-enhanced.spec.ts

# Run ALL tests (original + enhanced)
npm test
```

## Test Organization

```
tests/
├── ui/
│   ├── saucedemo.spec.ts          # Original: 3 tests
│   └── saucedemo-enhanced.spec.ts # Enhanced: 30+ tests using POM
├── api/
│   ├── jsonplaceholder.spec.ts           # Original: 5 tests
│   └── jsonplaceholder-enhanced.spec.ts  # Enhanced: 25+ tests
```

## Key Features Added

### 1. Page Object Model
```typescript
// Usage Example
test('login and purchase', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
  await loginPage.goto();
  await loginPage.login(USERS.standard.username, USERS.standard.password);

  await inventoryPage.addProductToCartById(PRODUCTS.backpack.id);
  await inventoryPage.goToCart();

  await cartPage.proceedToCheckout();

  await checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
  await checkoutPage.continue();
  await checkoutPage.finishOrder();
});
```

### 2. Test Data Management
```typescript
import { USERS, PRODUCTS, CHECKOUT_INFO } from '../../fixtures/testData';

// Use predefined test data
await loginPage.login(USERS.standard.username, USERS.standard.password);
await inventoryPage.addProductToCartById(PRODUCTS.backpack.id);
await checkoutPage.fillCheckoutInformation(
  CHECKOUT_INFO.valid.firstName,
  CHECKOUT_INFO.valid.lastName,
  CHECKOUT_INFO.valid.postalCode
);
```

### 3. Helper Utilities
```typescript
import { generateRandomEmail, formatCurrency, sortStrings } from '../utils/helpers';

const email = generateRandomEmail(); // test123@example.com
const price = formatCurrency(29.99);  // $29.99
const sorted = sortStrings(['banana', 'apple']); // ['apple', 'banana']
```

## Test Coverage

| Area | Tests | Coverage |
|------|-------|----------|
| **Authentication** | 6 | Login, logout, error handling |
| **Product Catalog** | 4 | Display, sorting, pricing |
| **Shopping Cart** | 6 | Add, remove, cart management |
| **Checkout** | 5 | Form validation, completion |
| **End-to-End** | 1 | Full purchase flow |
| **API - CRUD** | 10 | GET, POST, PUT, PATCH, DELETE |
| **API - Validation** | 8 | Headers, structure, data types |
| **API - Performance** | 2 | Response time, load handling |
| **API - Error Handling** | 2 | 404s, invalid data |
| **TOTAL** | **55+** | **Comprehensive coverage** |

## Debugging

### UI Mode (Visual Inspector)
```bash
npx playwright test --ui
```

### Debug Specific Test
```bash
npx playwright test --debug -g "login successfully"
```

### Run with Screenshots
```bash
npx playwright test --screenshot=on
```

### Run with Video
```bash
npx playwright test --video=on
```

## Viewing Reports

```bash
# Generate and open HTML report
npm run test:report

# Report location
playwright-report/index.html
```

## Running Specific Test Suites

### By Test Name
```bash
# All authentication tests
npx playwright test -g "Authentication"

# All shopping cart tests
npx playwright test -g "Shopping Cart"

# All API tests
npx playwright test -g "API"
```

### By File
```bash
# Specific test file
npx playwright test tests/ui/saucedemo-enhanced.spec.ts
```

### By Browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## CI/CD

### GitHub Actions
The project includes a complete CI/CD pipeline:

```yaml
.github/workflows/playwright.yml
```

Features:
- ✅ Runs on push/PR to main/develop
- ✅ Daily scheduled runs
- ✅ Multi-browser testing (Chrome, Firefox, Safari)
- ✅ Parallel execution (9 jobs)
- ✅ Automatic report uploads
- ✅ Manual trigger option

## Project Structure

```
qa-automation-assignment/
│
├── pages/                    # Page Object Models
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
│
├── fixtures/                 # Test Data & Custom Fixtures
│   ├── testData.ts
│   └── pages.fixture.ts
│
├── utils/                    # Helper Utilities
│   └── helpers.ts
│
├── tests/
│   ├── ui/
│   │   ├── saucedemo.spec.ts          # Original
│   │   └── saucedemo-enhanced.spec.ts # Enhanced
│   └── api/
│       ├── jsonplaceholder.spec.ts           # Original
│       └── jsonplaceholder-enhanced.spec.ts  # Enhanced
│
├── .github/workflows/        # CI/CD Configuration
│   └── playwright.yml
│
├── playwright.config.ts      # Playwright Configuration
├── package.json              # Dependencies & Scripts
├── tsconfig.json             # TypeScript Configuration
├── README.md                 # Main Documentation
├── ENHANCEMENTS.md           # Enhancement Details
└── QUICK_START.md            # This File
```

## Common Commands

```bash
# Install everything
npm install && npx playwright install

# Run all tests
npm test

# Run UI tests only
npm run test:ui

# Run API tests only
npm run test:api

# Run in headed mode (see browser)
npm run test:ui

# Debug mode
npm run test:debug

# View report
npm run test:report

# Run specific test
npx playwright test -g "test name"

# Run on specific browser
npx playwright test --project=chromium
```

## Tips for Writing New Tests

### 1. Use Page Objects
```typescript
import { test } from '../../fixtures/pages.fixture';

test('my new test', async ({ loginPage, inventoryPage }) => {
  // Page objects are automatically available!
});
```

### 2. Use Test Data
```typescript
import { USERS, PRODUCTS } from '../../fixtures/testData';

// Don't hardcode values
await loginPage.login(USERS.standard.username, USERS.standard.password);
```

### 3. Use Helper Functions
```typescript
import { generateRandomEmail, sleep } from '../../utils/helpers';

const email = generateRandomEmail();
await sleep(1000);
```

### 4. Use Test Steps
```typescript
test('my test', async ({ page }) => {
  await test.step('Step 1: Login', async () => {
    // Login logic
  });

  await test.step('Step 2: Add to cart', async () => {
    // Add to cart logic
  });
});
```

## Troubleshooting

### Tests Failing?
1. Check if browsers are installed: `npx playwright install`
2. Clear cache: `rm -rf node_modules && npm install`
3. Run in debug mode: `npx playwright test --debug`
4. Check logs in `test-results/` folder

### Slow Tests?
1. Run in parallel: Already configured
2. Use headless mode: Default in CI
3. Reduce timeouts: Edit `playwright.config.ts`

### Need Help?
- Read `ENHANCEMENTS.md` for detailed documentation
- Check `README.md` for troubleshooting
- Review Playwright docs: https://playwright.dev/

---

**Ready to test?** Run `npm test` and watch the magic happen! ✨
