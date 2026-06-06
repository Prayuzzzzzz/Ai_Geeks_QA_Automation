# TEST PLAN – SauceDemo & ReqRes API
**Author:** Prayuj Gamal  
**Date:** June 2025  
**Version:** 1.0

---

## 1. Scope

### In Scope
- UI testing of SauceDemo (https://www.saucedemo.com)
  - Authentication (login/logout)
  - Inventory/product browsing, sorting, filtering
  - Cart management (add/remove items)
  - Checkout flow (form submission, order completion)
- API testing of ReqRes (https://reqres.in)
  - CRUD operations on /users endpoint
  - Authentication via /login and /register

### Out of Scope
- Payment gateway integration (not real)
- Performance/load testing
- Cross-browser testing beyond Chromium

---

## 2. Test Objectives
- Verify core user flows work end-to-end
- Validate negative/edge cases are handled gracefully
- Ensure API endpoints return correct status codes and response bodies
- Validate UI sorting and filtering logic

---

## 3. Test Environment
| Item | Detail |
|------|--------|
| Application | https://www.saucedemo.com |
| API | https://reqres.in/api |
| Browser | Chromium (headless) |
| Framework | Playwright + TypeScript |
| Node Version | v18+ |

---

## 4. Test Cases

### UI Test Cases

| TC ID | Title | Type | Priority |
|-------|-------|------|----------|
| TC-01 | Valid login with standard_user | Positive | High |
| TC-02 | Login with invalid credentials | Negative | High |
| TC-03 | Login with empty form fields | Negative | High |
| TC-04 | Login with locked_out_user | Negative | Medium |
| TC-05 | Logout successfully | Positive | Medium |
| TC-06 | Verify 6 products displayed on inventory page | Positive | High |
| TC-07 | Sort products by price low to high | Positive | Medium |
| TC-08 | Sort products by name A to Z | Positive | Medium |
| TC-09 | Navigate to product detail page | Positive | Medium |
| TC-10 | Add item to cart and verify badge updates | Positive | High |
| TC-11 | Remove item from cart on inventory page | Positive | High |
| TC-12 | Verify cart shows correct items | Positive | High |
| TC-13 | Remove item from cart page | Positive | Medium |
| TC-14 | Complete full checkout flow | Positive | High |
| TC-15 | Submit empty checkout form | Negative | High |

### API Test Cases

| TC ID | Title | Method | Endpoint | Type |
|-------|-------|--------|----------|------|
| API-01 | Get list of users | GET | /users | Positive |
| API-02 | Get single user by ID | GET | /users/2 | Positive |
| API-03 | Create a new user | POST | /users | Positive |
| API-04 | Update user details | PUT | /users/2 | Positive |
| API-05 | Delete a user | DELETE | /users/2 | Positive |
| API-06 | Register user successfully | POST | /register | Positive |
| API-07 | Register without password (400) | POST | /register | Negative |
| API-08 | Get non-existent user (404) | GET | /users/9999 | Negative |
| API-09 | Login with valid credentials | POST | /login | Positive |
| API-10 | Login without password (400) | POST | /login | Negative |

---

## 5. Edge Cases
- Empty username and password on login form
- Locked out user trying to login
- Submitting checkout form with missing required fields
- API call with non-existent user ID (9999)
- API registration/login without required fields
- Cart badge visibility after removing all items
- Product sort order correctness (numeric and alphabetical)

---

## 6. Risks & Assumptions

| Risk | Impact | Mitigation |
|------|--------|------------|
| SauceDemo site downtime | High | Retry on failure, use retries config |
| ReqRes API rate limiting | Medium | Tests are lightweight, minimal calls |
| Flaky UI selectors | Medium | Using data-test attributes for stability |
| Async timing issues | Low | Playwright auto-waits, no hard waits used |

---

## 7. Entry & Exit Criteria

**Entry Criteria:**
- Application accessible at target URL
- Node.js and Playwright installed
- .env configured

**Exit Criteria:**
- All High priority test cases pass
- No critical/blocker defects open
- HTML report generated with screenshots
