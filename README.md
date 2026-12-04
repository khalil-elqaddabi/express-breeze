# express-breeze

Laravel Breeze, but for Express. One command scaffolds a complete JWT
authentication system into a new project — **front and back fully
separated**, the code lands in *your* project and is yours to edit,
exactly like Breeze.

## The Breeze comparison

| Laravel Breeze | express-breeze |
|---|---|
| `composer require laravel/breeze --dev` | `npm install express-breeze` |
| `php artisan breeze:install` | `npx express-breeze install --react` |
| `php artisan migrate` | *nothing — Mongoose creates the `users` collection on first register* |
| `npm install && npm run dev` | the installer already runs `npm install` for you, in both folders |

## What you get (v1.2)

```
my-project/
├── server/                     Express backend — nothing else lives here
│   ├── server.js               ready to run (Express, CORS, cookie-parser)
│   ├── config/db.js            MongoDB connection
│   ├── models/User.js          name, email, hashed password, role, reset tokens
│   ├── controllers/authController.js
│   ├── middleware/auth.js      protect + authorize('admin', ...)
│   ├── routes/authRoutes.js    everything under /api/auth
│   ├── utils/sendTokenResponse.js
│   ├── package.json            created for you if missing
│   └── .env.example            PORT, MONGO_URI, JWT_SECRET, JWT_EXPIRE, JWT_COOKIE_EXPIRE
└── client/                     React frontend (--react)
    └── src/
        ├── context/AuthContext.jsx
        ├── services/api.js
        ├── components/  Navbar, ProtectedRoute, AuthLayout, ui.js
        ├── pages/       Login, Register, ForgotPassword, ResetPassword,
        │                Profile, Dashboard
        └── App.example.jsx     ready-made routes (your App.jsx is never overwritten)
```

## Usage

```bash
# in your (new) project root, with a Vite React app in ./client
npm install express-breeze        # or: npm install github:khalil-elqaddabi/express-breeze
npx express-breeze install --react

# options:
npx express-breeze install               # backend only, into server/
npx express-breeze install --react=app   # frontend into ./app instead of ./client
npx express-breeze install --flat        # old v1.1 layout: backend in the root
npx express-breeze install --no-install  # copy files only, skip npm install
```

Run it:

```bash
cd server && cp .env.example .env   # set MONGO_URI + JWT_SECRET
npm start                            # http://localhost:5000

cd ../client && npm run dev          # http://localhost:5173
```

The generated `server.js` already allows CORS from both
`localhost:5173` and `localhost:5174` (Vite takes 5174 when 5173 is busy).

## The UI (v1.2, modern)

The React stack was redesigned: gradient auth screens with a centered
white card, shared design tokens in `components/ui.js` (rounded-xl inputs,
focus rings, indigo buttons), a sticky glass navbar with an avatar chip,
a gradient dashboard with info cards, and clean profile cards.
All Tailwind — restyle everything from `ui.js` and `AuthLayout.jsx`.

Requires Tailwind set up in the client (e.g. Tailwind v4 with
`@tailwindcss/vite`, or v3 with the classic config).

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
- Backend dependencies installed for you (in `server/`):
  `express`, `mongoose`, `dotenv`, `cors`, `bcryptjs`, `jsonwebtoken`,
  `cookie-parser`. Frontend: `react-router-dom`.
