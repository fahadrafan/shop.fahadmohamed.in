# Phase 09: Playwright End-to-End & API Automation Suite

## 1. Phase Overview & Purpose

In Phase 9, you leverage your core expertise in **Playwright + TypeScript** to build a comprehensive, industrial-grade automated test suite covering:
1. **End-to-End (E2E) UI Tests:** Validating the full user journey in real Chromium, Firefox, and WebKit browsers.
2. **REST API Tests:** Ultra-fast API validation using Playwright's native `request` context.
3. **Hybrid API + UI Test Workflows:** Using API requests to instantly seed test users or populate carts before running UI tests (saving 80% execution time).
4. **Comprehensive Negative Test Suite:** Validating boundary conditions, authentication guards, and validation errors.

---

## 2. Test Architecture: Page Object Model (POM)

We structure the test suite with clean separation between test logic and UI selectors:

```text
tests/
├── e2e/
│   ├── pages/
│   │   ├── BasePage.ts           # Shared navigation, toast assertions
│   │   ├── LoginPage.ts          # Locators and actions for login
│   │   ├── RegisterPage.ts       # Registration form interactions
│   │   ├── CataloguePage.ts      # Product grid, filters, search
│   │   ├── ProductDetailPage.ts  # Add to cart, quantity selectors
│   │   ├── CartPage.ts           # Line item verification, quantity changes
│   │   ├── CheckoutPage.ts       # Shipping form, mock payment selection
│   │   └── OrderHistoryPage.ts   # Order receipts and status checks
│   ├── auth.spec.ts              # E2E login/register tests
│   ├── catalogue.spec.ts         # E2E product browsing & search
│   ├── cart.spec.ts              # E2E cart modifications
│   └── checkout.spec.ts          # E2E complete checkout flow
├── api/
│   ├── auth.api.spec.ts          # Register, login, token tests
│   ├── products.api.spec.ts      # Filters, sorting, search API tests
│   ├── cart.api.spec.ts          # Cart CRUD & stock validation tests
│   └── orders.api.spec.ts        # Order creation, atomic rollback tests
├── fixtures/
│   └── testUser.fixture.ts       # Auto-created authenticated test user fixtures
└── playwright.config.ts          # Base URL, browser matrix, reporters
```

---

## 3. Sample Page Object & E2E Test

### Page Object Example (`CartPage.ts`)
```typescript
import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly subtotalText: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.getByTestId('cart-item-row');
    this.subtotalText = page.getByTestId('cart-subtotal');
    this.checkoutButton = page.getByRole('button', { name: /proceed to checkout/i });
  }

  async goto() {
    await this.page.goto('/cart');
  }

  async updateQuantity(productName: string, quantity: number) {
    const row = this.cartItems.filter({ hasText: productName });
    await row.getByRole('spinbutton', { name: /quantity/i }).fill(quantity.toString());
  }

  async removeItem(productName: string) {
    const row = this.cartItems.filter({ hasText: productName });
    await row.getByRole('button', { name: /remove/i }).click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
    await expect(this.page).toHaveURL(/\/checkout/);
  }
}
```

### Full E2E User Journey Test (`checkout.spec.ts`)
```typescript
import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/CataloguePage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';

test.describe('E-Commerce E2E Purchase Flow', () => {
  test('User can browse, add to cart, and place a mock order', async ({ page }) => {
    const catalogue = new CataloguePage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    // 1. Browse catalogue & add item
    await catalogue.goto();
    await catalogue.searchProduct('Wireless Mouse');
    await catalogue.addToCart('Wireless Mouse');

    // 2. Verify in cart
    await cart.goto();
    await expect(cart.cartItems).toHaveCount(1);
    await cart.proceedToCheckout();

    // 3. Fill checkout details
    await checkout.fillDeliveryDetails({
      fullName: 'Fahad Mohamed',
      address: '123 Tech Park Road',
      city: 'Bangalore',
      pinCode: '560001',
      phone: '9876543210',
    });

    await checkout.selectPaymentMethod('MOCK_CARD');
    await checkout.placeOrder();

    // 4. Assert Confirmation
    await expect(page.getByRole('heading', { name: /order confirmed/i })).toBeVisible();
    await expect(page.getByTestId('order-number')).toContainText('ORD-');
  });
});
```

---

## 4. API Testing with Playwright `request` Context

Unlike Selenium, Playwright includes a built-in HTTP client for fast API testing:

```typescript
import { test, expect } from '@playwright/test';

test.describe('Products API', () => {
  test('GET /api/products returns filtered products by category', async ({ request }) => {
    const response = await request.get('/api/products?category=electronics');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.products.length).toBeGreaterThan(0);
    body.products.forEach((p: any) => {
      expect(p.category).toBe('electronics');
    });
  });

  test('POST /api/cart/items rejects unauthenticated requests', async ({ request }) => {
    const response = await request.post('/api/cart/items', {
      data: { productId: 'p1', quantity: 1 },
    });
    expect(response.status()).toBe(401);
  });
});
```

---

## 5. QA Flakiness Prevention Best Practices

1. **Avoid Arbitrary Timeouts:** Never use `page.waitForTimeout(5000)`. Always use auto-waiting locators and web-first assertions (`await expect(locator).toBeVisible()`).
2. **Stable Test Hooks:** Rely on user-visible roles (`getByRole`) and explicit `data-testid` attributes instead of brittle CSS/XPath hierarchies.
3. **Isolated Test State:** Run each test with unique randomized email addresses (`test-${Date.now()}@example.com`) to prevent test cross-contamination.

---

## 6. Verification Plan & Test Execution

Run tests via terminal:
```powershell
# Run all tests headlessly:
npx playwright test

# Run only API tests:
npx playwright test tests/api/

# Run tests in UI mode (Interactive Playwright Inspector):
npx playwright test --ui

# View HTML Test Report:
npx playwright show-report
```

---

## 7. Learning Checkpoint & Self-Test Questions

1. *Why is using API requests to set up test state faster than doing everything via the UI?*
   *(Answer: Logging in or adding 5 items to a cart via UI clicks requires DOM rendering, animations, and network round trips (~10-15s). Doing it via API takes <200ms, making test suites run dramatically faster).*
2. *What is the difference between `page.locator('.btn').click()` and `page.getByRole('button', { name: 'Submit' }).click()`?*
   *(Answer: `getByRole` uses accessibility trees, mirroring how actual users and screen readers perceive elements, ensuring tests are resilient to CSS refactors).*
