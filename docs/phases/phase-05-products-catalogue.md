# Phase 05: Product Catalogue, Dynamic Querying & Frontend Integration

## 1. Phase Overview & Purpose

In Phase 5, we connect the React **Product Catalogue** to the live backend API and PostgreSQL database.

We replace the mock product arrays in the frontend with asynchronous API fetching, and enhance the backend with real database querying capabilities:
- **Filtering by Category:** `GET /api/products?category=electronics`
- **Text Search:** `GET /api/products?search=mouse` (case-insensitive substring match)
- **Sorting:** `GET /api/products?sort=price_asc` and `?sort=price_desc`
- **Pagination Concept:** `GET /api/products?page=1&limit=8`
- **Frontend Asynchronous States:** Handling **Loading**, **Error**, and **Empty** states gracefully.

---

## 2. The QA Automation Perspective: Query Parameters & Edge Cases

When testing search and filter features in QA automation, you design test matrices around query parameters. Building the backend query logic reveals how database queries are constructed from these parameters:

```java
// Typical QA Test Matrix:
// 1. Valid search term: "?search=keyboard" -> Expect matching items
// 2. Case-insensitivity check: "?search=KeYbOaRd" -> Expect same items as lowercase
// 3. No match search: "?search=nonexistentproductxyz" -> Expect empty array [] with 200 OK
// 4. Special characters: "?search=%20%26" -> Expect safe handling without 500 error
// 5. Sorting order: "?sort=price_asc" -> Assert each item price is <= next item price
```

By understanding how Prisma compiles these into SQL `WHERE` and `ORDER BY` clauses, you learn exactly what triggers database slow queries, index scans, or unhandled errors.

---

## 3. Database Querying with Prisma

Here is how the backend `product.service.ts` converts HTTP query parameters into typed Prisma database queries:

```typescript
export async function getProductsService(query: {
  category?: string;
  search?: string;
  sort?: 'price_asc' | 'price_desc' | 'newest';
  page?: number;
  limit?: number;
}) {
  const page = query.page || 1;
  const limit = query.limit || 12;
  const skip = (page - 1) * limit;

  // Build the dynamic WHERE clause
  const where: any = { isActive: true };

  if (query.category) {
    where.category = query.category;
  }

  if (query.search) {
    where.OR = [
      { name: { contains: query.search, mode: 'insensitive' } },
      { description: { contains: query.search, mode: 'insensitive' } },
    ];
  }

  // Build the ORDER BY clause
  let orderBy: any = { createdAt: 'desc' };
  if (query.sort === 'price_asc') orderBy = { price: 'asc' };
  if (query.sort === 'price_desc') orderBy = { price: 'desc' };

  // Execute query and total count concurrently
  const [products, totalCount] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip,
      take: limit,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    products,
    pagination: {
      page,
      limit,
      totalCount,
      totalPages: Math.ceil(totalCount / limit),
    },
  };
}
```

### What SQL does this generate under the hood?
```sql
SELECT * FROM "Product"
WHERE "isActive" = true
  AND "category" = 'electronics'
  AND ("name" ILIKE '%mouse%' OR "description" ILIKE '%mouse%')
ORDER BY "price" ASC
LIMIT 12 OFFSET 0;
```
*(Notice how `mode: 'insensitive'` generates PostgreSQL's `ILIKE` for case-insensitive matching).*

---

## 4. Frontend Asynchronous State Management

When fetching data from an API over the network, a web page is not instantaneous. The UI must handle four distinct states:

```text
               ┌─────────────┐
               │   INITIAL   │
               └──────┬──────┘
                      │ useEffect() triggers fetch()
                      ▼
               ┌─────────────┐
               │   LOADING   │ ---> Show Skeleton Cards / Spinner
               └──────┬──────┘
                      │
         ┌────────────┴────────────┐
         │ API Success             │ API Fails (Network error / 500)
         ▼                         ▼
   ┌───────────┐             ┌───────────┐
   │  SUCCESS  │             │   ERROR   │ ---> Show Error Banner & "Retry" button
   └─────┬─────┘             └───────────┘
         │
   ┌─────┴──────────────────┐
   │ data.length > 0        │ data.length === 0
   ▼                        ▼
┌─────────────┐      ┌─────────────┐
│ RENDER LIST │      │ EMPTY STATE │ ---> "No products match 'xyz'. Try another search."
└─────────────┘      └─────────────┘
```

In QA automation, missing loading or empty state handling leads to flaky tests (e.g., asserting elements before the fetch completes).

---

## 5. File Structure for Phase 5

```text
backend/src/modules/products/
├── product.schema.ts         # Zod validation for query params (search, category, sort)
├── product.service.ts        # Prisma queries with dynamic filters & pagination
├── product.controller.ts     # Parses query params, handles errors
└── product.routes.ts         # Routes registration

frontend/src/
├── services/
│   └── productApi.ts         # Typed fetch wrappers (getProducts, getProductById)
├── hooks/
│   └── useProducts.ts        # Custom hook managing { products, loading, error, refetch }
├── components/products/
│   ├── ProductFilters.tsx    # Category pills & sort dropdown
│   ├── SearchBar.tsx         # Search input with debounce
│   ├── ProductSkeleton.tsx   # Loading placeholders
│   └── EmptyState.tsx        # "No products found" component
└── pages/
    ├── HomePage.tsx          # Connected to live API
    └── ProductDetailPage.tsx # Fetches product by ID from live API
```

---

## 6. Verification Plan & QA Checks

### 1. API Negative & Edge Cases
```powershell
# 1. Search with no matches
curl "http://localhost:5000/api/products?search=nonexistentproductxyz"
# Expect: { "products": [], "pagination": { "totalCount": 0 } }

# 2. Case-insensitive search verification
curl "http://localhost:5000/api/products?search=MOUSE"
# Expect: Matches same items as "?search=mouse"

# 3. Invalid sort parameter
curl "http://localhost:5000/api/products?sort=invalid_sort"
# Expect: 400 Bad Request with validation message
```

### 2. UI Verification
- Enter "keyboard" in the search box; verify UI filters to only keyboards.
- Click "Accessories" category pill; verify only accessories appear.
- Sort by "Price: Low to High"; verify products reorder correctly.
- Disconnect internet or turn off backend; verify user-friendly error card appears with a "Retry" button.

---

## 7. Learning Checkpoint & Self-Test Questions

1. *What is pagination and why is it essential for e-commerce performance?*
   *(Answer: If a store has 50,000 products, querying and transferring all 50,000 in a single request would crash the browser and overwhelm the database. Pagination splits results into digestible chunks like 12 items per page using `LIMIT` and `OFFSET`).*
2. *Why is searching on both `name` and `description` with `mode: 'insensitive'` important?*
   *(Answer: Users might type "USB" or "usb", or search for a keyword mentioned only in the product details. Insensitive matching ensures users find what they are looking for regardless of capitalization).*
3. *What is the difference between an Error State and an Empty State in frontend UI?*
   *(Answer: An Error State happens when the request fails (network down, 500 error). An Empty State happens when the request succeeds (200 OK) but the database returned zero matching items).*
