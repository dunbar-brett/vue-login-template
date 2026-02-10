# Vue Login Template

A reusable login portal template built with **Vue 3**, **TypeScript**, **Vite**, **Vue Router**, **Vuex**, and **TailwindCSS**. It includes login and registration pages, auth state management, route guards, and a mock API that stores user data in a JSON file. The frontend is structured so you can plug in your own API server later.

---

## Prerequisites

- **Node.js** 18.x or 20.x (LTS recommended)
- **npm** (comes with Node) or **yarn** / **pnpm**

To check your versions on a new machine:

```bash
node -v   # e.g. v20.x.x
npm -v    # e.g. 10.x.x
```

If Node.js is not installed, download it from [nodejs.org](https://nodejs.org/) or use a version manager like [nvm](https://github.com/nvm-sh/nvm).

---

## Step-by-Step: Install and Run on a New PC

### 1. Clone or copy the project

```bash
git clone <repository-url> vue-login-template
cd vue-login-template
```

Or copy the project folder onto the new machine and open a terminal in that folder.

### 2. Install dependencies

From the project root:

```bash
npm install
```

This installs Vue, Vue Router, Vuex, Vite, TailwindCSS, TypeScript, and the other dependencies listed in `package.json`.

### 3. (Optional) Configure environment

To override the API base URL (e.g. for a different backend):

```bash
cp .env.example .env
```

Then edit `.env` and set `VITE_API_BASE_URL` if needed. By default, the app uses `http://localhost:3001/api` (the included mock server).

### 4. Start the mock API server (JSON file storage)

In a **first terminal**, start the mock server so the app can register and log in users (data is stored in `server/data/users.json`):

```bash
npm run server
```

You should see something like:

```
Mock API server running at http://localhost:3001
User data is stored in: /path/to/project/server/data/users.json
```

Leave this terminal running.

### 5. Start the frontend dev server

In a **second terminal**, from the same project root:

```bash
npm run dev
```

Vite will start the app, usually at **http://localhost:5173**.

### 6. Use the app

- Open **http://localhost:5173** in your browser.
- Use **Register** to create an account (name, email, password).
- Use **Login** to sign in with that account.
- After login you’ll be redirected to the **Dashboard**. You can log out from the header.

---

## Scripts Reference

| Command           | Description                                                |
|------------------|------------------------------------------------------------|
| `npm run dev`    | Start Vite dev server (frontend only)                      |
| `npm run server` | Start mock API server (writes to `server/data/users.json`) |
| `npm run build`  | Build for production (`dist/`)                             |
| `npm run type-check` | Run TypeScript type checking (no emit)                |
| `npm run preview`| Serve the production build locally                        |

For full functionality (login/register), run **both** `npm run server` and `npm run dev`.

---

## Project Structure (scalable for more pages and features)

```
vue-login-template/
├── public/                 # Static assets (e.g. favicon)
├── server/                 # Mock API (replace with your own backend)
│   ├── data/
│   │   └── users.json      # User data (created when you register)
│   └── index.js            # Mock auth endpoints
├── src/
│   ├── assets/             # Global CSS, images
│   ├── layouts/            # AuthLayout, AppLayout
│   ├── router/             # Vue Router config and auth guards
│   ├── services/
│   │   └── api/            # API client (auth); add more for your API
│   ├── store/              # Vuex store
│   │   ├── modules/        # auth module; add more modules as needed
│   │   └── types.ts
│   ├── types/              # Shared TypeScript types
│   ├── views/              # Page components (Login, Register, Dashboard, etc.)
│   ├── App.vue
│   └── main.ts
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

- **Add pages:** Create a new component in `src/views/`, add a route in `src/router/index.ts` (under the existing layout or a new one), and link to it from the layout or other views.
- **Add state:** Add a new Vuex module under `src/store/modules/` and register it in `src/store/index.ts`.
- **Call your API:** Use or extend `src/services/api/` (e.g. `auth.ts`, `config.ts`). Point `VITE_API_BASE_URL` to your real API when ready.

---

## Integrating Your Own API

1. **Base URL:** Set `VITE_API_BASE_URL` in `.env` to your API’s base URL (e.g. `https://api.yourapp.com`).
2. **Endpoints:** The app expects these auth endpoints. Implement them on your server (or adapt the client to match your API):
   - `POST /api/auth/register` — body: `{ email, password, name }` → returns `{ user, token }`
   - `POST /api/auth/login` — body: `{ email, password }` → returns `{ user, token }`
   - `GET /api/auth/me` — header: `Authorization: Bearer <token>` → returns `user`
3. **Auth client:** Types and usage are in `src/services/api/auth.ts` and `src/store/modules/auth.ts`. Swap or extend the `authApi` implementation to match your backend (e.g. different response shape or error format).

The mock server is for development only; it stores passwords in plain text in a JSON file. Do not use it in production.

---

## Tech Stack

- **Vue 3** – UI framework  
- **TypeScript** – Typing  
- **Vite** – Build and dev server  
- **Vue Router** – Routing and auth guards  
- **Vuex** – Global state (auth)  
- **TailwindCSS** – Styling  

---

## License

Use and modify as needed for your project.
