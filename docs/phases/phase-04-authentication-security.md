# Phase 04: Authentication & Security Fundamentals

## 1. Phase Overview & Purpose

In Phase 4, we build the complete **Authentication & User Management System**:
- User Registration (`POST /api/auth/register`).
- User Login (`POST /api/auth/login`).
- Session / Token Verification (`GET /api/auth/me`).
- User Logout (`POST /api/auth/logout`).
- Secure Password Hashing using `bcrypt`.
- Stateless token management with **JSON Web Tokens (JWT)**.
- Express **Authentication Middleware** to protect private API routes.
- Connecting React login and registration forms to the live backend API.

---

## 2. The QA Automation Perspective: Auth in RestAssured vs Full-Stack

In RestAssured or API automation, you have likely tested authenticated endpoints using this pattern:

```java
// 1. You log in to obtain a bearer token:
String token = given()
    .body("{\"email\":\"test@example.com\",\"password\":\"Pass123!\"}")
    .contentType("application/json")
.when()
    .post("/api/auth/login")
.then()
    .extract().path("token");

// 2. You pass that token in subsequent requests:
given()
    .header("Authorization", "Bearer " + token)
.when()
    .get("/api/cart")
.then()
    .statusCode(200);
```

In Phase 4, **you will implement both sides of this exchange!**
- The backend login endpoint that generates and signs the token.
- The backend authentication middleware that verifies `Bearer <token>` on every protected request.
- The frontend React client that stores the token and automatically attaches it to fetch requests.

---

## 3. Core Security Principles Explained Simply

### 1. Why We Never Store Plaintext Passwords (Hashing vs Encryption)
- **Encryption is two-way:** If you encrypt something with a key, anyone with that key can decrypt it back to the original text. If a database is breached, the attacker can decrypt all user passwords.
- **Hashing is strictly one-way:** A cryptographic hash function takes a password and computes an irreversible mathematical digest:
  - `"Password123!"` &rarr; `$2a$10$e7Kq...a9G9hV...`
  - It is computationally impossible to reverse the hash back to `"Password123!"`.
- **How Login Works with Hashing:**
  When a user logs in, the backend hashes the incoming password using the exact same algorithm and compares the resulting hash against the stored hash in the database (`bcrypt.compare()`). If they match, the password is correct!
- **What is a "Salt"?**
  `bcrypt` automatically adds a random string of characters (salt) to each password before hashing it. This ensures that even if two users have the identical password `"Password123!"`, their database hash strings look completely different, preventing rainbow table attacks.

### 2. How JWT (JSON Web Tokens) Work
A JWT is a compact, URL-safe string composed of three base64-encoded parts separated by dots (`header.payload.signature`):
```text
eyJhbGciOi... . eyJ1c2VySWQiOiJ1c2VyLTEyMyIs... . w5qZ8...
(Header)        (Payload - user ID)               (Cryptographic Signature)
```
- **The Signature:** The server signs the token using a private secret (`JWT_SECRET`) known only to the backend.
- **Stateless:** When a client sends the token back, the server doesn't have to look up an active session in a database. It simply verifies the cryptographic signature with its secret. If the signature is valid, the server trusts the user ID inside the payload.

---

## 4. The Complete Request / Auth Flow

```text
[ Browser / User ]                               [ Express Server ]                     [ PostgreSQL ]
        │                                                │                                     │
        │ 1. POST /api/auth/login                        │                                     │
        │    { email, password }                         │                                     │
        ├───────────────────────────────────────────────>│                                     │
        │                                                │ 2. Find user by email               │
        │                                                ├────────────────────────────────────>│
        │                                                │<────────────────────────────────────┤
        │                                                │ 3. bcrypt.compare(pass, hash)       │
        │                                                │    Valid? -> Generate JWT           │
        │ 4. HTTP 200 OK + { token, user }               │                                     │
        │<───────────────────────────────────────────────┤                                     │
        │                                                │                                     │
        │ (Browser stores token in memory/localStorage)  │                                     │
        │                                                │                                     │
        │ 5. GET /api/cart                               │                                     │
        │    Header: Authorization: Bearer <token>       │                                     │
        ├───────────────────────────────────────────────>│                                     │
        │                                                │ 6. auth.middleware.ts               │
        │                                                │    Verifies token signature         │
        │                                                │    Attaches req.user = { id }       │
        │                                                │ 7. cart.controller.ts               │
        │                                                │    Queries cart for req.user.id     │
        │                                                ├────────────────────────────────────>│
        │                                                │<────────────────────────────────────┤
        │ 8. HTTP 200 OK + [ cart items ]                │                                     │
        │<───────────────────────────────────────────────┤                                     │
```

---

## 5. Status Codes: 401 vs 403

In QA automation, confusing 401 and 403 is a common test failure point. Here is the strict distinction:

| HTTP Status | Name | Meaning | Real-World Analogy |
| :--- | :--- | :--- | :--- |
| **`401`** | **Unauthorized** | *Unauthenticated:* The server does not know who you are. Token is missing, expired, or invalid. | "You don't have an ID badge to enter the building." |
| **`403`** | **Forbidden** | *Unauthorized:* The server knows who you are, but you do not have permission for this resource. | "Your ID badge is valid, but you are not allowed inside the server room." (e.g. trying to view another customer's order). |

---

## 6. Implementation Workflow

### Backend Implementation
1. Install dependencies:
   ```powershell
   cd backend
   npm install bcryptjs jsonwebtoken
   npm install -D @types/bcryptjs @types/jsonwebtoken
   ```
2. Define Zod validation schemas:
   - `registerSchema`: Email (valid email format), password (min 8 chars), name.
   - `loginSchema`: Email, password.
3. Build `auth.service.ts`:
   - `register(name, email, password)` &rarr; Check email uniqueness &rarr; Hash password &rarr; Save to PostgreSQL &rarr; Generate JWT.
   - `login(email, password)` &rarr; Find user &rarr; Compare hash &rarr; Generate JWT.
4. Build `auth.middleware.ts`:
   - Inspects `req.headers.authorization`.
   - Extracts token from `Bearer <token>`.
   - Calls `jwt.verify(token, JWT_SECRET)`.
   - Appends user payload to `req.user`.

### Frontend Implementation
1. Build `AuthContext.tsx` in React:
   - Tracks current authenticated user, login state, and auth token.
   - Persists token across page reloads.
2. Build `ProtectedRoute.tsx`:
   - If user is not authenticated, redirects automatically to `/login`.
3. Connect `LoginPage.tsx` and `RegisterPage.tsx`:
   - Submit form data to `/api/auth/login` and `/api/auth/register`.
   - Display clear validation error messages on bad credentials (e.g., "Invalid email or password").

---

## 7. Verification Plan & QA Checks

### Negative Test Cases
1. **Duplicate Registration:**
   - Register user with `test@example.com`.
   - Attempt to register again with `test@example.com`.
   - Expect: `409 Conflict` with error message `"Email already in use"`.
2. **Invalid Password Login:**
   - Attempt login with incorrect password.
   - Expect: `401 Unauthorized` with generic message `"Invalid email or password"` (never reveal whether the email exists).
3. **Protected Route without Token:**
   - Request `GET /api/auth/me` with no `Authorization` header.
   - Expect: `401 Unauthorized`.
4. **Protected Route with Tampered Token:**
   - Request `GET /api/auth/me` with header `Authorization: Bearer invalid-garbage-token`.
   - Expect: `401 Unauthorized`.

---

## 8. Learning Checkpoint & Self-Test Questions

1. *Why should login error messages say "Invalid email or password" rather than "User not found"?*
   *(Answer: Revealing that an email doesn't exist allows attackers to harvest valid registered emails via brute force enumeration).*
2. *Where does `auth.middleware.ts` attach the authenticated user data so downstream controllers can use it?*
   *(Answer: It attaches the decoded payload directly onto the Express request object, e.g., `req.user = decodedToken`).*
3. *What is the difference between a 401 Unauthorized and a 403 Forbidden?*
   *(Answer: 401 means authentication is required or credentials are invalid; 403 means the identity is known, but that identity is forbidden from accessing the specific resource).*
