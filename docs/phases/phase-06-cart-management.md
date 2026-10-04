# Phase 06: Cart System, User State & Data Integrity

## 1. Phase Overview & Purpose

In Phase 6, we transition the shopping cart from temporary browser state to **persistent, server-side storage in PostgreSQL**.

When a customer logs in on their phone, adds a mouse to their cart, and then opens their laptop, their cart items must still be there.

Key capabilities built in this phase:
- Persistent `cart_items` in PostgreSQL linked to the authenticated user.
- **Add to Cart:** `POST /api/cart/items` (with automatic quantity increment if item already in cart).
- **Update Quantity:** `PUT /api/cart/items/:productId`.
- **Remove Item:** `DELETE /api/cart/items/:productId`.
- **Clear Cart:** `DELETE /api/cart`.
- **Stock Validation:** Enforcing that requested quantity does not exceed available stock in `products`.

---

## 2. The QA Automation Perspective: State Isolation & Boundaries

In QA automation, the shopping cart is a prime target for critical security and data integrity testing:

### 1. User Cart Isolation (Multi-Tenant Security)
- **The Vulnerability:** In poorly architected APIs, a client might send `POST /api/cart { userId: "user-456", productId: "p1" }`. An attacker could modify another user's cart by changing the `userId`.
- **The Defense:** We **never** accept `userId` in the request body. The backend extracts the user's ID solely from the verified JWT token (`req.user.id`).
- **QA Test Case:**
  - Login as User A; add Item X.
  - Login as User B; query cart &rarr; verify cart is empty.
  - User B attempts `DELETE /api/cart/items/item-from-user-a` &rarr; verify User A's cart is unaffected.

### 2. Boundary Value Testing
- Quantity = 0 &rarr; Must either delete the item or return a `400 Bad Request` validation error.
- Quantity > Available Stock &rarr; Must return `409 Conflict` ("Only 3 items left in stock").
- Negative Quantity (-1) &rarr; Must be rejected by Zod schema validation (`400 Bad Request`).

---

## 3. Database Design: Compound Unique Keys & Upsert

In PostgreSQL, we enforce that a user can never have duplicate rows for the same product in their cart:

```prisma
model CartItem {
  id        String   @id @default(uuid())
  userId    String
  productId String
  quantity  Int      @default(1)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  user    User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  product Product @relation(fields: [productId], references: [id], onDelete: Cascade)

  // Compound Unique Constraint:
  @@unique([userId, productId])
}
```

### What is an "Upsert" (Update or Insert)?
When a user clicks "Add to Cart", two scenarios can occur:
1. **Item is not in cart yet:** Insert a new row with `quantity = 1`.
2. **Item already in cart:** Update the existing row and increment `quantity += 1`.

Rather than executing two separate round-trip queries (`SELECT` followed by `INSERT` or `UPDATE`), Prisma allows an atomic **upsert**:

```typescript
const cartItem = await prisma.cartItem.upsert({
  where: {
    userId_productId: {
      userId: req.user.id,
      productId: input.productId,
    },
  },
  update: {
    quantity: { increment: input.quantity },
  },
  create: {
    userId: req.user.id,
    productId: input.productId,
    quantity: input.quantity,
  },
  include: {
    product: true, // Joins product data so frontend receives name, price, image
  },
});
```

---

## 4. Endpoints & Data Contract

| Method | Endpoint | Description | Sample Request Body | Sample Response |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/cart` | Get current user's cart | *(None)* | `{ items: [...], subtotal: 2598, itemCount: 2 }` |
| `POST` | `/api/cart/items` | Add or increment product | `{ "productId": "prod-1", "quantity": 1 }` | `201 Created` with updated cart item |
| `PUT` | `/api/cart/items/:id` | Set exact quantity | `{ "quantity": 3 }` | `200 OK` with updated cart item |
| `DELETE`| `/api/cart/items/:id`| Remove specific product | *(None)* | `200 OK` `{ "message": "Item removed" }` |
| `DELETE`| `/api/cart` | Clear entire cart | *(None)* | `200 OK` `{ "message": "Cart cleared" }` |

---

## 5. Frontend & Backend Synchronization Flow

```text
[ React UI: CartPage ]                    [ Express API ]                     [ PostgreSQL ]
          │                                      │                                  │
          │ 1. User clicks "+" on quantity       │                                  │
          │ 2. Optimistic UI update (optional)   │                                  │
          │ 3. PUT /api/cart/items/prod-1        │                                  │
          │    { quantity: 2 }                   │                                  │
          ├─────────────────────────────────────>│                                  │
          │                                      │ 4. auth.middleware (extracts ID) │
          │                                      │ 5. Validates stock in DB         │
          │                                      ├─────────────────────────────────>│
          │                                      │<─────────────────────────────────┤
          │                                      │ 6. Updates cart_item quantity    │
          │                                      ├─────────────────────────────────>│
          │                                      │<─────────────────────────────────┤
          │ 7. HTTP 200 OK + updated cart state  │                                  │
          │<─────────────────────────────────────┤                                  │
          │ 8. React context updates totals      │                                  │
```

---

## 6. Verification Plan & QA Checks

### 1. Manual Cart Integrity Checks
- Add a product with stock = 5 to cart.
- Attempt to update quantity to 6 &rarr; Verify error message: "Requested quantity exceeds available stock".
- Refresh browser &rarr; Verify cart items remain intact (persistence check).
- Log out &rarr; Verify cart badge resets to 0.
- Log back in &rarr; Verify previously saved cart items reappear.

### 2. Negative Test Cases
- Send `POST /api/cart/items` with negative quantity `{ "quantity": -2 }` &rarr; Expect `400 Bad Request`.
- Send `DELETE /api/cart/items/unknown-prod-id` &rarr; Expect `404 Not Found`.
- Send request without `Authorization` header &rarr; Expect `401 Unauthorized`.

---

## 7. Learning Checkpoint & Self-Test Questions

1. *Why should the client never pass a `userId` parameter when modifying a cart?*
   *(Answer: To prevent Broken Object Level Authorization (BOLA). The user's identity must be established exclusively through the verified session token on the server).*
2. *What does a compound unique constraint (`@@unique([userId, productId])`) prevent?*
   *(Answer: It prevents duplicate rows for the same product under the same user, ensuring a user only ever has one line item per product with a cumulative quantity).*
3. *What is an upsert operation in database terms?*
   *(Answer: A combination of Update and Insert. If the record matching the unique key exists, it updates it; if it doesn't exist, it inserts a new record).*
