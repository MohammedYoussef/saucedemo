import { test, expect, request, APIRequestContext } from '@playwright/test';
import { API_ENDPOINTS } from '../../fixtures/testData';

/**
 * Enhanced API Test Suite
 * Comprehensive API testing including CRUD operations, validations, and edge cases
 */

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

let apiContext: APIRequestContext;

test.beforeAll(async () => {
  apiContext = await request.newContext({
    baseURL: API_ENDPOINTS.jsonPlaceholder.baseURL,
    extraHTTPHeaders: {
      'Accept': 'application/json',
    },
  });
});

test.afterAll(async () => {
  await apiContext.dispose();
});

test.describe('Posts API - GET Requests', () => {
  test('GET /posts - Retrieve all posts', async () => {
    const response = await apiContext.get(API_ENDPOINTS.jsonPlaceholder.posts);

    expect(response.status()).toBe(200);

    const posts: Post[] = await response.json();
    expect(Array.isArray(posts)).toBe(true);
    expect(posts.length).toBeGreaterThan(0);
    expect(posts.length).toBe(100); // JSONPlaceholder has 100 posts

    // Verify structure of first post
    expect(posts[0]).toHaveProperty('userId');
    expect(posts[0]).toHaveProperty('id');
    expect(posts[0]).toHaveProperty('title');
    expect(posts[0]).toHaveProperty('body');
  });

  test('GET /posts/1 - Retrieve specific post', async () => {
    const response = await apiContext.get(`${API_ENDPOINTS.jsonPlaceholder.posts}/1`);

    expect(response.status()).toBe(200);

    const post: Post = await response.json();
    expect(post.id).toBe(1);
    expect(post.userId).toBeGreaterThan(0);
    expect(post.title).toBeTruthy();
    expect(post.body).toBeTruthy();
  });

  test('GET /posts?userId=1 - Filter posts by userId', async () => {
    const response = await apiContext.get(`${API_ENDPOINTS.jsonPlaceholder.posts}?userId=1`);

    expect(response.status()).toBe(200);

    const posts: Post[] = await response.json();
    expect(Array.isArray(posts)).toBe(true);

    // All posts should have userId = 1
    posts.forEach(post => {
      expect(post.userId).toBe(1);
    });
  });

  test('GET /posts/999 - Non-existent post returns 404', async () => {
    const response = await apiContext.get(`${API_ENDPOINTS.jsonPlaceholder.posts}/999`);

    expect(response.status()).toBe(404);
  });
});

test.describe('Posts API - POST Requests', () => {
  test('POST /posts - Create new post', async () => {
    const newPost = {
      title: 'Test Post Title',
      body: 'This is the test post body',
      userId: 1,
    };

    const response = await apiContext.post(API_ENDPOINTS.jsonPlaceholder.posts, {
      data: newPost,
    });

    expect(response.status()).toBe(201);

    const createdPost: Post = await response.json();
    expect(createdPost.title).toBe(newPost.title);
    expect(createdPost.body).toBe(newPost.body);
    expect(createdPost.userId).toBe(newPost.userId);
    expect(createdPost.id).toBeGreaterThan(0);
  });

  test('POST /posts - Create post with special characters', async () => {
    const newPost = {
      title: 'Test with "quotes" and special chars: @#$%',
      body: 'Body with\nnewlines\nand\ttabs',
      userId: 1,
    };

    const response = await apiContext.post(API_ENDPOINTS.jsonPlaceholder.posts, {
      data: newPost,
    });

    expect(response.status()).toBe(201);

    const createdPost: Post = await response.json();
    expect(createdPost.title).toBe(newPost.title);
    expect(createdPost.body).toBe(newPost.body);
  });
});

test.describe('Posts API - PUT Requests', () => {
  test('PUT /posts/1 - Update entire post', async () => {
    const updatedPost = {
      id: 1,
      title: 'Updated Title',
      body: 'Updated Body',
      userId: 1,
    };

    const response = await apiContext.put(`${API_ENDPOINTS.jsonPlaceholder.posts}/1`, {
      data: updatedPost,
    });

    expect(response.status()).toBe(200);

    const result: Post = await response.json();
    expect(result.title).toBe(updatedPost.title);
    expect(result.body).toBe(updatedPost.body);
    expect(result.id).toBe(1);
  });
});

test.describe('Posts API - PATCH Requests', () => {
  test('PATCH /posts/1 - Partially update post', async () => {
    const partialUpdate = {
      title: 'Partially Updated Title',
    };

    const response = await apiContext.patch(`${API_ENDPOINTS.jsonPlaceholder.posts}/1`, {
      data: partialUpdate,
    });

    expect(response.status()).toBe(200);

    const result: Post = await response.json();
    expect(result.title).toBe(partialUpdate.title);
    expect(result).toHaveProperty('body');
    expect(result).toHaveProperty('userId');
  });
});

test.describe('Posts API - DELETE Requests', () => {
  test('DELETE /posts/1 - Delete post', async () => {
    const response = await apiContext.delete(`${API_ENDPOINTS.jsonPlaceholder.posts}/1`);

    expect(response.status()).toBe(200);
  });
});

test.describe('Users API Tests', () => {
  test('GET /users - Retrieve all users', async () => {
    const response = await apiContext.get(API_ENDPOINTS.jsonPlaceholder.users);

    expect(response.status()).toBe(200);

    const users: User[] = await response.json();
    expect(Array.isArray(users)).toBe(true);
    expect(users.length).toBe(10);

    // Verify structure
    const firstUser = users[0];
    expect(firstUser).toHaveProperty('id');
    expect(firstUser).toHaveProperty('name');
    expect(firstUser).toHaveProperty('username');
    expect(firstUser).toHaveProperty('email');
    expect(firstUser.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/); // Email format validation
  });

  test('GET /users/1 - Retrieve specific user', async () => {
    const response = await apiContext.get(`${API_ENDPOINTS.jsonPlaceholder.users}/1`);

    expect(response.status()).toBe(200);

    const user: User = await response.json();
    expect(user.id).toBe(1);
    expect(user.name).toBeTruthy();
    expect(user.address).toBeDefined();
    expect(user.address.geo).toBeDefined();
    expect(user.company).toBeDefined();
  });
});

test.describe('Comments API Tests', () => {
  test('GET /comments - Retrieve all comments', async () => {
    const response = await apiContext.get(API_ENDPOINTS.jsonPlaceholder.comments);

    expect(response.status()).toBe(200);

    const comments: Comment[] = await response.json();
    expect(Array.isArray(comments)).toBe(true);
    expect(comments.length).toBe(500);
  });

  test('GET /posts/1/comments - Get comments for specific post', async () => {
    const response = await apiContext.get(`${API_ENDPOINTS.jsonPlaceholder.posts}/1/comments`);

    expect(response.status()).toBe(200);

    const comments: Comment[] = await response.json();
    expect(Array.isArray(comments)).toBe(true);

    // All comments should be for postId = 1
    comments.forEach(comment => {
      expect(comment.postId).toBe(1);
      expect(comment.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    });
  });
});

test.describe('API Response Headers Tests', () => {
  test('Should have correct content-type header', async () => {
    const response = await apiContext.get(`${API_ENDPOINTS.jsonPlaceholder.posts}/1`);

    const headers = response.headers();
    expect(headers['content-type']).toContain('application/json');
  });

  test('Should have CORS headers', async () => {
    const response = await apiContext.get(`${API_ENDPOINTS.jsonPlaceholder.posts}/1`);

    const headers = response.headers();
    expect(headers).toHaveProperty('access-control-allow-credentials');
  });
});

test.describe('API Performance Tests', () => {
  test('GET /posts/1 should respond within 2 seconds', async () => {
    const startTime = Date.now();

    const response = await apiContext.get(`${API_ENDPOINTS.jsonPlaceholder.posts}/1`);

    const endTime = Date.now();
    const responseTime = endTime - startTime;

    expect(response.status()).toBe(200);
    expect(responseTime).toBeLessThan(2000);

    console.log(`Response time: ${responseTime}ms`);
  });

  test('Concurrent requests should handle load', async () => {
    const requests = Array.from({ length: 10 }, (_, i) =>
      apiContext.get(`${API_ENDPOINTS.jsonPlaceholder.posts}/${i + 1}`)
    );

    const startTime = Date.now();
    const responses = await Promise.all(requests);
    const endTime = Date.now();

    responses.forEach(response => {
      expect(response.status()).toBe(200);
    });

    const totalTime = endTime - startTime;
    console.log(`10 concurrent requests completed in: ${totalTime}ms`);
  });
});

test.describe('API Error Handling Tests', () => {
  test('Should handle invalid JSON gracefully', async () => {
    const response = await apiContext.post(API_ENDPOINTS.jsonPlaceholder.posts, {
      data: 'invalid-json-string',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // JSONPlaceholder might still return 201, but in a real API this would be 400
    expect([200, 201, 400]).toContain(response.status());
  });

  test('Should return 404 for non-existent resources', async () => {
    const endpoints = [
      `${API_ENDPOINTS.jsonPlaceholder.posts}/9999`,
      `${API_ENDPOINTS.jsonPlaceholder.users}/9999`,
      `${API_ENDPOINTS.jsonPlaceholder.comments}/9999`,
    ];

    for (const endpoint of endpoints) {
      const response = await apiContext.get(endpoint);
      expect(response.status()).toBe(404);
    }
  });
});

test.describe('API Data Validation Tests', () => {
  test('All posts should have valid structure', async () => {
    const response = await apiContext.get(API_ENDPOINTS.jsonPlaceholder.posts);
    const posts: Post[] = await response.json();

    posts.forEach((post, index) => {
      expect(post).toHaveProperty('userId');
      expect(post).toHaveProperty('id');
      expect(post).toHaveProperty('title');
      expect(post).toHaveProperty('body');

      expect(typeof post.userId).toBe('number');
      expect(typeof post.id).toBe('number');
      expect(typeof post.title).toBe('string');
      expect(typeof post.body).toBe('string');

      expect(post.userId).toBeGreaterThan(0);
      expect(post.id).toBe(index + 1); // IDs should be sequential
    });
  });

  test('All users should have valid email addresses', async () => {
    const response = await apiContext.get(API_ENDPOINTS.jsonPlaceholder.users);
    const users: User[] = await response.json();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    users.forEach(user => {
      expect(user.email).toMatch(emailRegex);
    });
  });
});
