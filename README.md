# Playwright Automation Framework
**Author:** Prayuj Gamal  
**Role:** QA Automation Engineer Task  
**Target App:** [SauceDemo](https://www.saucedemo.com) + [ReqRes API](https://reqres.in)

---

## Tech Stack
- **Playwright** – Test runner & browser automation
- **TypeScript** – Strongly typed test code
- **Page Object Model (POM)** – Maintainable UI abstraction
- **GitHub Actions** – CI/CD pipeline

---

## Project Structure
```
├── pages/              # Page Object Model classes
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/              # Test specs
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   ├── checkout.spec.ts
│   └── api.spec.ts
├── fixtures/           # Custom Playwright fixtures
│   └── index.ts
├── utils/              # Helpers and test data
│   └── helpers.ts
├── .github/workflows/  # CI/CD
│   └── playwright.yml
├── .env                # Environment variables
├── playwright.config.ts
├── TEST_PLAN.md
└── README.md
```

---

## Setup Instructions

### Prerequisites
- Node.js v18+
- npm v9+

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd playwright-project

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium
```

### Environment Configuration
Create a `.env` file in the root (already included):
```env
BASE_URL=https://www.saucedemo.com
VALID_USERNAME=standard_user
VALID_PASSWORD=secret_sauce
LOCKED_USERNAME=locked_out_user
API_BASE_URL=https://reqres.in/api
```

---

## Running Tests

```bash
# Run all tests
npx playwright test

# Run specific test file
npx playwright test tests/login.spec.ts

# Run UI tests only
npx playwright test tests/login.spec.ts tests/inventory.spec.ts tests/checkout.spec.ts

# Run API tests only
npx playwright test tests/api.spec.ts

# Run with headed browser
npx playwright test --headed

# Run with specific workers
npx playwright test --workers=2
```

---

## Reports

```bash
# Generate and open HTML report
npx playwright show-report
```

Report is saved to `playwright-report/` folder.  
Screenshots on failure are saved to `test-results/`.  
Trace viewer enabled on first retry.

---

## Test Coverage

| Category | Count |
|----------|-------|
| UI Tests | 15 |
| API Tests | 10 |
| Negative Tests | 6 |
| **Total** | **25** |

---

## CI/CD
Tests run automatically on every push/PR via GitHub Actions.  
HTML report is uploaded as an artifact after each run.
