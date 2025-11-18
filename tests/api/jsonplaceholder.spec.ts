import { test, expect, request, APIRequestContext } from '@playwright/test';

/**
 * API Test Suite for JSONPlaceholder REST API
 *
 * This test suite validates:
 * - HTTP status codes
 * - Response headers
 * - Response body structure and data types
 * - Response body content
 */

// API endpoint configuration
const API_CONFIG = {
  baseURL: 'https://jsonplaceholder.typicode.com',
  endpoints: {
    post: '/posts/1',
  },
  expectedData: {
    postId: 1,
  },
};

// Expected response structure interface
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

test.describe('JSONPlaceholder API - Posts Endpoint', () => {
  let apiContext: APIRequestContext;

  /**
   * Setup: Create API request context before all tests
   * This context will be reused across all tests in this suite
   */
  test.beforeAll(async () => {
    apiContext = await request.newContext({
      baseURL: API_CONFIG.baseURL,
      extraHTTPHeaders: {
        'Accept': 'application/json',
      },
    });
  });

  /**
   * Teardown: Dispose API request context after all tests
   */
  test.afterAll(async () => {
    await apiContext.dispose();
  });

  /**
   * Main API Test: Retrieve and Validate User Post Data
   *
   * This test covers all required validations:
   * 1. HTTP Status Code (200 OK)
   * 2. Response Headers (Content-Type)
   * 3. Response Body Structure (keys and data types)
   * 4. Response Body Content (id, title, body values)
   */
  test('GET /posts/1 - Retrieve and validate post data', async () => {
    let response: any;
    let responseBody: Post;

    /**
     * STEP 1: Send GET Request
     */
    await test.step('Send GET request to /posts/1 endpoint', async () => {
      response = await apiContext.get(API_CONFIG.endpoints.post);

      // Verify response object is defined
      expect(response).toBeDefined();
    });

    /**
     * STEP 2: Validate HTTP Status Code
     */
    await test.step('Validate HTTP status code is 200 OK', async () => {
      // Assert status code is 200
      expect(response.status()).toBe(200);

      // Additional verification: check status text
      expect(response.statusText()).toBe('OK');
    });

    /**
     * STEP 3: Validate Response Headers
     */
    await test.step('Validate Content-Type header is application/json', async () => {
      // Get all response headers
      const headers = response.headers();

      // Assert Content-Type header exists and has correct value
      expect(headers['content-type']).toBe('application/json; charset=utf-8');

      // Additional header validations (optional but recommended)
      expect(headers).toHaveProperty('content-type');
      expect(headers['content-type']).toContain('application/json');
    });

    /**
     * STEP 4: Parse and Validate Response Body Structure
     */
    await test.step('Validate response body structure and data types', async () => {
      // Parse JSON response body
      responseBody = await response.json();

      // Verify response body is an object
      expect(typeof responseBody).toBe('object');
      expect(responseBody).not.toBeNull();

      // Validate all required keys exist
      expect(responseBody).toHaveProperty('userId');
      expect(responseBody).toHaveProperty('id');
      expect(responseBody).toHaveProperty('title');
      expect(responseBody).toHaveProperty('body');

      // Validate data types of each field
      expect(typeof responseBody.userId).toBe('number');
      expect(typeof responseBody.id).toBe('number');
      expect(typeof responseBody.title).toBe('string');
      expect(typeof responseBody.body).toBe('string');

      // Additional validation: ensure numbers are positive integers
      expect(responseBody.userId).toBeGreaterThan(0);
      expect(responseBody.id).toBeGreaterThan(0);
      expect(Number.isInteger(responseBody.userId)).toBe(true);
      expect(Number.isInteger(responseBody.id)).toBe(true);
    });

    /**
     * STEP 5: Validate Response Body Content
     */
    await test.step('Validate response body content values', async () => {
      // Assert id field matches the requested ID
      expect(responseBody.id).toBe(API_CONFIG.expectedData.postId);

      // Assert title is not empty
      expect(responseBody.title).toBeTruthy();
      expect(responseBody.title.length).toBeGreaterThan(0);
      expect(responseBody.title.trim()).not.toBe('');

      // Assert body is not empty
      expect(responseBody.body).toBeTruthy();
      expect(responseBody.body.length).toBeGreaterThan(0);
      expect(responseBody.body.trim()).not.toBe('');

      // Additional validation: verify userId is valid
      expect(responseBody.userId).toBeGreaterThan(0);
      expect(responseBody.userId).toBeLessThanOrEqual(10); // JSONPlaceholder has users 1-10
    });

    /**
     * STEP 6: Additional Content Validations (Best Practice)
     */
    await test.step('Perform additional content validations', async () => {
      // Log response for debugging purposes
      console.log('Response Body:', JSON.stringify(responseBody, null, 2));

      // Verify response doesn't contain unexpected fields (optional)
      const expectedKeys = ['userId', 'id', 'title', 'body'];
      const actualKeys = Object.keys(responseBody);
      expect(actualKeys.sort()).toEqual(expectedKeys.sort());

      // Verify title format (should be lowercase string with spaces)
      expect(responseBody.title).toMatch(/^[a-z\s]+$/);
    });
  });

  /**
   * Additional Test: Validate Error Handling for Non-Existent Post
   *
   * This test verifies the API properly handles requests for non-existent resources
   */
  test('GET /posts/999999 - Validate 404 response for non-existent post', async () => {
    await test.step('Request non-existent post and verify 404 status', async () => {
      // Send request for non-existent post
      const response = await apiContext.get('/posts/999999');

      // Verify 404 status code
      expect(response.status()).toBe(404);

      // Verify response body is empty object
      const responseBody = await response.json();
      expect(responseBody).toEqual({});
    });
  });

  /**
   * Additional Test: Validate Multiple Posts Retrieval
   *
   * This test verifies retrieving all posts returns an array
   */
  test('GET /posts - Retrieve and validate all posts', async () => {
    await test.step('Retrieve all posts and validate array structure', async () => {
      // Send request for all posts
      const response = await apiContext.get('/posts');

      // Verify 200 status
      expect(response.status()).toBe(200);

      // Parse response body
      const posts: Post[] = await response.json();

      // Verify response is an array
      expect(Array.isArray(posts)).toBe(true);

      // Verify array is not empty
      expect(posts.length).toBeGreaterThan(0);

      // Verify first post has correct structure
      const firstPost = posts[0];
      expect(firstPost).toHaveProperty('userId');
      expect(firstPost).toHaveProperty('id');
      expect(firstPost).toHaveProperty('title');
      expect(firstPost).toHaveProperty('body');

      // Verify all posts have correct data types
      posts.forEach((post, index) => {
        expect(typeof post.userId).toBe('number');
        expect(typeof post.id).toBe('number');
        expect(typeof post.title).toBe('string');
        expect(typeof post.body).toBe('string');
      });

      // Log summary
      console.log(`Total posts retrieved: ${posts.length}`);
    });
  });

  /**
   * Additional Test: Validate POST Request (Create New Post)
   *
   * This test verifies creating a new post via POST request
   */
  test('POST /posts - Create new post and validate response', async () => {
    await test.step('Create new post and verify 201 status', async () => {
      // Prepare request body
      const newPost = {
        title: 'Test Post Title',
        body: 'This is a test post body created by automated test',
        userId: 1,
      };

      // Send POST request
      const response = await apiContext.post('/posts', {
        data: newPost,
      });

      // Verify 201 Created status
      expect(response.status()).toBe(201);

      // Parse response body
      const createdPost: Post = await response.json();

      // Verify response contains the sent data
      expect(createdPost.title).toBe(newPost.title);
      expect(createdPost.body).toBe(newPost.body);
      expect(createdPost.userId).toBe(newPost.userId);

      // Verify response contains generated id
      expect(createdPost).toHaveProperty('id');
      expect(typeof createdPost.id).toBe('number');
      expect(createdPost.id).toBeGreaterThan(0);

      console.log('Created Post ID:', createdPost.id);
    });
  });

  /**
   * Additional Test: Validate Response Time (Performance)
   *
   * This test ensures the API responds within acceptable time limits
   */
  test('GET /posts/1 - Validate response time is acceptable', async () => {
    await test.step('Measure and validate API response time', async () => {
      // Record start time
      const startTime = Date.now();

      // Send request
      const response = await apiContext.get(API_CONFIG.endpoints.post);

      // Record end time
      const endTime = Date.now();
      const responseTime = endTime - startTime;

      // Verify 200 status
      expect(response.status()).toBe(200);

      // Verify response time is under 2 seconds (2000ms)
      expect(responseTime).toBeLessThan(2000);

      console.log(`API Response Time: ${responseTime}ms`);

      // Additional performance validation: should be reasonably fast
      if (responseTime > 1000) {
        console.warn(`Warning: API response took ${responseTime}ms, which is slower than expected`);
      }
    });
  });
});
