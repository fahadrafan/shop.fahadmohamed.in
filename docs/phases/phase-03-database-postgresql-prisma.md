# Phase 03: PostgreSQL Database & Prisma ORM

## 1. Phase Overview & Purpose

In Phase 3, we transition from in-memory mock data to a real **PostgreSQL relational database** using **Prisma ORM**.

This phase establishes the persistent data layer:
1. Setting up a free PostgreSQL database hosted on **Supabase**.
2. Designing the relational database schema (`users`, `products`, `cart_items`, `orders`, `order_items`).
3. Understanding **Migrations** (version control for database structure).
4. Writing an automated **Database Seed Script** to populate initial mock products and test accounts.
5. Connecting the Express backend to PostgreSQL via Prisma to serve real database records.

---

## 2. Demystifying Databases & SQL for QA Engineers

If you have never worked with SQL or backend databases, don't worry—the concepts are logical and directly mirror structured test data:

### What is a Relational Database?
Think of a relational database (like PostgreSQL) as an Excel workbook with strict rules:
- **Table:** An individual spreadsheet sheet (e.g., `products` sheet, `users` sheet).
- **Column (Field):** A defined attribute with a strict data type (e.g., `price` must be an integer, `name` must be text).
- **Row (Record):** A single data entry (e.g., row 1 is the "Wireless Mouse").
- **Primary Key (PK):** A column guaranteed to be unique for every row (e.g., `id`). No two products can have the same primary key.
- **Foreign Key (FK):** A column in one table that points to the Primary Key of another table, creating a formal relationship. For example, in `cart_items`, `user_id` points to the `id` in the `users` table.

---

## 3. The Core Database Schema

Here is the exact entity-relationship structure designed for this application:

```text
  +------------------+             +------------------+
  |      users       |             |     products     |
  +------------------+             +------------------+
  | id (PK)          |<---+   +--->| id (PK)          |
  | email (Unique)   |    |   |    | name             |
  | name             |    |   |    | slug (Unique)    |
  | password_hash    |    |   |    | description      |
  | created_at       |    |   |    | price (in ₹)     |
  +------------------+    |   |    | stock            |
           |              |   |    | image_url        |
           | 1            |   |    | category         |
           |              |   |    | is_active        |
           v *            |   |    +------------------+
  +------------------+    |   |             | 1
  |    cart_items    |    |   |             |
  +------------------+    |   |             |
  | id (PK)          |    |   |             |
  | user_id (FK) ----+----+   |             |
  | product_id (FK) -+--------+             |
  | quantity         |                      |
  | Unique(user+prod)|                      |
  +------------------+                      |
           |                                |
           | (When user checks out)         |
           v                                v *
  +------------------+             +------------------+
  |      orders      | 1         * |   order_items    |
  +------------------+<------------+------------------+
  | id (PK)          |             | id (PK)          |
  | user_id (FK)     |             | order_id (FK)    |
  | order_number     |             | product_id (FK)  |
  | subtotal         |             | product_name     |
  | tax              |             | unit_price       |
  | total            |             | quantity         |
  | status           |             | line_total       |
  | created_at       |             +------------------+
  +------------------+
```

### Critical Architecture Decision: Price Snapshotting
Notice that `order_items` stores `product_name` and `unit_price` directly:
- **Why?** If the "Wireless Mouse" costs ₹1,299 today, and the seller raises the price to ₹1,599 next week, an order placed today must still reflect ₹1,299 in the customer's receipt.
- A common beginner bug is only storing `product_id` in orders and reading the current price dynamically. Storing a snapshot preserves historical financial truth.

---

## 4. What is an ORM (Prisma) and Why Not Raw SQL?

### Raw SQL vs Prisma ORM

In raw SQL, you communicate with the database by sending text strings:
```sql
-- Raw SQL string sent to PostgreSQL:
SELECT * FROM products WHERE category = 'electronics' AND price <= 2000 ORDER BY price ASC;
```

**The problem for developers:**
- If you mistype a column name (`categry` instead of `category`), TypeScript won't catch it! You only discover the typo at runtime when the query crashes.
- If you concatenate user input into the SQL string (`"WHERE name = '" + userInput + "'"`), you introduce **SQL Injection** vulnerabilities.

### Enter Prisma ORM:
Prisma reads a schema file (`schema.prisma`) and generates a strongly-typed TypeScript client:

```typescript
// What we write in our Service layer:
const products = await prisma.product.findMany({
  where: {
    category: 'electronics',
    price: { lte: 2000 },
  },
  orderBy: {
    price: 'asc',
  },
});
```
- **Type Safety:** TypeScript autocompletes every field (`name`, `price`, `stock`).
- **Protection:** Prisma automatically parameterizes every query, eliminating SQL injection.
- **Clean Models:** You work with familiar TypeScript objects rather than parsing raw database rows.

---

## 5. What are Migrations & Seed Scripts?

### 1. Migrations (Version Control for Tables)
Just as Git tracks changes to source code, **migrations track changes to database tables over time**.
- When we update `schema.prisma` (e.g., adding a `phone` column to `users`), we run:
  ```powershell
  npx prisma migrate dev --name add_user_phone
  ```
- Prisma automatically generates a timestamped SQL migration file (e.g., `migrations/20261005_add_user_phone/migration.sql`) and applies it to PostgreSQL.
- When deploying to production or onboarding another developer, running `npx prisma migrate deploy` executes only the pending migration scripts.

### 2. Database Seed Script (`seed.ts`)
A seed script is an automated program that populates an empty database with predictable starter data:
- Inserts 12–20 realistic mock products across categories (electronics, accessories, office).
- Inserts a mock test user account (`testuser@example.com` / `Password123!`).
- This makes our development environment and automated tests 100% reproducible at any time!

---

## 6. Implementation Workflow

1. **Supabase Project Setup:**
   - Create a free Supabase project named `faha-mock-ecommerce`.
   - Copy the PostgreSQL connection URI: `postgresql://postgres:[password]@[db-host]:5432/postgres`.
   - Store it securely in `backend/.env` as `DATABASE_URL`.
2. **Prisma Setup in Backend:**
   ```powershell
   cd backend
   npm install @prisma/client
   npm install -D prisma
   npx prisma init
   ```
3. **Define Schema:**
   - Write models in `backend/prisma/schema.prisma` (`User`, `Product`, `CartItem`, `Order`, `OrderItem`).
4. **Run Initial Migration:**
   ```powershell
   npx prisma migrate dev --name init_schema
   ```
5. **Execute Seed Script:**
   ```powershell
   npx prisma db seed
   ```
6. **Refactor Product Service:**
   - Update `product.service.ts` to replace the in-memory array with `prisma.product.findMany()` and `prisma.product.findUnique()`.

---

## 7. Verification Plan & QA Checks

### 1. Prisma Studio (Visual DB Inspector)
Prisma provides a built-in GUI to view and edit database rows:
```powershell
cd backend
npx prisma studio
```
- Opens `http://localhost:5555` in your browser.
- Verify the `Product` table contains all seeded products with correct prices, stock levels, and image URLs.

### 2. API Endpoint Verification
```powershell
# Fetch products now coming directly from PostgreSQL:
curl http://localhost:5000/api/products
```
Verify the JSON payload matches the records stored in PostgreSQL.

---

## 8. Learning Checkpoint & Self-Test Questions

1. *What is the difference between a Primary Key and a Foreign Key?*
   *(Answer: A Primary Key uniquely identifies a row within its own table. A Foreign Key is a column in a table that references the Primary Key of another table, establishing a link between them).*
2. *Why do we use database migrations instead of manually creating tables in a database UI?*
   *(Answer: Manual table creation cannot be tracked in Git, is prone to human error, and cannot be reliably repeated across development, staging, test, and production environments. Migrations provide code-managed, reproducible database evolution).*
3. *What does an ORM like Prisma do behind the scenes when you call `prisma.product.findMany()`?*
   *(Answer: It translates that TypeScript method call into a standard SQL `SELECT * FROM "Product"` query, executes it against PostgreSQL, and maps the resulting rows back into typed JavaScript objects).*
