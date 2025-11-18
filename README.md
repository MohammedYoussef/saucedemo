# QA Automation Assignment: UI & API Testing

[![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=flat&logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)

This project contains automated tests for both UI and API testing using Playwright and TypeScript.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Running Tests](#running-tests)
- [Test Details](#test-details)
- [Reporting](#reporting)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Project Overview

This automation project demonstrates proficiency in:

### Part 1: UI Testing
- **Framework**: Playwright with TypeScript
- **Target Application**: [SauceDemo](https://www.saucedemo.com/)
- **Test Scenarios**: Complete e-commerce user workflow including login, shopping cart management, and checkout process

### Part 2: API Testing
- **Framework**: Playwright's built-in API testing capabilities
- **Target API**: [JSONPlaceholder](https://jsonplaceholder.typicode.com/)
- **Test Scenarios**: REST API endpoint validation including status codes, headers, and response body structure

---

## ✅ Prerequisites

Before running the tests, ensure you have the following installed:

- **Node.js**: Version 16 or higher
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`

- **npm**: Comes with Node.js
  - Verify installation: `npm --version`

- **Git**: For cloning the repository
  - Download from [git-scm.com](https://git-scm.com/)
  - Verify installation: `git --version`

---

## 🚀 Installation

Follow these steps to set up the project on your local machine:

### 1. Clone the Repository

```bash
git clone <repository-url>
cd qa-automation-assignment
```

### 2. Install Dependencies

Install all required Node.js packages including Playwright:

```bash
npm install
```

### 3. Install Playwright Browsers

Playwright requires browser binaries to be installed. Run:

```bash
npx playwright install
```

This command will download and install Chromium, Firefox, and WebKit browsers.

**Optional**: To install specific browsers only:
```bash
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

### 4. Verify Installation

To verify that everything is set up correctly:

```bash
npx playwright --version
```

You should see the Playwright version number displayed.

---

## 📁 Project Structure

```
qa-automation-assignment/
│
├── tests/
│   ├── ui/
│   │   └── saucedemo.spec.ts      # UI tests for SauceDemo application
│   └── api/
│       └── jsonplaceholder.spec.ts # API tests for JSONPlaceholder
│
├── playwright.config.ts            # Playwright configuration
├── package.json                    # Project dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── .gitignore                      # Git ignore rules
└── README.md                       # This file
```

---

## 🏃 Running Tests

The project includes several npm scripts for running tests:

### Run All Tests

Execute both UI and API tests:

```bash
npm test
```

or

```bash
npm run test:all
```

### Run UI Tests Only

**Headless mode** (faster, no browser window):
```bash
npm run test:ui:headless
```

**Headed mode** (visible browser window):
```bash
npm run test:ui
```

**Specific browser**:
```bash
npx playwright test tests/ui --project=chromium
npx playwright test tests/ui --project=firefox
npx playwright test tests/ui --project=webkit
```

### Run API Tests Only

```bash
npm run test:api
```

### Debug Mode

Run tests in debug mode with Playwright Inspector:

```bash
npm run test:debug
```

Or debug specific test:
```bash
npx playwright test tests/ui/saucedemo.spec.ts --debug
```

### Run Specific Test File

```bash
npx playwright test tests/ui/saucedemo.spec.ts
npx playwright test tests/api/jsonplaceholder.spec.ts
```

### Run Tests with Specific Test Name

```bash
npx playwright test -g "Complete user workflow"
npx playwright test -g "Retrieve and validate post data"
```

---

## 📊 Reporting

### View Test Reports

After running tests, view the HTML report:

```bash
npm run test:report
```

This will open an interactive HTML report in your default browser showing:
- Test results (passed/failed)
- Execution time
- Screenshots of failures
- Video recordings (if enabled)
- Trace files for debugging

### Report Locations

- **HTML Report**: `playwright-report/index.html`
- **JSON Report**: `test-results.json`
- **Test Results**: `test-results/` directory

---

## 🧪 Test Details

### Part 1: UI Tests (SauceDemo)

**Location**: `tests/ui/saucedemo.spec.ts`

**Test Scenarios**:

1. **Complete User Workflow**
   - Navigate to SauceDemo website
   - Login with standard user credentials
   - Verify successful login
   - Add "Sauce Labs Backpack" to cart
   - Verify cart badge updates
   - Navigate to cart
   - Proceed to checkout
   - Fill personal information
   - Verify checkout overview and pricing

2. **User Logout** (Bonus Test)
   - Verify users can successfully log out

3. **Cart Badge Updates** (Bonus Test)
   - Verify cart badge updates when items are removed

**Key Features**:
- ✅ Robust locators using `data-test` attributes
- ✅ Comprehensive assertions using Playwright's `expect`
- ✅ Test steps for better organization
- ✅ Detailed comments and documentation
- ✅ Test data constants for maintainability

### Part 2: API Tests (JSONPlaceholder)

**Location**: `tests/api/jsonplaceholder.spec.ts`

**Test Scenarios**:

1. **Main Test: GET /posts/1**
   - Send GET request
   - Validate HTTP status code (200)
   - Validate Content-Type header
   - Validate response body structure
   - Validate response data types
   - Validate response content values

2. **Error Handling** (Bonus Test)
   - Test 404 response for non-existent resources

3. **Multiple Posts Retrieval** (Bonus Test)
   - Test retrieving all posts

4. **POST Request** (Bonus Test)
   - Test creating new posts

5. **Performance Test** (Bonus Test)
   - Validate API response time

**Key Features**:
- ✅ TypeScript interfaces for type safety
- ✅ Comprehensive validation of status codes, headers, and body
- ✅ Test steps for better organization
- ✅ Additional test scenarios beyond requirements
- ✅ Performance monitoring

---

## 🎯 Best Practices Implemented

### Code Quality
- ✅ **TypeScript**: Strongly typed code for better maintainability
- ✅ **ESLint**: Code linting for consistent style
- ✅ **Comments**: Comprehensive documentation throughout

### Test Design
- ✅ **Test Steps**: Organized tests using `test.step()` for better readability
- ✅ **Page Object Model**: Separation of test data and logic
- ✅ **Test Isolation**: Each test runs independently
- ✅ **Reusable Code**: Constants and configurations extracted

### Locator Strategy
- ✅ **Robust Locators**: Priority given to `data-test` attributes
- ✅ **User-Facing Attributes**: Using roles and text content
- ✅ **Avoid Brittle Selectors**: No auto-generated CSS classes

### Assertions
- ✅ **Built-in Expect**: Using Playwright's `expect()` for all assertions
- ✅ **Auto-Waiting**: Leveraging Playwright's auto-waiting capabilities
- ✅ **Comprehensive Checks**: Multiple assertions per test step

---

## 🔧 Configuration

### Playwright Configuration

The `playwright.config.ts` file includes:

- **Timeout Settings**: 30 seconds per test
- **Retry Strategy**: 2 retries on CI, 0 locally
- **Parallel Execution**: Tests run in parallel for faster execution
- **Reporters**: HTML, List, and JSON reporters
- **Screenshots**: Captured on failure
- **Videos**: Recorded on failure
- **Trace**: Collected on first retry

### Supported Browsers

Tests run on:
- ✅ Chromium
- ✅ Firefox
- ✅ WebKit (Safari)

To run on a specific browser:
```bash
npx playwright test --project=chromium
```

---

## 🐛 Troubleshooting

### Common Issues and Solutions

#### Issue: Browsers not installed
**Error**: `Browser not found`

**Solution**:
```bash
npx playwright install
```

#### Issue: Tests timing out
**Error**: `Test timeout of 30000ms exceeded`

**Solution**: Increase timeout in `playwright.config.ts`:
```typescript
timeout: 60000, // 60 seconds
```

#### Issue: Port already in use
**Error**: `Port 3000 is already in use`

**Solution**: This typically happens if another process is using the port. Kill the process or change the port.

#### Issue: Module not found
**Error**: `Cannot find module '@playwright/test'`

**Solution**: Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

#### Issue: TypeScript compilation errors
**Error**: `TS errors during compilation`

**Solution**: Verify TypeScript is installed:
```bash
npm install typescript --save-dev
```

---

## 📝 Additional Commands

### Run Tests in Specific Mode

**UI Mode** (Interactive debugging):
```bash
npx playwright test --ui
```

**Show Report**:
```bash
npx playwright show-report
```

**Codegen** (Record tests):
```bash
npx playwright codegen https://www.saucedemo.com/
```

### Environment-Specific Runs

**CI Mode**:
```bash
CI=true npx playwright test
```

**With Workers**:
```bash
npx playwright test --workers=4
```

---

## 📚 Resources

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [SauceDemo Test Site](https://www.saucedemo.com/)
- [JSONPlaceholder API](https://jsonplaceholder.typicode.com/)

---

## 👤 Author

**Mohamed Yossef**

---

## 📄 License

This project is licensed under the ISC License.

---

## 🎉 Summary

This project demonstrates:
- ✅ Professional test automation setup
- ✅ Clean, maintainable, and well-documented code
- ✅ Comprehensive test coverage
- ✅ Best practices in UI and API testing
- ✅ Proper use of TypeScript and Playwright
- ✅ Robust locator strategies
- ✅ Detailed reporting and debugging capabilities

For any questions or issues, please refer to the [Troubleshooting](#troubleshooting) section or consult the official Playwright documentation.

**Happy Testing! 🚀**
