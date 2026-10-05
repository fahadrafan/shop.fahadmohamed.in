# Faha's Full-Stack Mock E-Commerce Project
## Zero-Cost Hobby Project + Learning Roadmap

**Primary goal:** Build a realistic mock e-commerce web application from scratch, deploy it publicly on the existing `fahadmohamed.in` domain, and use it as a learning project for frontend, backend, databases, REST APIs, authentication, Postman API testing, and cloud deployment.

**Important:** This is a learning/mock store. It must never process real payments or collect real payment-card information.

---

# 1. Project Vision

Build a small but technically realistic e-commerce system:

```text
fahadmohamed.in
    |
    +-- Portfolio
    |
    +-- shop.fahadmohamed.in
            |
            +-- React frontend
            |
            +-- Login / Signup
            +-- Product catalogue
            +-- Product details
            +-- Search / filtering
            +-- Cart
            +-- Checkout
            +-- Mock payment
            +-- Order history
            +-- User profile

api.fahadmohamed.in
            |
            +-- REST API
            +-- Authentication
            +-- Product APIs
            +-- Cart APIs
            +-- Order APIs
            +-- Mock payment API
            |
            v
        PostgreSQL
```

The final system should feel like a small real-world application even though all products, users, payments and orders are mock data.

---

# 2. Learning Philosophy

Do NOT treat Antigravity as a machine that should simply generate the whole application.

The goal is:

> "AI writes much of the code, but I understand what the system is doing and how every major component connects."

For every major feature, Antigravity should:

1. Explain the purpose before implementing it.
2. Show the architecture/data flow at a high level.
3. Generate the implementation.
4. Explain the important files and functions after implementation.
5. Explain how the frontend, backend and database interact.
6. Tell me how I can verify the feature manually.
7. Provide clear Postman API test guides (URI, method, payload, expected response) and unit tests for core logic.
8. Avoid unnecessary abstractions or libraries.

Do NOT require an explanation of every line of code. Focus on understanding:

```text
What is this?
Why do we need it?
Where does the data come from?
Where does it go?
Which component calls which component?
What happens when something fails?
```

---

# 3. Recommended Technology Stack

Use a modern, beginner-friendly TypeScript stack.

## Frontend

- React
- TypeScript
- Vite
- React Router
- CSS initially; use a simple styling system rather than introducing a huge UI framework
- Fetch or a lightweight HTTP client
- Vitest + React Testing Library where useful

## Backend

- Node.js
- TypeScript
- Express
- REST API
- Zod for request validation
- bcrypt/bcryptjs for password hashing
- JWT or secure cookie/session authentication; choose the approach that is simplest to explain and secure enough for this hobby project

## Database

- PostgreSQL hosted by Supabase
- Prisma ORM

Use Supabase as a managed PostgreSQL provider, not as a replacement for our backend.

The application architecture must remain:

React → Express API → Prisma → PostgreSQL

Do not let the frontend directly query Supabase for business operations. This keeps the backend/API layer real and makes the project much more valuable for learning and QA/API automation.

For the Render backend, configure the PostgreSQL connection using Supabase's appropriate connection mode. Because Render is a persistent backend, use the Supabase direct connection if the Render network supports it; otherwise use Supabase's IPv4-compatible Session Pooler. Keep Prisma migrations on a connection suitable for migration operations. Follow the current Supabase/Prisma connection guidance when implementing this rather than hard-coding an old connection pattern.

## Testing

- Playwright + TypeScript for end-to-end UI testing
- API tests using Playwright request API or a lightweight API test approach
- Unit/component tests only where they add meaningful value

Because I already have Playwright + TypeScript experience, use Playwright as an important part of the final project.

## Source control

- Git
- GitHub

## CI/CD

- GitHub Actions

## Hosting — Final Recommended Architecture

Use the following stack unless a current free-tier limitation makes it impossible:

- Frontend: Render Static Site — free
- Backend: Render Free Web Service — Node.js + Express + TypeScript
- Database: Supabase Free PostgreSQL
- Domain/DNS: GoDaddy
- Source control: GitHub
- CI/CD: GitHub Actions

Why this combination:

1. Render can host both the React static frontend and the Node/Express API.
2. Render supports custom domains and managed TLS.
3. The free plan gives two included custom domains, which maps perfectly to `shop.fahadmohamed.in` and `api.fahadmohamed.in`.
4. Supabase gives us a real PostgreSQL database rather than hiding database concepts behind a proprietary datastore.
5. We will use Supabase primarily as PostgreSQL, not Supabase Auth, because the learning objective is to build authentication in our own backend.
6. GitHub → Render deployment is simple and realistic.

Important free-tier limitations:

- Render Free Web Services spin down after 15 minutes without inbound traffic and take roughly a minute to wake up. This is acceptable for a hobby project but should be documented and understood.
- Render free services have ephemeral local files. Never use the backend filesystem as persistent storage.
- Supabase Free projects can be automatically paused after roughly 7 days of insufficient activity. The project can be resumed from the Supabase dashboard.
- Supabase Free does not provide downloadable database backups. Therefore, migrations and seed scripts must remain in Git and be treated as the reproducible source of truth.
- Free-tier limits and pricing can change. Verify them again before production deployment.
- Do not add a payment method to a free Render setup unless we deliberately decide to accept possible billing. For a strict ₹0 project, stay within the free allowances.

The goal is ₹0/month for this hobby project, not production-grade availability.

## Domain

Existing domain:

```text
fahadmohamed.in
```

Target:

```text
shop.fahadmohamed.in
api.fahadmohamed.in
```

The portfolio must continue working on the main domain.

---

# 4. High-Level Architecture

```text
                       INTERNET
                           |
                           v
              +-------------------------+
              | shop.fahadmohamed.in    |
              | Render Static Site      |
              | React + TypeScript      |
              +------------+------------+
                           |
                      HTTPS REST API
                           |
                           v
              +-------------------------+
              | api.fahadmohamed.in     |
              | Render Web Service      |
              | Node + Express + TS     |
              +------------+------------+
                           |
                         Prisma
                           |
                           v
              +-------------------------+
              | Supabase PostgreSQL     |
              |                          |
              | users                    |
              | products                 |
              | cart_items               |
              | orders                   |
              | order_items              |
              +-------------------------+
```

Authentication:

```text
Browser
   |
   | login
   v
POST /api/auth/login
   |
   v
Backend validates credentials
   |
   v
Database
   |
   v
Authentication session/token
   |
   v
Browser stores authentication state
   |
   v
Protected API requests
```

Checkout:

```text
React checkout page
        |
        | POST /orders
        v
Backend
        |
        +--> validate user
        |
        +--> read cart
        |
        +--> read product prices from DB
        |
        +--> calculate total on server
        |
        +--> create order
        |
        +--> create order_items
        |
        +--> clear cart
        |
        +--> create mock payment result
        |
        v
Order confirmation
```

Important principle:

> Never trust the frontend for the final price.

The frontend may display totals for convenience, but the backend must calculate the authoritative order total from database values.

---

# 5. Database Design

Initial schema:

## users

```text
id
name
email
password_hash
created_at
updated_at
```

## products

```text
id
name
slug
description
price
image_url
category
stock
is_active
created_at
updated_at
```

## cart_items

```text
id
user_id
product_id
quantity
created_at
updated_at
```

Unique relationship:

```text
user_id + product_id
```

A user should not have duplicate cart rows for the same product.

## orders

```text
id
user_id
order_number
subtotal
tax
total
status
payment_status
created_at
updated_at
```

## order_items

```text
id
order_id
product_id
product_name
unit_price
quantity
line_total
```

Store product name and price snapshots in order_items.

Reason:

If a product later changes from ₹1,000 to ₹1,200, an old order must still show the original ₹1,000 purchase price.

---

# 6. API Design

Base URL:

```text
https://api.fahadmohamed.in/api
```

## Authentication

```text
POST /auth/register
POST /auth/login
POST /auth/logout
GET  /auth/me
```

## Products

```text
GET /products
GET /products/:id
```

Optional query parameters:

```text
GET /products?search=mouse
GET /products?category=electronics
GET /products?sort=price_asc
```

## Cart

```text
GET    /cart
POST   /cart/items
PUT    /cart/items/:productId
DELETE /cart/items/:productId
DELETE /cart
```

## Orders

```text
POST /orders
GET  /orders
GET  /orders/:id
```

## Mock payment

Keep this intentionally fake:

```text
POST /payments/mock
```

It should never connect to a real payment provider.

Possible result:

```json
{
  "payment_status": "SUCCESS",
  "transaction_reference": "MOCK-TXN-12345"
}
```

Clearly label this throughout the application as:

```text
MOCK PAYMENT
NO REAL MONEY
```

---

# 7. Frontend Pages

Initial routes:

```text
/
    Redirect to /login or /products depending on authentication

/login
/register

/products
/products/:id

/cart

/checkout

/orders
/orders/:id

/profile
```

Protected routes:

```text
/cart
/checkout
/orders
/profile
```

Public routes:

```text
/login
/register
/products
/products/:id
```

---

# 8. UI/UX

Keep the UI clean rather than trying to reproduce Amazon or another huge marketplace.

Suggested layout:

```text
------------------------------------------------
Logo          Search             Cart  Account
------------------------------------------------

             Product catalogue

+----------------+ +----------------+
| Product image  | | Product image  |
| Product name   | | Product name   |
| ₹1,299         | | ₹899           |
| Add to Cart    | | Add to Cart    |
+----------------+ +----------------+
```

Product detail:

```text
------------------------------------------------
Image                 Product Name

                      ₹1,299

                      Description

                      Quantity [-] 1 [+]

                      [ Add to Cart ]
------------------------------------------------
```

Cart:

```text
------------------------------------------------
Your Cart

Product          Qty       Price
Mouse             2        ₹2,598
Keyboard          1        ₹2,499

Subtotal                   ₹5,097
Mock Tax                     ₹255
Total                      ₹5,352

[ Proceed to Checkout ]
------------------------------------------------
```

Checkout:

```text
------------------------------------------------
Checkout

Delivery Information

Name
Address
City
PIN
Phone

Payment

[ MOCK CREDIT CARD ]
[ MOCK UPI ]
[ CASH ON DELIVERY ]

Total: ₹5,352

[ PLACE MOCK ORDER ]
------------------------------------------------
```

---

# 9. Authentication Requirements

Registration:

```text
Name
Email
Password
Confirm password
```

Backend:

```text
validate input
    |
check email uniqueness
    |
hash password
    |
save user
```

Login:

```text
email + password
       |
       v
find user
       |
compare password hash
       |
create authentication state
       |
return authenticated response
```

Never store plain-text passwords.

Never log passwords.

Never put passwords into Git.

---

# 10. Security Learning Goals

This is a hobby project, but implement basic good practices.

Learn and implement:

- Password hashing
- Input validation
- Authentication
- Authorization
- Protected endpoints
- Secure environment variables
- CORS
- Basic rate limiting if practical
- SQL injection protection through ORM/parameterized queries
- XSS-safe rendering
- Server-side price calculation
- Server-side ownership checks
- No sensitive secrets in frontend code
- HTTPS in production
- Appropriate cookie/token handling

Do not claim the project is production-secure.

---

# 11. Environment Variables

Frontend example:

```text
VITE_API_BASE_URL=
```

Backend example:

```text
DATABASE_URL=
JWT_SECRET=
CORS_ORIGIN=
```

Use:

```text
.env
.env.example
```

`.env` must be ignored by Git.

`.env.example` should document required variables without exposing secrets.

---

# 12. Seed Data

Create a database seed script.

Initial products could include:

```text
Wireless Mouse
Mechanical Keyboard
USB-C Hub
Laptop Stand
Bluetooth Headphones
Webcam
Gaming Mouse Pad
USB-C Cable
```

Use fictional/mock product images or openly licensed image sources.

Do not scrape copyrighted product data unnecessarily.

Seed approximately 10–20 products.

---

# 13. Development Milestones

Do not build everything in one giant AI prompt.

Build in milestones.

## Phase 0 — Project setup

Goal:

```text
GitHub repository
|
+-- frontend
|
+-- backend
|
+-- README
+-- .gitignore
```

Tasks:

- Create repository
- Initialize frontend
- Initialize backend
- TypeScript configuration
- Environment configuration
- Basic README
- Git workflow

Learning checkpoint:

Understand:

```text
What is Node?
What is npm?
What is Vite?
What is TypeScript?
What is the difference between frontend and backend?
What does `npm run dev` actually start?
```

---

# Phase 1 — Frontend shell

Build:

```text
Header
Navigation
Product page shell
Login page
Register page
Cart page
Checkout page
```

No backend yet.

Use mock data temporarily.

Learning checkpoint:

Understand:

```text
React component
Props
State
Hooks
Routing
Event handling
Rendering a list
```

---

# Phase 2 — Backend API

Build:

```text
Express application
GET /health
GET /products
GET /products/:id
```

Test using:

- Browser where appropriate
- curl
- Postman/Insomnia if desired
- Playwright API request

Learning checkpoint:

Understand:

```text
HTTP
GET
POST
PUT
DELETE
status codes
headers
JSON
request
response
middleware
route
controller
service
```

Do not create an over-engineered architecture yet.

---

# Phase 3 — PostgreSQL

Create:

```text
users
products
cart_items
orders
order_items
```

Implement migrations and seed data.

Connect backend to DB.

Replace hardcoded product data with database data.

Learning checkpoint:

Understand:

```text
Database
table
row
column
primary key
foreign key
relationship
migration
ORM
query
transaction
```

---

# Phase 4 — Registration and Login

Implement:

```text
POST /auth/register
POST /auth/login
POST /auth/logout
GET /auth/me
```

Connect frontend forms to API.

Learning checkpoint:

Trace this complete path:

```text
User enters email/password
       ↓
React form
       ↓
HTTP request
       ↓
Express route
       ↓
Validation
       ↓
Password hashing/comparison
       ↓
Database query
       ↓
Authentication response
       ↓
Browser
       ↓
Authenticated UI
```

---

# Phase 5 — Products

Implement:

```text
Product listing
Product details
Search
Category filtering
Sorting
```

Backend should query the database.

Frontend should consume API responses.

Learning checkpoint:

Understand:

```text
frontend state
API state
loading state
error state
empty state
pagination concept
query parameters
```

---

# Phase 6 — Cart

Implement:

```text
Add to cart
Update quantity
Remove item
Clear cart
Cart count
Cart total
```

Important:

The cart belongs to the authenticated user.

Do not trust a client-supplied user ID.

The backend should determine the current user from authentication.

Learning checkpoint:

Trace:

```text
Click Add to Cart
      ↓
React handler
      ↓
POST /cart/items
      ↓
authentication middleware
      ↓
cart service
      ↓
database
      ↓
response
      ↓
React state refresh
      ↓
cart badge updates
```

---

# Phase 7 — Checkout and Orders

Implement:

```text
Checkout page
Address
Order summary
Mock payment selection
Place order
Order confirmation
Order history
Order details
```

Server flow:

```text
POST /orders
    |
authenticate user
    |
read user's cart
    |
read current product prices
    |
calculate subtotal
    |
calculate mock tax
    |
create order
    |
create order_items
    |
clear cart
    |
return order
```

Use a database transaction so the operation does not partially complete.

Learning checkpoint:

Understand:

```text
transaction
atomic operation
data consistency
server-side validation
snapshotting prices
```

---

# Phase 8 — Error Handling

Introduce realistic failures.

Examples:

```text
Invalid login
Duplicate email
Product not found
Out of stock
Unauthenticated request
Unauthorized order access
Empty cart checkout
Invalid quantity
Database error
```

Frontend should display useful messages.

Backend should return appropriate HTTP status codes.

Example:

```text
400 Bad Request
401 Unauthorized
403 Forbidden
404 Not Found
409 Conflict
500 Internal Server Error
```

---

# Phase 9 — Automated Testing

This is a major part of the project.

## UI tests

Create Playwright tests for:

```text
registration
login
product listing
product search
product details
add to cart
update cart
remove from cart
checkout
order confirmation
order history
logout
```

## API tests

Test:

```text
GET /products
POST /auth/register
POST /auth/login
GET /cart
POST /cart/items
POST /orders
GET /orders
```

## Negative tests

Include:

```text
invalid login
duplicate registration
unauthenticated cart access
invalid product ID
invalid quantity
checkout with empty cart
accessing another user's order
```

---

# 10. Test Data Strategy

Do not let tests depend on random existing production data.

Create predictable test data.

Possible approaches:

```text
test database
```

or

```text
seed/reset database for tests
```

The final automation should be repeatable.

---

# 11. CI/CD

Use GitHub Actions.

Pipeline:

```text
Developer pushes code
        |
        v
GitHub
        |
        v
GitHub Actions
        |
        +--> install dependencies
        |
        +--> lint
        |
        +--> typecheck
        |
        +--> unit/component tests
        |
        +--> build frontend
        |
        +--> build backend
        |
        +--> Playwright tests
        |
        v
Deploy
```

Do not make deployment depend on passing tests until the test pipeline is stable.

---

# 12. Deployment

Deployment should happen in stages.

## Stage 1 — Deploy frontend

Build the React application and deploy it to a Render Static Site.

Render will provide an `onrender.com` URL first.

Example:

```text
mock-ecommerce-frontend.onrender.com
```

Then attach:

```text
shop.fahadmohamed.in
```

Render supports custom domains and automatically manages TLS certificates. The custom domain is configured in Render and then the required DNS record is added at GoDaddy.

## Stage 2 — Deploy backend

Deploy the Express API as a Render Web Service.

Example:

```text
mock-ecommerce-api.onrender.com
```

Then attach:

```text
api.fahadmohamed.in
```

The backend must listen on Render's supplied `PORT` environment variable rather than assuming a fixed production port.

## Stage 3 — Configure Supabase

Create a Supabase Free project dedicated to this application.

Create the PostgreSQL schema using Prisma migrations.

Run the seed script.

Do not create the application tables manually in the Supabase dashboard unless there is a deliberate debugging reason. The schema should be reproducible from Git.

## Stage 4 — Configure environment variables

Render backend:

```text
DATABASE_URL=
DIRECT_URL=          # if required by the chosen Prisma/Supabase setup
JWT_SECRET=
CORS_ORIGIN=https://shop.fahadmohamed.in
NODE_ENV=production
```

Render frontend:

```text
VITE_API_BASE_URL=https://api.fahadmohamed.in/api
```

Never put database credentials or JWT secrets into the frontend environment.

## Stage 5 — Configure CORS

Allow only the deployed frontend origin:

```text
https://shop.fahadmohamed.in
```

During local development, allow the local frontend origin as appropriate.

## Stage 6 — Verify end-to-end

Test:

```text
Browser
  ↓
shop.fahadmohamed.in
  ↓
api.fahadmohamed.in
  ↓
Render backend
  ↓
Supabase PostgreSQL
```

Verify that registration, login, products, cart and orders work against the remote database.

## Free-tier behavior to expect

Render backend:

```text
No traffic for 15 minutes
        ↓
Free service spins down
        ↓
Next API request
        ↓
Service wakes up
        ↓
First request may be slow
```

Supabase:

```text
Very low database activity for about 7 days
        ↓
Free project may be paused
        ↓
Supabase sends warning/notification
        ↓
Resume from dashboard
```

These behaviors are limitations of the free tier, not bugs in our application.

# 13. Hosting Decision — Why Render + Supabase

After evaluating the current free-tier behavior, this project should proceed with:

```text
GoDaddy
   |
   +-- fahadmohamed.in
   |       -> existing portfolio
   |
   +-- shop.fahadmohamed.in
   |       -> Render Static Site -> React
   |
   +-- api.fahadmohamed.in
           -> Render Web Service -> Node/Express
                                      |
                                      v
                              Supabase PostgreSQL
```

This is the recommended architecture for this hobby project.

### Why not put the backend inside Supabase?

Supabase can provide APIs, authentication and Edge Functions, but using those would hide some of the exact backend concepts we want to learn.

We deliberately want:

```text
React
  ↓
HTTP
  ↓
Express
  ↓
Controller/service
  ↓
Prisma
  ↓
PostgreSQL
```

That gives us a much better learning surface for REST API design, authentication, validation, error handling and API automation.

### Why Supabase instead of Render PostgreSQL?

Render's free PostgreSQL offering has important limitations, including expiration after a limited period and no free database backups. Supabase's free PostgreSQL is a better fit for a hobby database that we want to keep around while learning.

Supabase's free project may pause after a period of low activity, but it can be resumed. For this project, that is preferable to an automatically expiring database.

### Why Render instead of a serverless backend?

A traditional Express service is easier for this particular learning project because it behaves like a conventional backend server. Render can run Express directly, gives us logs and environment variables, supports Git-based deployment and custom domains, and keeps the deployment model easy to understand.

The free service sleeping after 15 minutes is an acceptable trade-off for ₹0/month.

### Why Render for the frontend too?

Keeping frontend and backend on the same hosting platform reduces deployment complexity while still giving us two separate services:

```text
Render Static Site
      ↓
React frontend

Render Web Service
      ↓
Express backend
```

This also lets us learn the difference between a static frontend deployment and a server-side API deployment.

### Important: Supabase is only the database

For the first version, do not use:

```text
Supabase Auth
Supabase Data API directly from React
Supabase Edge Functions
```

unless a later phase intentionally explores those technologies.

The first version should teach the classic architecture:

```text
Frontend → REST API → Backend → PostgreSQL
```

# 14. Domain Strategy

Current portfolio:

```text
fahadmohamed.in
```

Keep the existing portfolio untouched.

Recommended application domains:

```text
shop.fahadmohamed.in
api.fahadmohamed.in
```

GoDaddy remains the domain registrar/DNS provider.

Render hosts the applications.

Conceptually:

```text
GoDaddy DNS
     |
     +---- shop.fahadmohamed.in ----> Render Static Site
     |
     +---- api.fahadmohamed.in -----> Render Web Service
```

Render's current Hobby/free setup includes two custom domains, which is exactly what this architecture needs: one for the frontend and one for the API.

Do not move the domain away from GoDaddy just to deploy this project. DNS records are enough.

The exact DNS records should be copied from Render's custom-domain setup screen at deployment time rather than guessed in advance.

# 15. Git Strategy

Use small meaningful commits.

Examples:

```text
chore: initialize frontend
chore: initialize backend
feat: add product API
feat: add product listing
feat: add user registration
feat: add login authentication
feat: add cart API
feat: add checkout flow
test: add product API tests
test: add checkout e2e tests
ci: add github actions pipeline
deploy: configure production environment
```

Avoid:

```text
final
final2
final_latest
working
new_changes
```

---

# 16. Recommended Repository Structure

Start simple.

```text
mock-ecommerce/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── App.tsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── middleware/
│   │   ├── db/
│   │   ├── types/
│   │   └── server.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   └── package.json
│
├── tests/
│   ├── e2e/
│   └── api/
│
├── .github/
│   └── workflows/
│
├── .gitignore
└── README.md
```

Adjust this structure if the chosen deployment architecture requires it, but avoid unnecessary complexity.

---

# 17. What NOT to Build Initially

Avoid scope explosion.

Do NOT initially build:

```text
Admin dashboard
Real payment gateway
Email service
Product reviews
Wishlist
Coupons
Recommendation engine
Microservices
Redis
Kafka
Docker/Kubernetes
AI chatbot
Real shipping integration
Real SMS OTP
Social login
```

Those can become future extensions.

The core goal is:

```text
Auth
+
Products
+
Cart
+
Checkout
+
Orders
+
Database
+
REST API
+
Deployment
+
Automation
```

---

# 18. Optional Phase 2 Features

After the core system works:

## Admin

```text
/admin
```

Admin can:

```text
create product
edit product
delete/deactivate product
change stock
view orders
```

## Inventory

Prevent ordering beyond stock.

```text
stock = 5

User requests 6
    ↓
409 / validation error
```

## Pagination

```text
GET /products?page=2&limit=10
```

## Search

```text
GET /products?search=headphones
```

## Sorting

```text
GET /products?sort=price_asc
GET /products?sort=price_desc
```

## Order status

```text
PLACED
CONFIRMED
SHIPPED
DELIVERED
CANCELLED
```

## Dark mode

Only after functionality is stable.

---

# 19. Learning Checkpoints

After each milestone, stop and ask Antigravity:

> Explain the architecture of what we just built as if I am a QA Automation Engineer who knows Playwright and TypeScript but is not an experienced full-stack developer.

Then ask:

> Show me the complete request/data flow for this feature from browser → frontend → API → backend → database → response.

Then ask:

> Which files are important for this feature, and what responsibility does each file have?

Then ask:

> What would happen if this component/service/database operation failed?

This keeps the project educational rather than becoming a blind AI-generated codebase.

---

# 20. Debugging Method

When something breaks, do NOT immediately ask AI to rewrite everything.

Use this sequence:

```text
1. Reproduce
2. Read browser console
3. Read network request
4. Read API response
5. Read backend logs
6. Identify failing layer
7. Form a hypothesis
8. Ask AI to explain the likely cause
9. Make the smallest fix
10. Run the relevant test
```

Think in layers:

```text
Browser/UI
    ↓
HTTP request
    ↓
API route
    ↓
Middleware
    ↓
Controller
    ↓
Service
    ↓
ORM
    ↓
Database
```

If the browser says:

```text
Failed to fetch
```

do not immediately assume React is broken.

Check:

```text
Is backend running?
Is URL correct?
Is CORS configured?
Is HTTPS working?
Is API route correct?
```

---

# 21. Antigravity Working Rules

Give Antigravity these rules at the beginning of the project.

```text
You are helping me build a learning-focused mock e-commerce application.

I want to understand the system while you generate code.

Rules:

1. Do not generate the entire project in one giant step.
2. Work milestone by milestone.
3. Before implementing a significant feature, explain its purpose and high-level architecture.
4. Prefer simple, understandable code over clever abstractions.
5. Avoid adding dependencies unless they solve a real problem.
6. Explain important generated code at a high level after implementation.
7. Always explain how frontend, backend and database communicate.
8. Show the API request/response shape for new endpoints.
9. Tell me how to manually verify each feature.
10. Add appropriate automated tests.
11. Never use real payment processing.
12. Never store plaintext passwords.
13. Never expose secrets in frontend code or Git.
14. Never silently change architecture without explaining why.
15. If a free hosting provider has changed its pricing or limits, tell me before depending on it.
16. Prefer current stable versions of tools.
17. Keep the project small enough for one person to understand.
18. When fixing bugs, identify the root cause before making broad changes.
19. Keep README documentation updated.
20. At the end of each milestone, provide:
    - What we built
    - How it works
    - Important files
    - Data flow
    - How to test it
    - What I should understand before continuing
```

---

# 22. Initial Antigravity Prompt

Paste this first:

```text
I want to build a learning-focused mock e-commerce web application from scratch.

This is NOT a production commercial store and must NEVER process real payments.

My goal is to learn how a complete full-stack application works while using AI to help generate the code.

My existing background:
- QA Automation Engineer
- Strong experience with Java Selenium
- Around 1 year of Playwright + TypeScript
- Some RestAssured/API testing experience
- I am not an experienced full-stack developer

I want to learn:
- React
- TypeScript full-stack development
- Node.js
- Express
- REST APIs
- PostgreSQL
- ORM
- Authentication
- Frontend/backend communication
- Deployment
- DNS/custom subdomains
- CI/CD
- Playwright end-to-end testing

Target domain:
fahadmohamed.in

Recommended application domains:
shop.fahadmohamed.in
api.fahadmohamed.in

The portfolio currently lives on the main domain, so do not break it.

The application should eventually support:

1. Registration
2. Login/logout
3. Product catalogue
4. Product details
5. Search/filter/sort
6. Cart
7. Checkout
8. Mock payment
9. Order creation
10. Order history
11. User profile
12. Basic inventory handling
13. REST APIs
14. PostgreSQL persistence
15. Playwright UI/API tests
16. GitHub Actions CI/CD
17. Free-tier deployment

Preferred stack:

Frontend:
React + TypeScript + Vite

Backend:
Node.js + TypeScript + Express

Database:
PostgreSQL

ORM:
Prisma.
Use Supabase only as the PostgreSQL provider. Do not use Supabase Auth or direct frontend-to-Supabase data access in the initial implementation.
Configure Prisma using the current Supabase connection guidance.

Validation:
Zod or another lightweight TypeScript validation library.

Testing:
Playwright + TypeScript.
Use component/unit tests only where useful.

Source control:
Git + GitHub.

Hosting:
Use this architecture unless current free-tier changes make it impossible:
- Frontend: Render Static Site
- Backend: Render Free Web Service
- Database: Supabase Free PostgreSQL
- Domain/DNS: GoDaddy
Verify current pricing and limits before deployment.

Architecture:

shop.fahadmohamed.in
        |
        | HTTPS REST API
        v
api.fahadmohamed.in
        |
        v
PostgreSQL

I want this to be a modular but understandable monolithic application, NOT microservices.

Important learning rule:

Do NOT build the entire project in one response.

Build it in milestones.

For every milestone:
1. Explain the goal.
2. Explain the architecture at a high level.
3. Implement it.
4. Explain the important files.
5. Explain the request/data flow.
6. Give me commands to run it.
7. Give me manual verification steps.
8. Add/update tests where appropriate.
9. Update README documentation.
10. Tell me what I should understand before proceeding.

Do not explain every line of code. I mainly want to understand:
- what each major component does
- why it exists
- how data moves
- how the pieces connect
- what happens when something fails

Start with Phase 0 only.

Before writing code, inspect the current workspace and tell me:
- what files/projects already exist
- whether this is an empty workspace
- what Node/npm/Git versions are available
- whether there is already a Git repository

Then propose the exact Phase 0 setup.

Do not make changes until you have explained the Phase 0 plan.
```

---

# 23. Subsequent Milestone Prompt Pattern

After completing a milestone, use:

```text
The previous milestone is complete.

Before making changes, review the current project and explain:

1. What we currently have.
2. What the application architecture looks like now.
3. What the next milestone adds.
4. Which existing components/files will be affected.
5. How the new feature will communicate with existing components.

Then implement only the next milestone.

After implementation:
- Explain the important files.
- Show the request/data flow.
- Show API request/response examples if applicable.
- Explain how to manually test it.
- Add/update automated tests.
- Run relevant tests/typecheck/build.
- Update README.
- Tell me what I should understand before starting the next milestone.

Do not rewrite working parts unnecessarily.
```

---

# 24. Example Learning Questions

Use these whenever something is unclear.

### React

```text
Why does this component re-render?
What is stored in state here?
Why is this state needed?
What causes this API call?
```

### Backend

```text
What is the difference between a route, controller and service here?
Why do we need middleware?
Where is the request body parsed?
Where is authentication checked?
```

### Database

```text
What SQL operation is the ORM performing here?
What is the relationship between these tables?
Why is this a foreign key?
Why do we need a transaction?
```

### Authentication

```text
Where is the user identity stored?
How does the backend know which user is making this request?
How is the password verified?
Why isn't the password stored directly?
```

### Frontend/API

```text
What exact HTTP request is being made?
What JSON is sent?
What JSON comes back?
Where does that response get stored?
What causes the UI to update?
```

### Deployment

```text
Where is this code running?
How does shop.fahadmohamed.in reach the frontend?
How does the frontend reach api.fahadmohamed.in?
How does the API reach PostgreSQL?
Where are production environment variables stored?
```

---

# 25. Final Target

The finished project should demonstrate this complete chain:

```text
                         USER
                          |
                          v
                shop.fahadmohamed.in
                          |
                     React UI
                          |
                    HTTP / JSON
                          |
                          v
                api.fahadmohamed.in
                          |
                     Express API
                          |
                  Auth / Validation
                          |
                       Service
                          |
                        ORM
                          |
                          v
                     PostgreSQL
                          |
                          v
                       Response
                          |
                          v
                    React State
                          |
                          v
                         UI
```

And the testing chain:

```text
                 Playwright
                     |
          +----------+----------+
          |                     |
       Browser               API
          |                     |
          +----------+----------+
                     |
                 Application
                     |
                 PostgreSQL
```

And the delivery chain:

```text
Developer
   |
   v
Git commit
   |
   v
GitHub
   |
   v
GitHub Actions
   |
   +--> Typecheck
   +--> Lint
   +--> Tests
   +--> Build
   |
   v
Deployment
   |
   v
shop.fahadmohamed.in
```

---

# 26. Definition of Done

The project is considered complete when:

- [ ] Portfolio on `fahadmohamed.in` still works.
- [ ] E-commerce application is available on its own subdomain/path.
- [ ] User can register.
- [ ] User can log in.
- [ ] Passwords are hashed.
- [ ] User can browse products.
- [ ] User can search/filter products.
- [ ] User can view product details.
- [ ] User can add products to cart.
- [ ] User can change quantities.
- [ ] User can remove products.
- [ ] User can checkout.
- [ ] Server calculates authoritative order totals.
- [ ] Mock payment works without real money.
- [ ] Orders are persisted.
- [ ] User can view order history.
- [ ] Users cannot access another user's orders.
- [ ] Database migrations work.
- [ ] Database seed data works.
- [ ] API errors are handled.
- [ ] Frontend handles loading/error/empty states.
- [ ] Playwright UI tests exist.
- [ ] API tests exist.
- [ ] Negative test cases exist.
- [ ] GitHub Actions runs automated checks.
- [ ] Application is deployed.
- [ ] Production environment variables are configured securely.
- [ ] README explains architecture and setup.
- [ ] I can explain the basic end-to-end data flow.

---

# 27. Future Portfolio Value

Once complete, this project can become a strong portfolio demonstration:

```text
FULL-STACK MOCK E-COMMERCE PLATFORM

React + TypeScript
Node.js + Express
PostgreSQL
REST APIs
Authentication
Playwright
API Testing
CI/CD
GitHub Actions
Cloud Deployment
```

More importantly, it gives me a practical system against which I can demonstrate:

```text
UI automation
API automation
database validation
authentication testing
negative testing
end-to-end testing
CI/CD
test architecture
```

The application itself is not the final goal.

The real goal is to understand:

> How a modern web application works from browser → frontend → API → backend → database → response, and how an automation engineer can test every layer.
