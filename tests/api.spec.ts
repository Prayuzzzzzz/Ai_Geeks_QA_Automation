import { test, expect } from '@playwright/test';

const API_BASE = process.env.API_BASE_URL || 'https://reqres.in/api';
const API_KEY = process.env.REQRES_API_KEY || 'reqres-free-v1';

const headers = { 'x-api-key': API_KEY, 'Content-Type': 'application/json' };

test.describe('API Tests - ReqRes', () => {

  // API-01: Get list of users
  test('API-01: GET /users should return list of users', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users?page=1`, { headers });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty('data');
    expect(Array.isArray(body.data)).toBeTruthy();
    expect(body.data.length).toBeGreaterThan(0);
  });

  // API-02: Get single user
  test('API-02: GET /users/:id should return a single user', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users/2`, { headers });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.data).toHaveProperty('id', 2);
    expect(body.data).toHaveProperty('email');
    expect(body.data).toHaveProperty('first_name');
  });

  // API-03: Create a new user
  test('API-03: POST /users should create a new user', async ({ request }) => {
    const payload = { name: 'Prayuj Gamal', job: 'QA Engineer' };
    const response = await request.post(`${API_BASE}/users`, { data: payload, headers });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toHaveProperty('name', payload.name);
    expect(body).toHaveProperty('job', payload.job);
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('createdAt');
  });

  // API-04: Update a user (PUT)
  test('API-04: PUT /users/:id should update user details', async ({ request }) => {
    const payload = { name: 'Prayuj Updated', job: 'Senior QA Engineer' };
    const response = await request.put(`${API_BASE}/users/2`, { data: payload, headers });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty('name', payload.name);
    expect(body).toHaveProperty('updatedAt');
  });

  // API-05: Delete a user
  test('API-05: DELETE /users/:id should delete a user', async ({ request }) => {
    const response = await request.delete(`${API_BASE}/users/2`, { headers });
    expect(response.status()).toBe(204);
  });

  // API-06: Register user successfully
  test('API-06: POST /register should register a user successfully', async ({ request }) => {
    const payload = { email: 'eve.holt@reqres.in', password: 'pistol' };
    const response = await request.post(`${API_BASE}/register`, { data: payload, headers });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty('token');
  });

  // API-07 (Negative): Register without password
  test('API-07 [Negative]: POST /register without password should return 400', async ({ request }) => {
    const payload = { email: 'sydney@fife' };
    const response = await request.post(`${API_BASE}/register`, { data: payload, headers });
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body).toHaveProperty('error');
  });

  // API-08 (Negative): Get non-existent user
  test('API-08 [Negative]: GET /users/:id with invalid id should return 404', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users/9999`, { headers });
    expect(response.status()).toBe(404);
  });

  // API-09: Login successfully
  test('API-09: POST /login should return token for valid credentials', async ({ request }) => {
    const payload = { email: 'eve.holt@reqres.in', password: 'cityslicka' };
    const response = await request.post(`${API_BASE}/login`, { data: payload, headers });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty('token');
  });

  // API-10 (Negative): Login without password
  test('API-10 [Negative]: POST /login without password should return 400', async ({ request }) => {
    const payload = { email: 'peter@klaven' };
    const response = await request.post(`${API_BASE}/login`, { data: payload, headers });
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.error).toContain('Missing password');
  });

});
