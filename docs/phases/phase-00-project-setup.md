# Phase 00: Project Setup & Monorepo Foundation

## 1. Phase Overview & Purpose

The goal of Phase 0 is to initialize the physical repository structure and create an organized workspace for both the frontend (React + Vite + TypeScript) and the backend (Node.js + Express + TypeScript).

Before writing features, we must establish:
1. Isolated project folders for client (`frontend/`) and server (`backend/`).
2. Type-checking configurations (`tsconfig.json`) to enforce compile-time safety.
3. Clean Git tracking rules (`.gitignore`) so dependency directories (`node_modules`) and sensitive keys (`.env`) are never committed.
4. Environment variable templates (`.env.example`).

---

## 2. The QA Automation Perspective

Coming from Java, Selenium, Playwright, and RestAssured, here is how the Node.js ecosystem maps to what you already know:

| Java / QA Ecosystem | Node.js / Full-Stack Ecosystem | Explanation |
| :--- | :--- | :--- |
| **JDK (Java Development Kit)** (e.g. Java 17/21) | **Node.js** (e.g. Node 20 LTS) | The runtime engine that compiles/executes code outside a web browser. |
| **Maven (`pom.xml`) / Gradle (`build.gradle`)** | **npm (`package.json`)** | Manages dependencies (libraries) and defines command-line build/run scripts. |
| **`mvn clean test` / `gradle test`** | **`npm run dev` / `npm test`** | Executes scripts defined inside `package.json` under the `"scripts"` block. |
| **Java strongly-typed compiler (`javac`)** | **TypeScript compiler (`tsc`)** | Analyzes type signatures (`string`, `number`, interfaces) before execution to prevent null-pointer/type bugs. |
| **Black-box Test Execution** | **Local Development Server** | Instead of testing a live remote URL, you run the actual server (`localhost:5000`) and client (`localhost:5173`) locally on your machine. |

---

## 3. High-Level Architecture for Phase 0

```text
shop.fahadmohamed.in/ (Workspace Root)
│
├── .gitignore                    # Ensures node_modules and .env are never committed
├── README.md                     # Project overview and run instructions
├── docs/                         # Learning roadmaps and phase guides
│   └── phases/
│
├── frontend/                     # Client Application
│   ├── src/
│   │   ├── App.tsx               # Root React component
│   │   ├── main.tsx              # React mounting entrypoint
│   │   └── index.css             # Design tokens and CSS reset
│   ├── index.html                # Entrypoint HTML document
│   ├── vite.config.ts            # Vite dev-server & bundler config
│   ├── tsconfig.json             # Frontend TypeScript rules
│   ├── .env.example              # Frontend environment template
│   └── package.json              # Frontend dependencies & scripts
│
└── backend/                      # REST API Server
    ├── src/
    │   └── server.ts             # Express server entrypoint
    ├── tsconfig.json             # Backend TypeScript rules
    ├── .env.example              # Backend environment template
    └── package.json              # Backend dependencies & scripts
```

---

## 4. Key Concepts Explained Simply

### What is Node.js?
In standard web browsing, JavaScript executes inside Chrome or Safari's engine. Node.js took Chrome's V8 engine and wrapped it in C++ system libraries, allowing JavaScript/TypeScript to run directly on an operating system (Windows, Linux, macOS). Because of Node, we can write backend web servers, file-system utilities, and build scripts in JavaScript/TypeScript.

### What is npm?
`npm` (Node Package Manager) is bundled with Node.js. It performs two duties:
1. **Dependency Manager:** Downloads third-party packages (like `express` for HTTP routing, `zod` for validation) into the local `node_modules` folder.
2. **Task Runner:** Runs scripts specified in `package.json` (such as `npm run dev` or `npm run build`).

### What is Vite?
Vite (French for "quick", pronounced *veet*) is the modern build tool and development server for frontend web development.
- **In Development:** It serves source files natively over standard browser ES modules (ESM) without bundling everything up front, resulting in instant startup and sub-second Hot Module Replacement (HMR).
- **In Production:** It compiles, minifies, and bundles your React/TypeScript code into static HTML, CSS, and JS files ready to deploy on any web host.

### What is TypeScript?
JavaScript is dynamically typed (a variable can hold a number, then be assigned a string, causing runtime errors). TypeScript adds a static type system on top of JavaScript. The TypeScript compiler (`tsc`) validates your code at compile time. Browsers and Node.js don't execute TypeScript directly; TypeScript compiles down into standard JavaScript.

### What is the difference between Frontend and Backend?
- **Frontend (Client-side):** Runs inside the user's browser. It renders UI, captures clicks and keypresses, manages local UI state, and dispatches HTTP network requests.
- **Backend (Server-side):** Runs on a server or cloud container. It listens for incoming HTTP requests, validates tokens and input data, queries the database, executes business logic, and returns authoritative HTTP responses.

---

## 5. Implementation Details

### Step 1: Upgrading Node to v20 LTS
Run in terminal:
```powershell
nvm install 20.18.0
nvm use 20.18.0
node -v   # Should output v20.18.0
npm -v    # Should output v10.x.x
```

### Step 2: Backend Scaffolding
Create `backend/package.json`:
- Dependencies: `express`, `cors`, `dotenv`, `zod`
- Dev Dependencies: `typescript`, `@types/node`, `@types/express`, `@types/cors`, `tsx`
- Scripts:
  - `"dev"`: `"tsx watch src/server.ts"` (runs TypeScript directly with auto-reload on file save)
  - `"build"`: `"tsc"` (compiles TypeScript to `dist/`)
  - `"start"`: `"node dist/server.js"` (production runner)

Create `backend/src/server.ts`:
- Sets up Express instance.
- Adds CORS middleware configured for frontend origin.
- Adds JSON body parser.
- Adds `GET /health` returning `{ status: "ok", timestamp: ... }`.
- Adds `GET /api` returning welcome message.
- Binds to `process.env.PORT || 5000`.

### Step 3: Frontend Scaffolding
Create `frontend/package.json`:
- Dependencies: `react`, `react-dom`, `lucide-react`
- Dev Dependencies: `vite`, `@vitejs/plugin-react`, `typescript`, `@types/react`, `@types/react-dom`
- Scripts:
  - `"dev"`: `"vite"` (starts local dev server at `http://localhost:5173`)
  - `"build"`: `"tsc && vite build"` (verifies types and compiles production bundle)
  - `"preview"`: `"vite preview"`

---

## 6. Verification Plan & QA Checks

### Manual Verification
1. Open terminal 1:
   ```powershell
   cd backend
   npm run dev
   ```
   Verify console prints: `Server running on port 5000`.
2. Test backend endpoints with curl or browser:
   - `http://localhost:5000/health` &rarr; Returns `200 OK` with JSON `{ "status": "ok" }`.
   - `http://localhost:5000/api` &rarr; Returns `200 OK` with API welcome message.
3. Open terminal 2:
   ```powershell
   cd frontend
   npm run dev
   ```
   Verify console prints: `Local: http://localhost:5173/`.
4. Open browser at `http://localhost:5173`:
   - Verify page renders cleanly without JavaScript console errors.
   - Verify network tab shows successful connection to backend.

---

## 7. Learning Checkpoint & Self-Test Questions

Before proceeding to Phase 1, confirm you can answer these questions:
1. *Why can't browsers run TypeScript files (`.ts` or `.tsx`) directly?*
   *(Answer: Browsers only have a JavaScript engine; TypeScript must be compiled/transpiled into standard JavaScript).*
2. *What is `node_modules` and why is it listed in `.gitignore`?*
   *(Answer: It contains all downloaded third-party libraries. It can be gigabytes in size and is reproducible anywhere using `npm install`, so committing it to Git is redundant and poor practice).*
3. *What does `tsx watch src/server.ts` do during backend development?*
   *(Answer: It runs the TypeScript server code on the fly and watches files, restarting the server instantly whenever you save changes).*
