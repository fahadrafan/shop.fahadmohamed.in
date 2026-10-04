# Phase 10: Test Data Strategy & Database Reset Automation

## 1. Phase Overview & Purpose

In Phase 10, we solve one of the biggest challenges in software quality assurance: **Test Data Management and Environment Flakiness**.

If automated tests depend on random pre-existing records in a database:
- Test A modifies a product's price, causing Test B to fail unexpectedly.
- Test C buys out the last stock of an item, breaking Test D.
- Tests cannot be re-run safely without manual database cleanup.

Key solutions established in this phase:
1. **Isolated & Dynamic Test Data Generation:** Generating collision-proof test entities on the fly.
2. **Deterministic Database Seeding:** Automated `seed.ts` script restoring known catalogue baselines.
3. **Playwright Test Fixtures:** Auto-authenticating test users and isolating session states.
4. **Teardown Hooks:** Cleaning up test-created orders and users to prevent database bloat.

---

## 2. The QA Automation Perspective: The "Dirty Database" Anti-Pattern

In QA automation, there are three common anti-patterns that lead to test decay:

| Anti-Pattern | Why it Fails | The Full-Stack Solution |
| :--- | :--- | :--- |
| **Hardcoded User Credentials** (`"testuser@gmail.com"`) | If two parallel tests log in simultaneously or change passwords, tests collide. | Generate unique emails: `user-${Date.now()}@example.com` or use isolated Playwright worker fixtures. |
| **Assuming Specific Product IDs Exist** | If an admin deletes or renames a product, 20 test cases break. | Seed known, immutable test fixture data before test runs via `npm run test:seed`. |
| **Leaving Dirty Data in PostgreSQL** | Repeated test runs create 10,000 dummy orders, slowing down queries. | Use `@afterEach` / `test.afterEach` hooks or dedicated test database schemas that truncate after runs. |

---

## 3. Playwright Custom Fixtures (`fixtures/auth.fixture.ts`)

Instead of making every test manually navigate to `/login` and type an email and password, we use **Playwright Custom Fixtures**:

```typescript
// tests/fixtures/auth.fixture.ts
import { test as base, Page } from '@playwright/test';

type AuthFixtures = {
  authenticatedPage: Page;
  testUser: { id: string; email: string; token: string };
};

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page, request }, use) => {
    // 1. Create a brand new, isolated test user directly via API (takes ~50ms)
    const uniqueEmail = `test-${Date.now()}-${Math.random().toString(36).substring(7)}@test.com`;
    const registerRes = await request.post('http://localhost:5000/api/auth/register', {
      data: {
        name: 'Automated Test User',
        email: uniqueEmail,
        password: 'Password123!',
      },
    });
    const { token, user } = await registerRes.json();

    // 2. Inject auth token into browser localStorage before opening page
    await page.goto('/');
    await page.evaluate((jwt) => {
      localStorage.setItem('auth_token', jwt);
    }, token);

    // 3. Hand the pre-authenticated page to the test
    await use(page);

    // 4. Teardown: Clean up test user & cart after test finishes
    await request.delete(`http://localhost:5000/api/testing/cleanup-user/${user.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },
});
```

### How tests use this fixture:
```typescript
import { test } from '../fixtures/auth.fixture';
import { expect } from '@playwright/test';

test('Authenticated user views empty cart', async ({ authenticatedPage }) => {
  // Page is already logged in as a clean, isolated user!
  await authenticatedPage.goto('/cart');
  await expect(authenticatedPage.getByText(/your cart is empty/i)).toBeVisible();
});
```

---

## 4. Resetting and Seeding the Database

We create a dedicated npm script in `backend/package.json`:
```json
"scripts": {
  "db:reset": "prisma migrate reset --force",
  "db:seed": "tsx prisma/seed.ts"
}
```
- `prisma migrate reset --force`: Drops the database tables, reapplies all migrations from scratch, and automatically executes `prisma/seed.ts`.
- This ensures any developer or CI pipeline can revert the database to a pristine known state in under 5 seconds!

---

## 5. Verification Plan & QA Checks

1. **Parallel Test Run Check:**
   - Execute tests with 4 parallel workers:
     ```powershell
     npx playwright test --workers=4
     ```
   - Verify that all tests pass independently without conflicting on cart items or user accounts.
2. **Seed Determinism:**
   - Run `npm run db:reset` twice in a row.
   - Verify that all 15 baseline products have the exact same IDs, slugs, and prices each time.

---

## 6. Learning Checkpoint & Self-Test Questions

1. *Why is dynamic test data generation preferred over static shared user accounts?*
   *(Answer: Dynamic data ensures test isolation. Parallel tests won't overwrite each other's carts, modify shared passwords, or suffer from order-dependent test failures).*
2. *What is a Playwright fixture and why is it superior to manual `beforeEach` setup?*
   *(Answer: Fixtures are modular, reusable, and self-contained with setup and teardown logic. They run on-demand only for tests that request them and can be shared cleanly across test files).*
