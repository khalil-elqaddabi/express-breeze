# express-breeze

Laravel Breeze, but for Express. One command scaffolds a complete JWT
authentication system into your existing Express + MongoDB project —
the code lands in *your* project and is yours to edit, exactly like Breeze.

## The Breeze comparison

| Laravel Breeze | express-breeze |
|---|---|
| `composer require laravel/breeze --dev` | `npm install express-breeze` *(local use: see below)* |
| `php artisan breeze:install` | `npx express-breeze install` |
| `php artisan migrate` | *nothing — Mongoose creates the `users` collection on first register* |
| `npm install && npm run dev` | the installer already runs `npm install` for the auth deps |

## Usage

From inside your Express project:

```bash
# 1. get the package into the project (once published to npm, or locally for now)
npm install <path-or-npm-name>

# 2. run the installer — the breeze:install moment
npx express-breeze install

# options:
npx express-breeze install --src         # put backend files under ./src/
npx express-breeze install --react       # + React frontend (see below)
npx express-breeze install --react=myapp # + React frontend into ./myapp
npx express-breeze install --no-install  # copy files only, skip npm install
```

## React frontend (`--react`) — v1.1.0

Like choosing the React stack in `breeze:install`:

```bash
npx express-breeze install --react
```

The installer finds your Vite React app in `./client`, then `./frontend`,
otherwise uses `./client`, installs `react-router-dom`, and scaffolds
into its `src/`:

```
context/AuthContext.jsx      user state, login/register/logout, loads /me on mount
services/api.js              fetch wrapper (Bearer token + cookie, VITE_API_URL)
components/ProtectedRoute.jsx  redirects guests to /login
components/Navbar.jsx        user-aware nav with logout
pages/Login.jsx  Register.jsx  ForgotPassword.jsx  ResetPassword.jsx
pages/Profile.jsx            update details + change password
pages/Dashboard.jsx          protected starter page
App.example.jsx              ready-made routes — copy into your App.jsx
                             (your App.jsx is never overwritten)
```

Wire it up (also printed by the installer):

```jsx
// src/main.jsx
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
<BrowserRouter><AuthProvider><App /></AuthProvider></BrowserRouter>
```

Then copy the routes from `src/App.example.jsx` into `src/App.jsx`, and set
`VITE_API_URL` in the frontend `.env` (default `http://localhost:5000/api`).
Pages are styled with Tailwind classes, like Breeze — restyle freely.

Then:

1. Copy `.env.example` → `.env` and set `JWT_SECRET` (+ your `MONGO_URI`).
2. Add to your server file:

```js
const cookieParser = require('cookie-parser');
app.use(cookieParser());
app.use('/api/auth', require('./routes/authRoutes'));
```

3. Start your server and register your first user.

## What you get

```
models/User.js               name, email, hashed password, role (user/admin),
                             reset-token fields, matchPassword(), JWT signer
controllers/authController.js register, login, logout, getMe, updateDetails,
                             updatePassword, forgotPassword, resetPassword
middleware/auth.js           protect (Bearer token or httpOnly cookie)
                             authorize('admin', ...) for roles
routes/authRoutes.js         all routes mounted under /api/auth
utils/sendTokenResponse.js   JWT + httpOnly cookie response helper
.env.example                 JWT_SECRET, JWT_EXPIRE, JWT_COOKIE_EXPIRE
```

Dependencies installed for you: `bcryptjs`, `jsonwebtoken`, `cookie-parser`.
Assumes you already have: `express`, `mongoose`, `dotenv`.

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
- Passwords are hashed with bcrypt and never returned (`select: false`).
- Reset tokens are stored hashed (sha256) and expire in 10 minutes.
  `forgotPassword` returns the token in the response in dev only —
  wire up Nodemailer where the `TODO` is marked to email it for real.
- Existing files are never overwritten — the installer skips them.
