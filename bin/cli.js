#!/usr/bin/env node
/**
 * express-breeze — Laravel Breeze-style auth scaffolding for Express.
 *
 * Usage (from inside your Express project):
 *   npx express-breeze install
 *   npx express-breeze install --src        -> put files under ./src/
 *   npx express-breeze install --no-install -> copy files only, skip npm install
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const command = process.argv[2];
const args = process.argv.slice(3);
const useSrc = args.includes('--src');
const skipInstall = args.includes('--no-install');
const reactArg = args.find((a) => a === '--react' || a.startsWith('--react='));
const useReact = Boolean(reactArg);
const reactPathArg = reactArg && reactArg.includes('=') ? reactArg.split('=')[1] : null;

if (command !== 'install') {
  console.log(`
express-breeze

Usage:
  express-breeze install [--src] [--react[=path]] [--no-install]

  install       Scaffold JWT auth (register, login, logout, profile,
                forgot/reset password) into this Express project.
  --src         Put the backend files under ./src/ instead of the project root.
  --react       Also scaffold the React frontend (like breeze:install react):
                AuthContext, Login/Register/Forgot/Reset pages, Profile,
                Dashboard, ProtectedRoute and Navbar — Tailwind-ready.
                Looks for ./client, then ./frontend, else creates ./client.
  --react=path  Scaffold the React frontend into that folder, e.g. --react=client
  --no-install  Copy files only, do not run npm install.
`);
  process.exit(command ? 1 : 0);
}

const target = process.cwd();
const baseDir = useSrc ? path.join(target, 'src') : target;
const templatesDir = path.join(__dirname, '..', 'templates');

const FILES = [
  ['models/User.js', 'models/User.js'],
  ['controllers/authController.js', 'controllers/authController.js'],
  ['middleware/auth.js', 'middleware/auth.js'],
  ['routes/authRoutes.js', 'routes/authRoutes.js'],
  ['utils/sendTokenResponse.js', 'utils/sendTokenResponse.js'],
];

if (!fs.existsSync(path.join(target, 'package.json'))) {
  console.error('✗ No package.json found here. Run this inside your Express project (npm init first).');
  process.exit(1);
}

console.log('\n🌬️  express-breeze: installing authentication...\n');

let copied = 0, skipped = 0;
for (const [srcRel, destRel] of FILES) {
  const dest = path.join(baseDir, destRel);
  if (fs.existsSync(dest)) {
    console.log(`  skip (already exists): ${destRel}`);
    skipped++;
    continue;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(path.join(templatesDir, srcRel), dest);
  console.log(`  create: ${destRel}`);
  copied++;
}

// .env.example entries
const envExample = path.join(target, '.env.example');
const envBlock = `
# --- added by express-breeze ---
JWT_SECRET=change_me_to_a_long_random_secret
JWT_EXPIRE=30d
JWT_COOKIE_EXPIRE=30
`;
if (!fs.existsSync(envExample) || !fs.readFileSync(envExample, 'utf8').includes('JWT_SECRET')) {
  fs.appendFileSync(envExample, envBlock);
  console.log('  update: .env.example (JWT_SECRET, JWT_EXPIRE, JWT_COOKIE_EXPIRE)');
} else {
  console.log('  skip: .env.example already has JWT_SECRET');
}

// Install runtime dependencies
const DEPS = ['bcryptjs', 'jsonwebtoken', 'cookie-parser'];
if (!skipInstall) {
  console.log(`\n📦 Installing dependencies: ${DEPS.join(', ')} ...`);
  const result = spawnSync('npm', ['install', ...DEPS], { cwd: target, stdio: 'inherit', shell: false });
  if (result.status !== 0) {
    console.error('\n✗ npm install failed. Run it manually: npm install ' + DEPS.join(' '));
  }
} else {
  console.log(`\n📦 Skipped npm install. Run manually: npm install ${DEPS.join(' ')}`);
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
  // App.jsx is never overwritten — ship the wiring as an example next to it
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

  // frontend .env.example for the API URL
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
  4. The pages use Tailwind classes — they work as-is if Tailwind is set up,
     and are easy to restyle if it is not.
`;
}

const prefix = useSrc ? './src' : '.';
console.log(`
✅ Done. ${copied} file(s) created, ${skipped} skipped.${reactNote}

Next steps:
  1. Copy .env.example to .env and set JWT_SECRET + your MONGO_URI.
  2. In your server/app file, add cookie-parser and mount the routes:

       const cookieParser = require('cookie-parser');
       app.use(cookieParser());
       app.use('/api/auth', require('${prefix}/routes/authRoutes'));

  3. Start your server. No migration needed — Mongoose creates the
     'users' collection automatically on the first register.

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
