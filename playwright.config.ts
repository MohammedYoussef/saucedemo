import { defineConfig, devices } from '@playwright/test';

// Enable Raptor mini (Preview) for all clients by setting an environment
// variable here so child processes receive it. If Playwright exposes a
// different mechanism for this preview feature, set that instead.
process.env.PLAYWRIGHT_RAPTOR_MINI = process.env.PLAYWRIGHT_RAPTOR_MINI ?? '1';

/**
 * Playwright Configuration File
 * Defines test execution behavior, browser settings, and reporting options
 */
export default defineConfig({
  // Directory where test files are located
  testDir: './tests',

  // Maximum time one test can run (30 seconds)
  timeout: 30000,

  // Global test setup timeout
  expect: {
    // Maximum time expect() should wait for the condition to be met
    timeout: 5000,
  },

  // Run tests in files in parallel
  fullyParallel: true,

  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,

  // Retry on CI only
  retries: process.env.CI ? 2 : 0,

  // Number of parallel workers
  workers: process.env.CI ? 1 : undefined,

  // Reporter to use
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['list'],
    ['json', { outputFile: 'test-results.json' }]
  ],

  // Shared settings for all projects
  use: {
    // Base URL for navigation (can be overridden in tests)
    baseURL: 'https://www.saucedemo.com',

    // Collect trace on test failure
    trace: 'on-first-retry',

    // Screenshot on failure
    screenshot: 'only-on-failure',

    // Video recording
    video: 'retain-on-failure',

    // Default navigation timeout
    navigationTimeout: 15000,

    // Default action timeout
    actionTimeout: 10000,
    // Run tests with the browser UI visible (headed)
    headless: false,
  },

  // Configure projects for different browsers
  projects: [
    // ==========================================
    // SETUP PROJECT - Runs login ONCE
    // ==========================================
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },

    // ==========================================
    // BROWSER PROJECTS - Depend on setup
    // ==========================================
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Use saved authentication state
        storageState: 'playwright/.auth/user.json',
      },
      // This creates the dependency - setup runs first
      dependencies: ['setup'],
      // Only run UI tests (not API tests which don't need auth)
      testMatch: /.*\/ui\/.*\.spec\.ts/,
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
      testMatch: /.*\/ui\/.*\.spec\.ts/,
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
      testMatch: /.*\/ui\/.*\.spec\.ts/,
    },

    // ==========================================
    // API TESTS - No authentication needed
    // ==========================================
    {
      name: 'api',
      testMatch: /.*\/api\/.*\.spec\.ts/,
      // API tests don't depend on setup (no browser auth needed)
    },

    // Mobile viewports for responsive testing (optional)
    // {
    //   name: 'Mobile Chrome',
    //   use: {
    //     ...devices['Pixel 5'],
    //     storageState: 'playwright/.auth/user.json',
    //   },
    //   dependencies: ['setup'],
    //   testMatch: /.*\/ui\/.*\.spec\.ts/,
    // },
  ],

  // Web server configuration (if needed for local dev server)
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
