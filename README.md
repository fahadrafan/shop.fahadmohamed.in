# Faha Shop — Full-Stack Mock E-Commerce Platform

A realistic mock e-commerce web application built from scratch to master modern full-stack development, PostgreSQL, REST APIs, authentication, and Playwright automation.

> ⚠️ **Educational / Mock Store:** This application is strictly a learning project and will **never** process real payments or collect payment card data.

---

## 🏛️ Target Architecture

- **Frontend:** React + TypeScript + Vite &rarr; Hosted at `https://shop.fahadmohamed.in` (Render Static Site)
- **Backend:** Node.js + Express + TypeScript &rarr; Hosted at `https://api.fahadmohamed.in` (Render Free Web Service)
- **Database:** PostgreSQL &rarr; Hosted on Supabase (accessed strictly via Express + Prisma ORM)
- **Testing:** Playwright + TypeScript (E2E UI & API automation)
- **DNS:** GoDaddy Custom Subdomains

---

## 📁 Repository Structure

```text
shop.fahadmohamed.in/
│
├── frontend/               # React + TypeScript + Vite client application
├── backend/                # Node.js + Express + TypeScript REST API
├── tests/                  # Playwright E2E and API test suites (Phase 9)
├── docs/                   # Detailed phase-by-phase learning guides
│   ├── phases/             # 13 dedicated phase documentation files
│   └── prototype/          # Standalone Figma-style interactive prototype
├── .gitignore
├── faha_mock_ecommerce_learning_plan.md
└── README.md
```

---

## 🚀 Quick Start (Development)

### Prerequisites
- **Node.js:** `v20.x` LTS or newer
- **npm:** `v10.x` or newer

### 1. Running the Backend API
```powershell
cd backend
npm install
npm run dev
# Server will run on http://localhost:5000
# Health check: http://localhost:5000/health
```

### 2. Running the Frontend Client
```powershell
cd frontend
npm install
npm run dev
# Client will run on http://localhost:5173
```

---

## 📚 Learning Curriculum & Documentation

Detailed guides tailored for QA Engineers learning full-stack development are available in [`docs/phases/`](./docs/phases/README.md).
