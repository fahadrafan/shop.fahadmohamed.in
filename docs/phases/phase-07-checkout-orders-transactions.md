# Phase 07: Checkout, Orders & Atomic Database Transactions

## 1. Phase Overview & Purpose

Phase 7 is the core business engine of the e-commerce platform. It handles turning items in a shopping cart into an official, persistent **Order**:
- Checkout form with delivery details.
- **Server-Authoritative Price Calculation** (protecting against client price tampering).
- **Atomic Database Transactions** (ACID guarantees).
- Price snapshotting in `order_items`.
- Inventory stock deduction.
- Simulated mock payment processing.
- Cart cleanup upon order completion.
- Order history and order details views (`GET /api/orders`, `GET /api/orders/:id`).

---

## 2. The QA Automation & Security Perspective

As a QA Automation Engineer, you know the most dangerous e-commerce bugs occur during checkout. Here are two vital security & reliability concepts:

### 1. Price Tampering Defense (Never Trust the Client)
- **The Exploit:** In a vulnerable store, the frontend sends:
  ```json
  POST /api/orders
  { "productId": "p1", "price": 1, "total": 1 }  // Hacker changed price from ₹5,000 to ₹1!
  ```
- **The Defense:** The backend ignores any price or total sent in the request body. The server reads the user's cart from PostgreSQL, queries the database for the authoritative price of each item, computes subtotal and mock tax on the server, and charges only that amount.
- **QA Security Test:** Send a modified request with `"total": 0`. The server must calculate the real total from the database and reject any mismatch.

### 2. Why We Need Database Transactions (Atomicity)
Placing an order requires multiple database operations:
1. Deduct stock from the `products` table.
2. Insert a new row in the `orders` table.
3. Insert individual item snapshots in the `order_items` table.
4. Delete the user's rows from the `cart_items` table.

**The Catastrophe Scenario:**
What happens if step 1, 2, and 3 succeed, but step 4 fails because of a network glitch or server crash?
- The customer was charged, and the order exists.
- BUT their cart was never cleared! If they refresh the page and click checkout again, they might place a duplicate order.
- Or worse: what if step 2 succeeds (order created), but step 1 fails (product was out of stock)?

**The Solution:** An **Atomic Database Transaction**.

---

## 3. What is an ACID Transaction?

In database engineering, a transaction wraps multiple SQL queries into a single atomic block:

```text
                  START TRANSACTION
                          │
         ┌────────────────┴────────────────┐
         │ 1. Validate cart is not empty   │
         │ 2. Check & decrement stock      │
         │ 3. Insert into "orders"         │
         │ 4. Insert into "order_items"    │
         │ 5. Delete from "cart_items"     │
         └────────────────┬────────────────┘
                          │
          Did ALL 5 operations succeed?
             /                         \
           YES                          NO (Any error thrown)
           /                             \
     COMMIT TRANSACTION              ROLLBACK TRANSACTION
 (All changes permanently saved)   (Every single change is undone!
                                   Database resets to original state)
```

In Prisma, this is executed cleanly using `prisma.$transaction`:

```typescript
const order = await prisma.$transaction(async (tx) => {
  // 1. Fetch user's cart inside the transaction
  const cartItems = await tx.cartItem.findMany({
    where: { userId: req.user.id },
    include: { product: true },
  });

  if (cartItems.length === 0) {
    throw new Error('CART_EMPTY');
  }

  // 2. Validate stock & calculate totals from DB prices
  let subtotal = 0;
  for (const item of cartItems) {
    if (item.product.stock < item.quantity) {
      throw new Error(`INSUFFICIENT_STOCK_${item.product.name}`);
    }
    subtotal += item.product.price * item.quantity;

    // Decrement stock
    await tx.product.update({
      where: { id: item.productId },
      data: { stock: { decrement: item.quantity } },
    });
  }

  const tax = Math.round(subtotal * 0.05); // 5% mock tax
  const total = subtotal + tax;

  // 3. Create Order
  const newOrder = await tx.order.create({
    data: {
      userId: req.user.id,
      orderNumber: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      subtotal,
      tax,
      total,
      status: 'CONFIRMED',
      paymentStatus: 'PAID_MOCK',
      items: {
        create: cartItems.map((item) => ({
          productId: item.productId,
          productName: item.product.name, // Price & name snapshot!
          unitPrice: item.product.price,
          quantity: item.quantity,
          lineTotal: item.product.price * item.quantity,
        })),
      },
    },
    include: { items: true },
  });

  // 4. Clear the cart
  await tx.cartItem.deleteMany({
    where: { userId: req.user.id },
  });

  return newOrder;
});
```

---

## 4. Mock Payment Processing

This application is strictly educational. It must **never** connect to Stripe, PayPal, or process real payment cards.

We implement a dedicated mock payment endpoint:
```text
POST /api/payments/mock
Request:
{
  "orderId": "ord-123",
  "paymentMethod": "MOCK_CARD" // or "MOCK_UPI", "CASH_ON_DELIVERY"
}

Response:
{
  "status": "SUCCESS",
  "transactionReference": "MOCK-TXN-874920",
  "paymentMethod": "MOCK_CARD",
  "timestamp": "2026-10-05T12:00:00.000Z"
}
```

The frontend displays prominent badges:
```text
⚠️ MOCK PAYMENT — NO REAL MONEY WILL BE CHARGED
```

---

## 5. Order Authorization & Ownership (403 Forbidden)

When a user requests `GET /api/orders/:id`:
- The backend must verify that `order.userId === req.user.id`.
- If User B tries to view User A's order receipt by guessing the ID:
  - Return `404 Not Found` (or `403 Forbidden`) to prevent unauthorized data exposure.
- This is an essential security check frequently verified in QA API automation.

---

## 6. Verification Plan & QA Checks

### 1. Happy Path Checkout Test
- Add 2 items to cart. Note their current stock and prices.
- Fill delivery address on `/checkout`.
- Select "Mock Credit Card" and submit order.
- Verify:
  - Redirected to Order Confirmation page with an order number.
  - Cart item count resets to 0.
  - In Prisma Studio or DB: Stock for the 2 items is decremented by the purchased quantities.
  - Order items contain accurate name and price snapshots.

### 2. Negative & Edge Scenarios
- **Empty Cart Checkout:** Attempt `POST /api/orders` with empty cart &rarr; Expect `400 Bad Request` ("Cart is empty").
- **Exceeding Stock:** Reduce product stock to 1 in DB; attempt to place order for 2 items &rarr; Expect `409 Conflict` ("Insufficient stock"); verify transaction rolled back and no order was created.
- **Cross-User Order Access:** Log in as User B, call `GET /api/orders/:orderIdFromUserA` &rarr; Expect `404 Not Found` or `403 Forbidden`.

---

## 7. Learning Checkpoint & Self-Test Questions

1. *What does the 'A' in ACID stand for, and why is it crucial for checkout?*
   *(Answer: Atomicity. It guarantees that all sub-operations in the checkout process succeed together or none do, preventing partial states like charging a customer without clearing their cart or creating an order without inventory).*
2. *Why must product names and prices be snapshotted inside `order_items`?*
   *(Answer: If the product is later updated or deleted in the catalogue, the historical order receipt must preserve the exact name and price at the moment of purchase).*
3. *Why do we never trust client-submitted order totals?*
   *(Answer: Clients can manipulate HTTP payloads. Authoritative pricing must be calculated server-side directly from validated database records).*
