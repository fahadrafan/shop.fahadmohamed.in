# Full-Stack Learning Roadmap: Master Index & QA-to-Dev Bridge

Welcome to the comprehensive phase-by-phase learning documentation for **Faha's Mock E-Commerce Platform** (`shop.fahadmohamed.in`).

This curriculum is structured specifically for a **QA Automation Engineer** experienced in **Java, Selenium, Playwright, and RestAssured**, who has foundational frontend/API testing knowledge but wants to master **Node.js, Express, PostgreSQL, Prisma ORM, Full-Stack TypeScript, and Cloud Deployment**.

---

## 🗺️ Curriculum Phase Map

| Phase | Phase Name | Primary Focus | Key QA / Dev Concepts |
| :--- | :--- | :--- | :--- |
| **[Phase 00](./phase-00-project-setup.md)** | **Project Setup & Scaffolding** | Monorepo structure, Node 20 LTS, Vite, TypeScript | Environment variables, dev servers vs builds, compiler checks |
| **[Phase 01](./phase-01-frontend-shell.md)** | **Frontend UI Shell** | React components, CSS, UI routing, mock UI states | Component lifecycle, state vs props, locators & UI contracts |
| **[Phase 02](./phase-02-backend-api-fundamentals.md)** | **Backend API Fundamentals** | Express server, REST endpoints, HTTP protocol | Route &rarr; Middleware &rarr; Controller &rarr; Service; RestAssured mirror |
| **[Phase 03](./phase-03-database-postgresql-prisma.md)** | **PostgreSQL & Prisma ORM** | Relational data, schemas, migrations, seed scripts | Tables, Primary/Foreign keys, ORM vs raw SQL, DB queries |
| **[Phase 04](./phase-04-authentication-security.md)** | **Authentication & Security** | User registration, login, bcrypt, JWT tokens, auth guards | Password hashing, stateless tokens, auth headers, 401 vs 403 |
| **[Phase 05](./phase-05-products-catalogue.md)** | **Products Catalogue & Querying** | Filtering, searching, sorting, pagination | Query params, DB filtering, UI loading/error/empty states |
| **[Phase 06](./phase-06-cart-management.md)** | **Cart System & User State** | Stateful user carts, CRUD operations, cart recalculation | User-scoped records, data integrity, client vs server authority |
| **[Phase 07](./phase-07-checkout-orders-transactions.md)** | **Checkout, Orders & DB Transactions** | Server-authoritative totals, snapshotting, ACID transactions | Database transactions, rollback on failure, price tampering defense |
| **[Phase 08](./phase-08-error-handling-resilience.md)** | **Error Handling & API Resilience** | HTTP status codes, centralized error middleware, UI toasts | 400 vs 401 vs 403 vs 404 vs 409 vs 500, graceful UI degradation |
| **[Phase 09](./phase-09-playwright-automation-suite.md)** | **API Testing Suite & Postman Collection** | Guided Postman manual API testing & verification (Playwright skipped per 4yr exp) | Postman collections, environments, positive/negative assertions, schema validation |
| **[Phase 10](./phase-10-test-data-strategy.md)** | **Test Data Strategy & DB Reset** | Predictable test environments, seed scripts, cleanup hooks | Isolated test execution, DB teardown, flakiness prevention |
| **[Phase 11](./phase-11-ci-cd-github-actions.md)** | **CI/CD Pipeline with GitHub Actions** | Continuous integration, automated test gating, build checks | Pipeline YAML, linting, headless test runs, test report artifacts |
| **[Phase 12](./phase-12-cloud-deployment.md)** | **Cloud Deployment & Subdomains** | Render (Static & Web), Supabase PostgreSQL, GoDaddy DNS | DNS records, SSL/TLS, CORS policies, production environment variables |

---

## 🌉 The QA-to-Full-Stack Mental Bridge

As an automation engineer, you have interacted with web applications from the **outside in** (driving browsers via Selenium/Playwright or firing HTTP requests via RestAssured). Building the backend requires thinking from the **inside out**.

Here is how common QA automation concepts map to full-stack backend development:

| What you do in QA Automation | What happens on the Backend / Database | Full-Stack Concept |
| :--- | :--- | :--- |
| `given().header("Authorization", token)...` in RestAssured | Express middleware intercepts incoming request, decodes token, extracts user ID | **Authentication Middleware** |
| `body(matchesJsonSchema(...))` | Zod validator inspects incoming request body before controller logic executes | **Request Schema Validation** |
| Checking HTTP status code `200`, `400`, `404`, `500` | Express controller calls `res.status(404).json({ error: "Product not found" })` | **HTTP Response Generation** |
| Asserting DB record in `@AfterTest` | Database transaction commits or rolls back; Prisma executes SQL `INSERT/UPDATE` | **Persistence & Transactions** |
| Page Object Model (`loginPage.login(u, p)`) | React form components submit payloads to API services; UI updates on state changes | **Unidirectional Data Flow** |
| Test environment variables (`baseUrl`, `dbUrl`) | `.env` files parsed by `dotenv` and loaded into `process.env` at boot | **Environment Configuration** |

---

## 💡 How to Use These Phase Guides

1. **Before Starting a Phase:** Read the phase document to understand *What*, *Why*, and *How*. Focus especially on the QA analogies and database explanations.
2. **During Implementation:** Pair with Antigravity. Inspect files, check logs, run manual verification curls/browser checks.
3. **After Completion:** Review the **Learning Checkpoint** questions at the end of each document to ensure you can explain the flow in your own words.
