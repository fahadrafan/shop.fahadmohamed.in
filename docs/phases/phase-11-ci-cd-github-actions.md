# Phase 11: CI/CD Automation with GitHub Actions

## 1. Phase Overview & Purpose

In Phase 11, we construct an automated **Continuous Integration (CI) Pipeline** using **GitHub Actions**.

Whenever code is pushed to GitHub or a Pull Request is opened:
1. A fresh cloud virtual machine (Ubuntu runner) is spun up.
2. Dependencies are cleanly installed.
3. TypeScript typechecking verifies that no compile errors exist.
4. Production build is tested for both frontend and backend.
5. Automated Playwright UI and API tests are executed in headless Chromium.
6. Test reports and failure traces are uploaded as downloadable CI artifacts.

---

## 2. The QA Automation Perspective: The CI Test Gate

In modern engineering teams, QA Automation does not run manually on someone's laptop. It runs automatically in CI as a **Quality Gate**:
- If any test fails, the Pull Request is blocked from merging.
- If TypeScript finds a type mismatch, the build fails immediately.
- This prevents regressions from ever reaching production.

---

## 3. GitHub Actions Pipeline Specification (`.github/workflows/ci.yml`)

```yaml
name: CI Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  validate-and-test:
    name: Build, Lint & Automated Tests
    runs-on: ubuntu-latest
    timeout-minutes: 20

    steps:
      - name: Checkout Source Code
        uses: actions/checkout@v4

      - name: Setup Node.js 20 LTS
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      # Backend Pipeline
      - name: Install Backend Dependencies
        working-directory: ./backend
        run: npm ci

      - name: Typecheck & Build Backend
        working-directory: ./backend
        run: npm run build

      # Frontend Pipeline
      - name: Install Frontend Dependencies
        working-directory: ./frontend
        run: npm ci

      - name: Typecheck & Build Frontend
        working-directory: ./frontend
        run: npm run build

      # Playwright Automation Pipeline
      - name: Install Test Dependencies
        working-directory: ./tests
        run: npm ci

      - name: Install Playwright Browsers
        working-directory: ./tests
        run: npx playwright install --with-deps chromium

      - name: Start Backend & Frontend in Background
        run: |
          npm --prefix backend run dev &
          npm --prefix frontend run dev &
          npx wait-on http://localhost:5000/health http://localhost:5173

      - name: Execute Playwright E2E & API Tests
        working-directory: ./tests
        run: npx playwright test

      - name: Upload Playwright Test Report
        uses: actions/upload-artifact@v4
        if: always() # Upload report even if tests failed!
        with:
          name: playwright-html-report
          path: tests/playwright-report/
          retention-days: 14
```

---

## 4. Key CI/CD Concepts Explained Simply

### 1. `npm install` vs `npm ci`
- `npm install`: Updates `package-lock.json` if dependencies allow newer versions.
- `npm ci` (Clean Install): Designed specifically for CI/CD servers. It strictly enforces the exact dependency versions locked in `package-lock.json` and deletes any existing `node_modules` first, ensuring identical builds every time.

### 2. Caching
Downloading dependencies and browser binaries on every push takes minutes. Using `cache: 'npm'` allows GitHub Actions to store downloaded packages between runs, reducing execution time from 5 minutes to under 60 seconds.

### 3. Artifact Uploads (`if: always()`)
When a test fails in headless CI, you cannot look at a screen. The `actions/upload-artifact` step packages the Playwright HTML report (including failure screenshots, network logs, and video recordings) so you can download and inspect it in your local browser.

---

## 5. Verification Plan & QA Checks

1. **Local Pipeline Dry Run:**
   - Run `npm run build` in both `frontend` and `backend` locally to ensure no compiler errors before pushing.
2. **GitHub Actions Execution:**
   - Push a test commit to a feature branch on GitHub.
   - Open GitHub repository &rarr; Actions tab.
   - Verify all jobs execute and turn green (Passed).
3. **Deliberate Failure Test:**
   - Create a branch with an intentional assertion failure.
   - Push to GitHub.
   - Verify GitHub Actions turns red (Failed) and the downloadable HTML report captures the exact line of failure.

---

## 6. Learning Checkpoint & Self-Test Questions

1. *Why should `actions/upload-artifact` have `if: always()`?*
   *(Answer: By default, GitHub Actions stops on the first failure. `if: always()` guarantees the test report is uploaded even when a test fails, which is when the report is most needed).*
2. *Why do we use `npm ci` instead of `npm install` in CI/CD pipelines?*
   *(Answer: `npm ci` provides deterministic, repeatable installs strictly from `package-lock.json`, preventing accidental dependency updates from destabilizing the build).*
