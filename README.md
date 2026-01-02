# 🧪 Playwright Automation Framework – Advantage Online Shopping

## 📌 Project Overview

This project is an end-to-end UI automation framework built using **Playwright with JavaScript**, following Page Object Model (POM) best practices.

The framework automates critical user flows of the **Advantage Online Shopping** demo application, including authentication, product selection, checkout, payment, and error handling scenarios.

---

## 🛠 Tech Stack

- Language: JavaScript
- Automation Tool: Playwright
- Test Runner: Playwright Test
- Design Pattern: Page Object Model (POM)
- Reporting: Playwright HTML Report
- Browser: Chromium

---

## 📂 Folder Structure

```
Advantage-Demo/
│
├── pageObjects/
│   ├── HomePage.js
│   ├── LoginPage.js
│   ├── RegisterPage.js
│   ├── ProductPage.js
│   ├── CartPage.js
│   └── PaymentPage.js
│
├── tests/
│   ├── auth.spec.js
│   ├── checkout.spec.js
│   └── smoke.spec.js
│
├── utils/
│   └── testData.json
│
├── playwright.config.js
├── package.json
└── README.md
```

---

## 🧩 Framework Design (POM)

- Each page contains locators and reusable actions
- Test files contain only test logic
- No direct selectors inside test files
- Improves maintainability, readability, and scalability

---

## ✅ Test Scenarios Covered

### 🔐 Authentication

- Create new user account
- Create account with existing username
- Login with valid credentials
- Login with invalid credentials (error handling)
- Logout functionality

### 🛒 Checkout Flow

- Checkout with logged-in user
- Guest checkout redirects to login
- SafePay payment validation

### 🚦 Smoke Test

- Home page loads successfully

---

## 📊 Test Data Management

Test data is externalized using JSON for reusability.

Example:

```json
{
  "url": "https://www.advantageonlineshopping.com",
  "user": {
    "username": "testUser.123",
    "password": "test.User123"
  }
}
```

Note: `baseURL` is configured in `playwright.config.js`, so tests use relative navigation.

---

## ▶️ Installation & Setup

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Install Playwright browsers

```bash
npx playwright install
```

---

## ▶️ Running Tests

### Run all tests

```bash
npx playwright test
```

### Run specific test file

```bash
npx playwright test tests/auth.spec.js
```

### Run in headed mode

```bash
npx playwright test --headed
```

---

## Limitations & Execution Notes

- Test execution is intentionally restricted to **a single worker**
- `fullyParallel` is set to `false`
- This is done to avoid application instability and intermittent failures caused by:
  - High parallel traffic to the demo website
  - Session and state conflicts during authentication and checkout flows
- Parallel execution can be enabled easily by updating `playwright.config.js` once the application supports stable concurrent sessions

## 📄 Test Reports

Open the Playwright HTML report:

```bash
npx playwright show-report
```

---

## 🎯 Why This Framework?

- Clean POM architecture
- Scalable and maintainable
- Handles real-world flaky environments

---

# 🏷 Test Tagging & Selective Execution

This framework uses Playwright test annotations (tags) to organize and selectively execute test suites.

🔖 Available Tags

@smoke – Critical tests validating basic application availability

@regression – Complete end-to-end regression suite

📌 Example Tag Usage

test.describe("Smoke Suite @smoke", () => {
test("Home page loads successfully", async ({ page }) => {
await page.goto("/");
});
});

▶️ Running Tests Using Tags
Run only Smoke tests
-npx playwright test --grep "@smoke"

## 👤 Author

**Mohamed Hassan**  
QA Automation Engineer  
Playwright | JavaScript | POM
