# express-breeze

Laravel Breeze, but for Express. One command scaffolds a complete JWT
authentication system — **front and back fully separated, and you write
nothing by hand**: the installer generates every file, wires the React
app, creates both `.env` files (with a real generated JWT secret), and
can even set up Tailwind for you after asking in the terminal.

## Installation — step by step

### Full stack (backend + React frontend)

```bash
# 1. Create the project and the React client
mkdir my-app
cd my-app
npm init -y
npm create vite@latest client -- --template react
cd client && npm install && cd ..

# 2. Get express-breeze
npm install github:khalil-elqaddabi/express-breeze

# 3. Install — it will ask: "Do you want Tailwind CSS set up?" (Y/n)
npx express-breeze install --react

# 4. Run the backend (MongoDB must be running)
cd server
npm start
# -> http://localhost:5000

# 5. Run the frontend (second terminal)
cd ../client
npm run dev
# -> http://localhost:5173 — register your first user 🎉
```

That's all. No file to edit, no code to copy. Steps 4–5 are the only
commands after the installer.

### Backend only

```bash
mkdir my-api && cd my-api && npm init -y
npm install github:khalil-elqaddabi/express-breeze
npx express-breeze install
cd server && npm start
```

Add the frontend later by creating the Vite client and re-running
`npx express-breeze install --react` — existing backend files are
skipped, only the frontend is added.

### Installer options

```bash
npx express-breeze install --react            # full stack, asks about Tailwind
npx express-breeze install --react --tailwind # full stack, Tailwind, no question
npx express-breeze install --react --no-tailwind
npx express-breeze install                    # backend only (server/)
npx express-breeze install --flat             # old layout: backend in the root
npx express-breeze install --no-install       # copy files only, skip npm install
```

## What the installer does for you

**Backend → `server/`** (all dependencies installed inside it)
- `server.js` — ready to run: Express, CORS (5173 + 5174), cookie-parser, routes mounted
- `config/db.js`, `models/User.js`, `controllers/authController.js`,
  `middleware/auth.js` (`protect` + `authorize`), `routes/authRoutes.js`,
  `utils/sendTokenResponse.js`
- `package.json` (created if missing)
- `.env` **created with a generated JWT secret** + `.env.example`
  (edit `.env` only if your MongoDB isn't at `mongodb://127.0.0.1:27017`)

**Frontend → `client/src/`** (with `--react`)
- Pages: Login, Register, ForgotPassword, ResetPassword, Profile, Dashboard
- `context/AuthContext.jsx`, `services/api.js`, `components/` (Navbar,
  ProtectedRoute, AuthLayout, ui.js)
- **Wiring written automatically**: `App.jsx` (routes) and `main.jsx`
  (BrowserRouter + AuthProvider) — the Vite starter versions are backed
  up as `App.jsx.bak` / `main.jsx.bak`
- `.env` created with `VITE_API_URL=http://localhost:5000/api`
- `react-router-dom` installed

**Tailwind (your choice in the terminal)**
- Installs `tailwindcss` + `@tailwindcss/vite` as dev dependencies
- Patches `vite.config.js` (original backed up as `vite.config.js.bak`)
- Writes `src/index.css` with `@import "tailwindcss";` (original backed up)

Existing files are never silently overwritten: generated auth files are
skipped if present, and replaced starter files always get a `.bak`.

## Project shape

```
my-app/
├── server/     Express + MongoDB/Mongoose + JWT backend
└── client/     React + Vite frontend (Neon Gaming UI — black + cyan/magenta glow)
```

## Endpoints

| Method | Route | Access |
|---|---|---|
| POST | `/api/auth/register` | public |
| POST | `/api/auth/login` | public |
| GET | `/api/auth/logout` | private |
| GET | `/api/auth/me` | private |
| PUT | `/api/auth/updatedetails` | private |
| PUT | `/api/auth/updatepassword` | private |
| POST | `/api/auth/forgotpassword` | public |
| PUT | `/api/auth/resetpassword/:resettoken` | public |

Notes:
- No migration step — Mongoose creates the `users` collection on first register.
- Passwords are hashed with bcrypt and never returned (`select: false`).
- Reset tokens are stored hashed (sha256) and expire in 10 minutes.
  `forgotPassword` returns the token in the response in dev only —
  wire up Nodemailer where the `TODO` is marked to email it for real.
- The UI theme is **Neon Gaming**: near-black `#050510` background, dark
  cards, cyan → fuchsia gradient buttons with a glow, gradient headings.
  It's pure Tailwind classes driven by `client/src/components/ui.js` and
  `AuthLayout.jsx` — change the tokens there to retheme everything.
  If you skip Tailwind, the pages still work — they just render unstyled.
