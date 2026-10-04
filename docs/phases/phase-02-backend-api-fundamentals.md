# Phase 02: Backend API Fundamentals & Express Architecture

## 1. Phase Overview & Purpose

In Phase 2, we build the initial **REST API** using **Node.js, Express, and TypeScript**.

Before introducing a database (PostgreSQL in Phase 3), we focus on mastering how a backend web server actually works:
- Receiving and decoding HTTP requests.
- Understanding the **Route &rarr; Middleware &rarr; Controller &rarr; Service** architectural pattern.
- Parsing query parameters (`?category=electronics`) and path parameters (`/:id`).
- Generating structured HTTP responses with proper status codes (`200 OK`, `400 Bad Request`, `404 Not Found`).

Endpoints built in this phase (using in-memory product data):
- `GET /health` &rarr; Server health and uptime status.
- `GET /api/products` &rarr; List all products (supporting search, category filter, and sorting).
- `GET /api/products/:id` &rarr; Retrieve a single product by its unique ID (or return 404).

---

## 2. The QA Automation Perspective: RestAssured vs Express

As a QA Automation Engineer who has used **RestAssured**, you have written code like this:

```java
// What you write in RestAssured:
given()
    .queryParam("category", "electronics")
    .header("Accept", "application/json")
.when()
    .get("http://localhost:5000/api/products")
.then()
    .statusCode(200)
    .body("size()", greaterThan(0))
    .body("[0].category", equalTo("electronics"));
```

In Phase 2, **you are writing the server that handles that exact request!**

Here is the exact comparison of the client side (RestAssured) versus the server side (Express):

| Client-Side (RestAssured / Playwright Request) | Server-Side (Express & TypeScript) |
| :--- | :--- |
| `.get("/api/products")` | `router.get("/products", getProductsController)` |
| `.queryParam("category", "electronics")` | `const category = req.query.category as string;` |
| `.pathParam("id", "prod-123")` | `const productId = req.params.id;` |
| `.body("{\"name\": \"Mouse\"}")` | `const newProduct = req.body;` (parsed by `express.json()`) |
| `.then().statusCode(200)` | `res.status(200).json(products);` |
| `.then().statusCode(404)` | `res.status(404).json({ error: "Product not found" });` |

---

## 3. The Lifecycle of an HTTP Request in Express

When a browser or API test sends an HTTP request to `http://localhost:5000/api/products/prod-1`:

```text
[ Browser / RestAssured ]
           │
           │  GET /api/products/prod-1
           ▼
[ TCP Port 5000 Listener ]
           │
           ▼
┌─────────────────────────────────────────────────────────────┐
│ Express Application Pipeline                                │
│                                                             │
│ 1. CORS Middleware                                          │
│    Is origin allowed? (http://localhost:5173 -> OK)         │
│           │                                                 │
│ 2. express.json() Middleware                                │
│    Reads raw network chunks, parses JSON body into req.body │
│           │                                                 │
│ 3. Logger Middleware                                        │
│    Logs: [2026-10-05] GET /api/products/prod-1             │
│           │                                                 │
│ 4. Route Matcher                                            │
│    Matches: /api/products/:id                               │
│    Extracts: req.params.id = "prod-1"                       │
│           │                                                 │
│ 5. Controller (product.controller.ts)                       │
│    Reads req.params, validates input                        │
│           │                                                 │
│ 6. Service (product.service.ts)                             │
│    Applies business logic: finds product in data array      │
│           │                                                 │
│ 7. HTTP Response Formatter                                  │
│    Calls res.status(200).json(product)                      │
└─────────────────────────────────────────────────────────────┘
           │
           │  HTTP/1.1 200 OK
           │  Content-Type: application/json
           │  { "id": "prod-1", "name": "Wireless Mouse", ... }
           ▼
[ Browser / RestAssured ]
```

---

## 4. Key Backend Concepts Explained Simply

### 1. What is Middleware?
Middleware is simply a function that sits in the pipeline between receiving the request and sending the response.
It has the signature `(req, res, next) => void`.
- It can inspect or modify `req` (e.g., parse a JSON body or verify a token).
- It can call `next()` to pass control to the next handler in line.
- Or it can immediately end the request and send an error response (e.g., `res.status(401).json({ error: "Unauthorized" })`).

### 2. Routes vs Controllers vs Services
To keep code clean and maintainable, we separate responsibilities:
- **Route (`product.routes.ts`):** Defines the URL path and HTTP method. It points to a controller:
  `router.get("/:id", getProductById);`
- **Controller (`product.controller.ts`):** The HTTP adapter. It reads `req.params`, `req.query`, or `req.body`, calls the service, and decides the HTTP status code and response payload.
- **Service (`product.service.ts`):** The pure business logic. It does not know or care about HTTP `req` or `res` objects. It simply receives parameters, searches the data, and returns results or throws errors. (This makes services easily testable without needing HTTP mocks!)

### 3. What is CORS (Cross-Origin Resource Sharing)?
Security policy enforced by web browsers:
- If a webpage hosted at `http://localhost:5173` tries to make an HTTP request to `http://localhost:5000`, the browser blocks it by default because the port is different (cross-origin).
- The server must respond with a header: `Access-Control-Allow-Origin: http://localhost:5173`.
- The `cors()` middleware in Express handles this automatically.

---

## 5. File Structure for Phase 2

```text
backend/src/
├── config/
│   └── env.ts                    # Validates environment variables (PORT, CORS_ORIGIN)
├── middleware/
│   ├── logger.middleware.ts      # Prints incoming request info
│   └── error.middleware.ts       # Global catch-all error handler
├── modules/
│   └── products/
│       ├── product.types.ts      # TypeScript interfaces (Product, ProductFilter)
│       ├── product.data.ts       # In-memory mock product list (before DB in Phase 3)
│       ├── product.service.ts    # Business logic (filtering, sorting, findById)
│       ├── product.controller.ts # Request/response handling
│       └── product.routes.ts     # Express router definition
├── app.ts                        # Express app setup and middleware registration
└── server.ts                     # Starts HTTP listener on port
```

---

## 6. Verification Plan & QA Checks

### 1. Testing with curl / PowerShell
```powershell
# 1. Health check
curl http://localhost:5000/health

# 2. Get all products
curl http://localhost:5000/api/products

# 3. Filter products by category
curl "http://localhost:5000/api/products?category=electronics"

# 4. Search products
curl "http://localhost:5000/api/products?search=mouse"

# 5. Get product by valid ID (Expect 200)
curl http://localhost:5000/api/products/prod-1

# 6. Get product by invalid ID (Expect 404)
curl http://localhost:5000/api/products/non-existent-id
```

### 2. Automated API Test (Playwright Request API)
We can write a quick TypeScript API test script:
```typescript
import { test, expect } from '@playwright/test';

test('GET /api/products returns 200 and product list', async ({ request }) => {
  const response = await request.get('http://localhost:5000/api/products');
  expect(response.status()).toBe(200);
  const data = await response.json();
  expect(Array.isArray(data)).toBe(true);
  expect(data.length).toBeGreaterThan(0);
});

test('GET /api/products/:id with invalid ID returns 404', async ({ request }) => {
  const response = await request.get('http://localhost:5000/api/products/unknown-999');
  expect(response.status()).toBe(404);
  const error = await response.json();
  expect(error.message).toContain('not found');
});
```

---

## 7. Learning Checkpoint & Self-Test Questions

1. *Why should controllers NOT contain raw database queries or complex calculations?*
   *(Answer: Keeping controllers focused solely on parsing HTTP requests and formatting responses allows the service layer to be reused, tested independently, and migrated to a real database without touching HTTP logic).*
2. *What happens if `next()` is omitted inside an Express middleware?*
   *(Answer: The request will hang indefinitely until the client times out, because Express never gets told to move on to the next handler).*
3. *What is the difference between `req.params` and `req.query`?*
   *(Answer: `req.params` extracts route parameters defined in the path like `/:id`; `req.query` extracts optional key-value pairs following the `?` in the URL like `?search=mouse`).*
