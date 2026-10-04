# Phase 08: Error Handling, API Resilience & HTTP Status Codes

## 1. Phase Overview & Purpose

In Phase 8, we harden the entire full-stack application by implementing **robust, centralized error handling** across both the backend and frontend:
- Standardized error response contract (`{ error: string, code?: string, details?: any }`).
- Express Centralized **Error-Handling Middleware**.
- Custom `AppError` exception class.
- Distinguishing **Operational Errors** (client mistakes) from **Programmer Bugs** (500 crashes).
- Preventing sensitive stack trace leakage in production.
- Frontend Toast notifications and React **Error Boundaries**.

---

## 2. The QA Automation Perspective: The Negative Test Matrix

As a QA Automation Engineer, you know that **happy path testing is only 30% of the job**. The true quality of an application is measured by how gracefully it handles bad input, network timeouts, and unauthorized actions.

Here is the exact HTTP Status Code contract that our API will strictly enforce and that automated tests will validate:

| HTTP Status | Name | Typical Trigger in E-Commerce | Example API Response |
| :--- | :--- | :--- | :--- |
| **`400`** | **Bad Request** | Missing required fields, invalid JSON syntax, malformed parameters | `{"error": "Validation failed", "details": ["Email is required"]}` |
| **`401`** | **Unauthorized** | Missing or expired JWT token | `{"error": "Authentication token missing or invalid"}` |
| **`403`** | **Forbidden** | User attempting to view another user's order | `{"error": "You do not have permission to access this resource"}` |
| **`404`** | **Not Found** | Product or order ID doesn't exist | `{"error": "Product with ID prod-99 not found"}` |
| **`409`** | **Conflict** | Duplicate registration email; insufficient stock during checkout | `{"error": "Email is already registered"}` |
| **`422`** | **Unprocessable** | Valid format, but fails semantic rules (e.g. coupon expired) | `{"error": "Coupon code cannot be applied to sale items"}` |
| **`500`** | **Internal Server Error** | Unexpected unhandled exception (DB disconnect, null pointer) | `{"error": "An unexpected error occurred. Please try again later."}` |

---

## 3. Centralized Backend Error Middleware in Express

In Express, an error-handling middleware is uniquely identified by having **4 arguments** instead of 3:
`(err: any, req: Request, res: Response, next: NextFunction)`

When any controller or service calls `next(err)` or throws an error inside an async handler, Express skips all standard routes and jumps directly to this middleware.

```typescript
// backend/src/middleware/error.middleware.ts
import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public isOperational: boolean = true
  ) {
    super(message);
    Object.setPrototypeOf(this, new AppError.prototype.constructor);
  }
}

export function globalErrorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  // 1. Handle Zod Schema Validation Errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: 'Validation Error',
      details: err.errors.map((e) => ({ field: e.path.join('.'), message: e.message })),
    });
  }

  // 2. Handle Known Operational Errors
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: err.message,
    });
  }

  // 3. Handle Unexpected System / DB Errors (500)
  console.error('[UNHANDLED ERROR] 💥:', err);

  const isProduction = process.env.NODE_ENV === 'production';
  return res.status(500).json({
    error: 'Internal Server Error',
    // NEVER leak stack traces or internal DB error logs to clients in production!
    message: isProduction ? 'Something went wrong on our end' : err.message,
    stack: isProduction ? undefined : err.stack,
  });
}
```

---

## 4. Frontend Resilience: Toasts & Error Boundaries

1. **API Error Toasts:**
   - When a fetch request returns status &ge; 400, our API client parses the `{ error }` payload and triggers an unobtrusive toast notification (e.g., "Insufficient stock for Wireless Mouse").
2. **React Error Boundaries:**
   - If a React component throws a rendering error (e.g., trying to access `user.profile.name` when `profile` is undefined), a standard React app shows a blank white screen.
   - An **Error Boundary** catches the crash and displays a fallback UI:
     `"Oops! Something went wrong loading this section. [Reload Page]"`

---

## 5. Verification Plan & QA Checks

### Negative Test Suite Checklist
- [ ] Send `POST /api/auth/register` with empty body &rarr; `400 Bad Request` with Zod validation details.
- [ ] Send `POST /api/auth/register` with invalid email format `not-an-email` &rarr; `400 Bad Request`.
- [ ] Send `POST /api/cart/items` without Bearer token &rarr; `401 Unauthorized`.
- [ ] Send `GET /api/orders/non-existent-id` &rarr; `404 Not Found`.
- [ ] Trigger deliberate database disconnection &rarr; Verify API returns `500 Internal Server Error` with generic message, no database password or table schema exposed in response.

---

## 6. Learning Checkpoint & Self-Test Questions

1. *Why should production APIs never return raw database error messages or stack traces?*
   *(Answer: Stack traces and raw DB errors reveal internal file paths, table structures, and software versions, which attackers can exploit to identify known vulnerabilities).*
2. *How does Express know a function is an error-handling middleware?*
   *(Answer: By its function signature having exactly 4 arguments: `(err, req, res, next)`).*
3. *What is the difference between an operational error and a programming bug?*
   *(Answer: Operational errors are predictable real-world events (user enters wrong password, item out of stock) that must be handled gracefully with 4xx codes. Programming bugs are unintended code defects (null pointer, syntax error) that result in 500 errors and require developer fixes).*
