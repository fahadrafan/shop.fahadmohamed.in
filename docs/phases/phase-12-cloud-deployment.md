# Phase 12: Cloud Deployment, Custom Subdomains & Free-Tier Hosting

## 1. Phase Overview & Purpose

In Phase 12, we deploy the complete system to the public internet for **₹0/month** on your custom subdomains:
- Frontend: `https://shop.fahadmohamed.in` (Render Static Site)
- Backend: `https://api.fahadmohamed.in` (Render Free Web Service)
- Database: Managed PostgreSQL on **Supabase**
- DNS: Managed via **GoDaddy**
- Ensuring the existing portfolio on `https://fahadmohamed.in` remains 100% untouched.

---

## 2. Target Production Architecture

```text
                                GoDaddy DNS
                                     │
           ┌─────────────────────────┴─────────────────────────┐
           │                                                   │
           ▼                                                   ▼
   shop.fahadmohamed.in                                api.fahadmohamed.in
   CNAME -> Render Static Site                         CNAME -> Render Web Service
           │                                                   │
           ▼                                                   ▼
  [ React Production Bundle ]                         [ Node / Express API ]
  (Static HTML / CSS / JS)                            (Listening on PORT env)
           │                                                   │
           │  HTTPS REST Requests                              │  Prisma Connection
           └──────────────────────────────────────────────────>│
                                                               ▼
                                                      [ Supabase PostgreSQL ]
```

---

## 3. Step-by-Step Deployment Guide

### Stage 1: Production Database Setup (Supabase)
1. In the Supabase Dashboard, create a project: `faha-mock-ecommerce-prod`.
2. Retrieve the production connection string.
3. In terminal, run production migrations:
   ```powershell
   DATABASE_URL="<supabase-prod-url>" npx prisma migrate deploy
   DATABASE_URL="<supabase-prod-url>" npx prisma db seed
   ```

### Stage 2: Backend API Deployment (Render Web Service)
1. Go to [render.com](https://render.com) &rarr; **New Web Service**.
2. Connect your GitHub repository: `fahadrafan/shop.fahadmohamed.in`.
3. Configure settings:
   - **Root Directory:** `backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
4. Add Environment Variables:
   - `DATABASE_URL`: Your Supabase connection string.
   - `JWT_SECRET`: A secure random 64-character secret.
   - `CORS_ORIGIN`: `https://shop.fahadmohamed.in`
   - `NODE_ENV`: `production`
5. Note the assigned Render URL (e.g., `faha-api.onrender.com`).

### Stage 3: Frontend Deployment (Render Static Site)
1. In Render &rarr; **New Static Site**.
2. Connect the same GitHub repository.
3. Configure settings:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Add Environment Variable:
   - `VITE_API_BASE_URL`: `https://api.fahadmohamed.in/api`
5. Note the assigned Render URL (e.g., `faha-shop.onrender.com`).

### Stage 4: DNS Configuration (GoDaddy)
Log in to your GoDaddy DNS Management for `fahadmohamed.in`:
- Add CNAME record:
  - **Type:** `CNAME`
  - **Name / Host:** `shop`
  - **Value / Points to:** `<your-render-frontend-url>.onrender.com`
  - **TTL:** 1 Hour
- Add CNAME record:
  - **Type:** `CNAME`
  - **Name / Host:** `api`
  - **Value / Points to:** `<your-render-backend-url>.onrender.com`
  - **TTL:** 1 Hour

Render automatically provisions and renews free SSL/TLS certificates (HTTPS) for both subdomains!

---

## 4. Free-Tier Behaviors & Expectations

Because this project runs strictly at **₹0 cost**, expect these platform behaviors:

1. **Render Cold Starts:**
   - Free Web Services spin down after 15 minutes of zero inbound traffic.
   - When a user visits `shop.fahadmohamed.in` after an idle period, the first API request might take **45–60 seconds** while the container wakes up.
   - *This is normal behavior for free hosting, not an application bug!*
2. **Supabase Inactivity Pausing:**
   - Supabase automatically pauses free databases after 7 days of inactivity.
   - You can unpause it in 10 seconds via the Supabase dashboard.
3. **No File Persistence:**
   - Render containers have ephemeral disks; any file written to disk disappears on reboot. Our application correctly persists all data inside Supabase PostgreSQL.

---

## 5. End-to-End Production Verification Checklist

- [ ] `https://fahadmohamed.in` &rarr; Personal portfolio loads normally.
- [ ] `https://shop.fahadmohamed.in` &rarr; E-commerce store loads over secure HTTPS.
- [ ] `https://api.fahadmohamed.in/health` &rarr; Returns `{"status":"ok"}`.
- [ ] Register a new live user on production.
- [ ] Browse catalogue, add item to cart, place a mock order.
- [ ] Verify order appears in order history.
- [ ] Run Playwright tests against production URL:
  ```powershell
  BASE_URL=https://shop.fahadmohamed.in npx playwright test
  ```

---

## 6. Learning Checkpoint & Self-Test Questions

1. *How does adding CNAME records in GoDaddy connect your domain to Render?*
   *(Answer: A CNAME (Canonical Name) record is an alias that routes requests from your subdomain (e.g. `shop.fahadmohamed.in`) to the target host (e.g. `app.onrender.com`) without affecting other DNS records).*
2. *Why must `VITE_API_BASE_URL` be configured during the frontend build step?*
   *(Answer: Vite embeds environment variables starting with `VITE_` directly into the static JavaScript files at compile time; they cannot be changed at runtime like backend environment variables).*
3. *Why does the portfolio on `fahadmohamed.in` remain unaffected by this deployment?*
   *(Answer: DNS subdomains (`shop` and `api`) are routed separately via specific host records. The apex domain (`@` / `fahadmohamed.in`) continues pointing to its existing web host).*
