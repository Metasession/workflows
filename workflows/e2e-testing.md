---
description: Write and run end-to-end tests for critical user flows using Playwright
---

# End-to-End Testing Workflow

This workflow guides you through writing and running comprehensive E2E tests for critical user flows using Playwright, ensuring application reliability and user experience quality.

## Prerequisites

- Playwright installed and configured
- Access to the codebase
- Understanding of critical user flows
- Test environment available

---

## Step 1: Identify Critical Flows

### 1.1 Priority Matrix

| Priority | Flow Type | Example |
|----------|-----------|---------|
| P0 | Revenue-critical | Checkout, payment |
| P0 | Auth flows | Login, signup, password reset |
| P1 | Core features | Job application, candidate management |
| P1 | Data integrity | CRUD operations |
| P2 | User experience | Search, filters, navigation |
| P3 | Edge cases | Error handling, empty states |

### 1.2 Define Test Scenarios

For each critical flow, identify:
- **Happy path**: Normal successful flow
- **Error paths**: What can go wrong
- **Edge cases**: Boundary conditions
- **Accessibility**: Keyboard navigation, screen readers

---

## Step 2: Set Up Test Environment

### 2.1 Playwright Configuration

```typescript
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results/results.json' }]
  ],
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 5'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 12'] } },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

### 2.2 Test Utilities

```typescript
// e2e/utils/test-helpers.ts
import { Page, expect } from '@playwright/test';

export async function login(page: Page, email: string, password: string) {
  await page.goto('/auth/login');
  await page.fill('[data-testid="email-input"]', email);
  await page.fill('[data-testid="password-input"]', password);
  await page.click('[data-testid="login-button"]');
  await expect(page).toHaveURL(/\/dashboard|\/admin/);
}

export async function logout(page: Page) {
  await page.click('[data-testid="user-menu"]');
  await page.click('[data-testid="logout-button"]');
  await expect(page).toHaveURL('/auth/login');
}

export async function waitForToast(page: Page, message: string) {
  await expect(page.locator('[data-testid="toast"]')).toContainText(message);
}
```

### 2.3 Test Fixtures

```typescript
// e2e/fixtures/auth.fixture.ts
import { test as base } from '@playwright/test';
import { login } from '../utils/test-helpers';

type AuthFixtures = {
  authenticatedPage: Page;
  adminPage: Page;
};

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page }, use) => {
    await login(page, process.env.TEST_USER_EMAIL!, process.env.TEST_USER_PASSWORD!);
    await use(page);
  },
  adminPage: async ({ page }, use) => {
    await login(page, process.env.TEST_ADMIN_EMAIL!, process.env.TEST_ADMIN_PASSWORD!);
    await use(page);
  },
});

export { expect } from '@playwright/test';
```

---

## Step 3: Write E2E Tests

### 3.1 Authentication Flow

```typescript
// e2e/auth/login.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test.describe('Login', () => {
    test('should login with valid credentials', async ({ page }) => {
      await page.goto('/auth/login');
      
      await page.fill('[data-testid="email-input"]', 'test@example.com');
      await page.fill('[data-testid="password-input"]', 'password123');
      await page.click('[data-testid="login-button"]');
      
      await expect(page).toHaveURL('/dashboard');
      await expect(page.locator('[data-testid="user-menu"]')).toBeVisible();
    });

    test('should show error for invalid credentials', async ({ page }) => {
      await page.goto('/auth/login');
      
      await page.fill('[data-testid="email-input"]', 'wrong@example.com');
      await page.fill('[data-testid="password-input"]', 'wrongpassword');
      await page.click('[data-testid="login-button"]');
      
      await expect(page.locator('[data-testid="error-message"]')).toContainText('Invalid credentials');
      await expect(page).toHaveURL('/auth/login');
    });

    test('should validate required fields', async ({ page }) => {
      await page.goto('/auth/login');
      await page.click('[data-testid="login-button"]');
      
      await expect(page.locator('[data-testid="email-error"]')).toBeVisible();
      await expect(page.locator('[data-testid="password-error"]')).toBeVisible();
    });
  });

  test.describe('Logout', () => {
    test('should logout successfully', async ({ page }) => {
      // Login first
      await page.goto('/auth/login');
      await page.fill('[data-testid="email-input"]', 'test@example.com');
      await page.fill('[data-testid="password-input"]', 'password123');
      await page.click('[data-testid="login-button"]');
      await expect(page).toHaveURL('/dashboard');
      
      // Logout
      await page.click('[data-testid="user-menu"]');
      await page.click('[data-testid="logout-button"]');
      
      await expect(page).toHaveURL('/auth/login');
    });
  });
});
```

### 3.2 CRUD Operations

```typescript
// e2e/jobs/job-management.spec.ts
import { test, expect } from '../fixtures/auth.fixture';

test.describe('Job Management', () => {
  test('should create a new job', async ({ adminPage }) => {
    await adminPage.goto('/admin/jobs');
    await adminPage.click('[data-testid="create-job-button"]');
    
    // Fill form
    await adminPage.fill('[data-testid="job-title"]', 'Senior Developer');
    await adminPage.fill('[data-testid="job-company"]', 'Test Company');
    await adminPage.fill('[data-testid="job-location"]', 'Remote');
    await adminPage.selectOption('[data-testid="job-type"]', 'full-time');
    await adminPage.fill('[data-testid="job-description"]', 'Job description here...');
    
    // Submit
    await adminPage.click('[data-testid="submit-job"]');
    
    // Verify
    await expect(adminPage.locator('[data-testid="toast"]')).toContainText('Job created');
    await expect(adminPage.locator('text=Senior Developer')).toBeVisible();
  });

  test('should edit an existing job', async ({ adminPage }) => {
    await adminPage.goto('/admin/jobs');
    
    // Click edit on first job
    await adminPage.click('[data-testid="job-card"]:first-child [data-testid="edit-button"]');
    
    // Update title
    await adminPage.fill('[data-testid="job-title"]', 'Updated Title');
    await adminPage.click('[data-testid="submit-job"]');
    
    // Verify
    await expect(adminPage.locator('[data-testid="toast"]')).toContainText('Job updated');
    await expect(adminPage.locator('text=Updated Title')).toBeVisible();
  });

  test('should delete a job', async ({ adminPage }) => {
    await adminPage.goto('/admin/jobs');
    
    // Get job count before
    const countBefore = await adminPage.locator('[data-testid="job-card"]').count();
    
    // Delete first job
    await adminPage.click('[data-testid="job-card"]:first-child [data-testid="delete-button"]');
    await adminPage.click('[data-testid="confirm-delete"]');
    
    // Verify
    await expect(adminPage.locator('[data-testid="toast"]')).toContainText('Job deleted');
    await expect(adminPage.locator('[data-testid="job-card"]')).toHaveCount(countBefore - 1);
  });
});
```

### 3.3 Form Submission Flow

```typescript
// e2e/applications/apply.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Job Application', () => {
  test('should submit application successfully', async ({ page }) => {
    await page.goto('/jobs/senior-developer-test-company');
    await page.click('[data-testid="apply-button"]');
    
    // Fill application form
    await page.fill('[data-testid="first-name"]', 'John');
    await page.fill('[data-testid="last-name"]', 'Doe');
    await page.fill('[data-testid="email"]', 'john.doe@example.com');
    await page.fill('[data-testid="phone"]', '+1234567890');
    
    // Upload resume
    await page.setInputFiles('[data-testid="resume-upload"]', 'e2e/fixtures/test-resume.pdf');
    
    // Accept terms
    await page.check('[data-testid="consent-checkbox"]');
    
    // Submit
    await page.click('[data-testid="submit-application"]');
    
    // Verify success
    await expect(page.locator('[data-testid="success-message"]')).toContainText('Application submitted');
  });

  test('should validate required fields', async ({ page }) => {
    await page.goto('/jobs/senior-developer-test-company');
    await page.click('[data-testid="apply-button"]');
    await page.click('[data-testid="submit-application"]');
    
    // Check validation errors
    await expect(page.locator('[data-testid="first-name-error"]')).toBeVisible();
    await expect(page.locator('[data-testid="email-error"]')).toBeVisible();
    await expect(page.locator('[data-testid="consent-error"]')).toBeVisible();
  });
});
```

### 3.4 Accessibility Tests

```typescript
// e2e/accessibility/a11y.spec.ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility', () => {
  test('login page should have no accessibility violations', async ({ page }) => {
    await page.goto('/auth/login');
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('should be navigable by keyboard', async ({ page }) => {
    await page.goto('/auth/login');
    
    // Tab through form
    await page.keyboard.press('Tab');
    await expect(page.locator('[data-testid="email-input"]')).toBeFocused();
    
    await page.keyboard.press('Tab');
    await expect(page.locator('[data-testid="password-input"]')).toBeFocused();
    
    await page.keyboard.press('Tab');
    await expect(page.locator('[data-testid="login-button"]')).toBeFocused();
    
    // Submit with Enter
    await page.keyboard.press('Enter');
  });

  test('should have proper focus indicators', async ({ page }) => {
    await page.goto('/auth/login');
    
    await page.keyboard.press('Tab');
    const focusedElement = page.locator('[data-testid="email-input"]');
    
    // Check focus ring is visible
    const outline = await focusedElement.evaluate(el => 
      window.getComputedStyle(el).outline || window.getComputedStyle(el).boxShadow
    );
    expect(outline).not.toBe('none');
  });
});
```

---

## Step 4: Run E2E Tests

### 4.1 Run All Tests

// turbo
```bash
npx playwright test
```

### 4.2 Run Specific Test File

// turbo
```bash
npx playwright test e2e/auth/login.spec.ts
```

### 4.3 Run with UI Mode

```bash
npx playwright test --ui
```

### 4.4 Run in Debug Mode

```bash
npx playwright test --debug
```

### 4.5 View Report

// turbo
```bash
npx playwright show-report
```

---

## Step 5: CI Integration

### 5.1 GitHub Actions

```yaml
# .github/workflows/e2e.yml
name: E2E Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Install Playwright browsers
        run: npx playwright install --with-deps
      
      - name: Run E2E tests
        run: npx playwright test
        env:
          BASE_URL: ${{ secrets.TEST_BASE_URL }}
          TEST_USER_EMAIL: ${{ secrets.TEST_USER_EMAIL }}
          TEST_USER_PASSWORD: ${{ secrets.TEST_USER_PASSWORD }}
      
      - name: Upload test results
        uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30
```

---

## Step 6: Test Data Management

### 6.1 Seed Test Data

```typescript
// e2e/utils/seed-data.ts
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function seedTestData() {
  // Create test job
  const { data: job } = await supabase
    .from('jobs')
    .insert({
      title: 'E2E Test Job',
      company: 'Test Company',
      location: 'Remote',
      type: 'full-time',
      is_active: true
    })
    .select()
    .single();

  return { job };
}

export async function cleanupTestData() {
  await supabase.from('jobs').delete().eq('company', 'Test Company');
  await supabase.from('applications').delete().eq('email', 'e2e-test@example.com');
}
```

### 6.2 Global Setup/Teardown

```typescript
// e2e/global-setup.ts
import { seedTestData } from './utils/seed-data';

async function globalSetup() {
  await seedTestData();
}

export default globalSetup;

// e2e/global-teardown.ts
import { cleanupTestData } from './utils/seed-data';

async function globalTeardown() {
  await cleanupTestData();
}

export default globalTeardown;
```

---

## Step 7: Best Practices

### 7.1 Test Organization

```
e2e/
├── fixtures/           # Test fixtures and auth helpers
├── utils/              # Shared utilities
├── auth/               # Authentication tests
├── jobs/               # Job-related tests
├── applications/       # Application tests
├── admin/              # Admin panel tests
├── accessibility/      # A11y tests
└── global-setup.ts     # Global setup
```

### 7.2 Selectors Strategy

```typescript
// Prefer data-testid attributes
await page.click('[data-testid="submit-button"]');

// Fallback to role-based selectors
await page.click('button[type="submit"]');

// Use text for user-visible content
await page.click('text=Submit Application');

// Avoid fragile selectors
// ❌ await page.click('.btn-primary.mt-4.px-6');
```

### 7.3 Wait Strategies

```typescript
// Wait for navigation
await page.waitForURL('/dashboard');

// Wait for element
await page.waitForSelector('[data-testid="loading"]', { state: 'hidden' });

// Wait for network idle
await page.waitForLoadState('networkidle');

// Wait for specific response
await page.waitForResponse(resp => resp.url().includes('/api/jobs'));
```

---

## Quick Reference

```bash
# Install Playwright
npm init playwright@latest

# Run all tests
npx playwright test

# Run specific test
npx playwright test e2e/auth/login.spec.ts

# Run with UI
npx playwright test --ui

# Debug mode
npx playwright test --debug

# Generate tests (codegen)
npx playwright codegen http://localhost:3000

# View report
npx playwright show-report

# Update snapshots
npx playwright test --update-snapshots
```

---

## E2E Test Checklist

```markdown
## Critical Flows Covered
- [ ] Login/Logout
- [ ] Signup/Registration
- [ ] Password reset
- [ ] Core CRUD operations
- [ ] Form submissions
- [ ] File uploads
- [ ] Search and filters
- [ ] Pagination
- [ ] Error handling
- [ ] Empty states

## Cross-Browser
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Mobile Chrome
- [ ] Mobile Safari

## Accessibility
- [ ] Keyboard navigation
- [ ] Screen reader compatibility
- [ ] Focus management
- [ ] Color contrast

## Performance
- [ ] Page load times
- [ ] API response times
- [ ] No memory leaks
```
