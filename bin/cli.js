#!/usr/bin/env node
/**
 * express-breeze — Laravel Breeze-style auth scaffolding for Express.
 *
 * v1.2 layout (default): front and back fully separated —
 *   server/   Express + MongoDB/Mongoose + JWT backend (generated server.js included)
 *   client/   React frontend (with --react)
 *
 * Usage (from your project root):
 *   npx express-breeze install
 *   npx express-breeze install --react          -> also scaffold client/
 *   npx express-breeze install --flat           -> old v1.1 layout: backend in the root
 *   npx express-breeze install --no-install     -> copy files only, skip npm install
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const command = process.argv[2];
const args = process.argv.slice(3);
const flat = args.includes('--flat');
const skipInstall = args.includes('--no-install');
const reactArg = args.find((a) => a === '--react' || a.startsWith('--react='));
const useReact = Boolean(reactArg);
const reactPathArg = reactArg && reactArg.includes('=') ? reactArg.split('=')[1] : null;

if (command !== 'install') {
  console.log(`
express-breeze

Usage:
  express-breeze install [--react[=path]] [--flat] [--no-install]

  install       Scaffold JWT auth into server/ (Express + Mongoose),
                with a ready-to-run server.js — front and back separated.
  --react       Also scaffold the React frontend into client/ (modern UI):
                AuthContext, Login/Register/Forgot/Reset pages, Profile,
                Dashboard, ProtectedRoute and Navbar.
  --react=path  Scaffold the React frontend into that folder instead.
  --flat        Old layout: put the backend files in the project root
                instead of server/.
  --no-install  Copy files only, do not run npm install.
`);
  process.exit(command ? 1 : 0);
}

const target = process.cwd();
const templatesDir = path.join(__dirname, '..', 'templates');
const backendDir = flat ? target : path.join(target, 'server');
const backendLabel = flat ? '.' : 'server';

const FILES = [
  'models/User.js',
  'controllers/authController.js',
  'middleware/auth.js',
  'routes/authRoutes.js',
  'utils/sendTokenResponse.js',
  'config/db.js',
  'server.js',
];

console.log('\n🌬️  express-breeze: installing authentication...\n');

let copied = 0, skipped = 0;
for (const rel of FILES) {
  const dest = path.join(backendDir, rel);
  if (fs.existsSync(dest)) {
    console.log(`  skip (already exists): ${backendLabel}/${rel}`);
    skipped++;
    continue;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(path.join(templatesDir, rel), dest);
  console.log(`  create: ${backendLabel}/${rel}`);
  copied++;
}

// Backend package.json (separated layout only, and only if missing)
if (!flat) {
  const pkgPath = path.join(backendDir, 'package.json');
  if (!fs.existsSync(pkgPath)) {
    const pkg = {
      name: 'server',
      version: '1.0.0',
      private: true,
      main: 'server.js',
      scripts: { start: 'node server.js', dev: 'node --watch server.js' },
    };
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
    console.log('  create: server/package.json');
  } else {
    console.log('  skip (already exists): server/package.json');
  }
}

// Backend .env.example
const envExample = path.join(backendDir, '.env.example');
const envBlock = `PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/myapp
# --- added by express-breeze ---
JWT_SECRET=change_me_to_a_long_random_secret
JWT_EXPIRE=30d
JWT_COOKIE_EXPIRE=30
`;
if (!fs.existsSync(envExample) || !fs.readFileSync(envExample, 'utf8').includes('JWT_SECRET')) {
  fs.appendFileSync(envExample, envBlock);
  console.log(`  update: ${backendLabel}/.env.example (PORT, MONGO_URI, JWT_SECRET, ...)`);
} else {
  console.log(`  skip: ${backendLabel}/.env.example already has JWT_SECRET`);
}

// Install backend dependencies (inside server/ for the separated layout)
const BACKEND_DEPS = ['express', 'mongoose', 'dotenv', 'cors', 'bcryptjs', 'jsonwebtoken', 'cookie-parser'];
if (flat && !fs.existsSync(path.join(target, 'package.json'))) {
  console.error('✗ --flat needs a package.json in the project root (npm init first).');
  process.exit(1);
}
if (!skipInstall) {
  console.log(`\n📦 Installing backend dependencies in ${backendLabel}/: ${BACKEND_DEPS.join(', ')} ...`);
  const result = spawnSync('npm', ['install', ...BACKEND_DEPS], { cwd: backendDir, stdio: 'inherit', shell: false });
  if (result.status !== 0) {
    console.error(`\n✗ npm install failed. Run it manually inside ${backendLabel}/: npm install ${BACKEND_DEPS.join(' ')}`);
  }
} else {
  console.log(`\n📦 Skipped npm install. Run inside ${backendLabel}/: npm install ${BACKEND_DEPS.join(' ')}`);
}

// --- Optional React frontend (--react), like Breeze's React stack ---
let reactNote = '';
if (useReact) {
  const reactTemplatesDir = path.join(__dirname, '..', 'templates-react');
  let reactDir;
  if (reactPathArg) {
    reactDir = path.resolve(target, reactPathArg);
  } else if (fs.existsSync(path.join(target, 'client', 'package.json'))) {
    reactDir = path.join(target, 'client');
  } else if (fs.existsSync(path.join(target, 'frontend', 'package.json'))) {
    reactDir = path.join(target, 'frontend');
  } else {
    reactDir = path.join(target, 'client');
  }
  const reactSrc = path.join(reactDir, 'src');
  const REACT_FILES = [
    'context/AuthContext.jsx',
    'services/api.js',
    'components/ProtectedRoute.jsx',
    'components/Navbar.jsx',
    'components/AuthLayout.jsx',
    'components/ui.js',
    'pages/Login.jsx',
    'pages/Register.jsx',
    'pages/ForgotPassword.jsx',
    'pages/ResetPassword.jsx',
    'pages/Profile.jsx',
    'pages/Dashboard.jsx',
  ];

  console.log(`\n⚛️  express-breeze: installing React frontend into ${path.relative(target, reactDir) || '.'}/src ...\n`);
  let rCopied = 0, rSkipped = 0;
  for (const rel of REACT_FILES) {
    const dest = path.join(reactSrc, rel);
    if (fs.existsSync(dest)) {
      console.log(`  skip (already exists): src/${rel}`);
      rSkipped++;
      continue;
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(reactTemplatesDir, rel), dest);
    console.log(`  create: src/${rel}`);
    rCopied++;
  }
  const appExampleDest = path.join(reactSrc, 'App.example.jsx');
  if (!fs.existsSync(appExampleDest)) {
    fs.mkdirSync(reactSrc, { recursive: true });
    fs.copyFileSync(path.join(reactTemplatesDir, 'App.example.jsx'), appExampleDest);
    console.log('  create: src/App.example.jsx (copy its routes into your App.jsx)');
  } else {
    console.log('  skip (already exists): src/App.example.jsx');
  }

  const reactPkg = path.join(reactDir, 'package.json');
  if (!fs.existsSync(reactPkg)) {
    console.log(`\n  ⚠ No package.json in ${path.relative(target, reactDir)} yet. Create the Vite app first:`);
    console.log(`      npm create vite@latest ${path.relative(target, reactDir)} -- --template react`);
    console.log('    then re-run this installer, or install the router manually (below).');
  } else if (!skipInstall) {
    console.log('\n📦 Installing frontend dependency: react-router-dom ...');
    const r = spawnSync('npm', ['install', 'react-router-dom'], { cwd: reactDir, stdio: 'inherit', shell: false });
    if (r.status !== 0) console.error('✗ Frontend npm install failed. Run in the frontend folder: npm install react-router-dom');
  } else {
    console.log('\n📦 Skipped frontend npm install. In the frontend folder run: npm install react-router-dom');
  }

  const fEnv = path.join(reactDir, '.env.example');
  if (!fs.existsSync(fEnv) || !fs.readFileSync(fEnv, 'utf8').includes('VITE_API_URL')) {
    fs.appendFileSync(fEnv, '\n# --- added by express-breeze ---\nVITE_API_URL=http://localhost:5000/api\n');
    console.log('  update: frontend .env.example (VITE_API_URL)');
  }

  reactNote = `
React frontend (${rCopied} created, ${rSkipped} skipped) — wire it up:
  1. In the frontend src/main.jsx, wrap <App/> with the providers:

       import { BrowserRouter } from 'react-router-dom';
       import { AuthProvider } from './context/AuthContext';
       <BrowserRouter><AuthProvider><App /></AuthProvider></BrowserRouter>

  2. Copy the routes from src/App.example.jsx into your src/App.jsx.
  3. Set VITE_API_URL in the frontend .env to your API (default http://localhost:5000/api).
  4. Make sure Tailwind is set up in the client — the modern UI is built
     entirely with Tailwind classes (gradient auth screens, rounded-3xl
     cards, focus rings, sticky glass navbar).
`;
}

console.log(`
✅ Done. ${copied} backend file(s) created in ${backendLabel}/, ${skipped} skipped.${reactNote}
Run it — front and back separated:
  Backend:   cd ${backendLabel} && cp .env.example .env   (set MONGO_URI + JWT_SECRET)
             npm start                                    -> http://localhost:5000
  Frontend:  cd client && npm run dev                     -> http://localhost:5173

No migration needed — Mongoose creates the 'users' collection on first register.

Endpoints:
  POST  /api/auth/register
  POST  /api/auth/login
  GET   /api/auth/logout          (private)
  GET   /api/auth/me              (private)
  PUT   /api/auth/updatedetails   (private)
  PUT   /api/auth/updatepassword  (private)
  POST  /api/auth/forgotpassword
  PUT   /api/auth/resetpassword/:resettoken
`);
