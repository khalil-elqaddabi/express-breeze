import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-400/20 bg-[#050510]/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-fuchsia-500 font-black text-white shadow-[0_0_18px_rgba(34,211,238,0.45)]">
            B
          </span>
          <span className="text-lg font-extrabold uppercase tracking-wider text-slate-100">
            My<span className="text-cyan-400">App</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 text-sm">
          {user ? (
            <>
              <Link to="/dashboard" className="rounded-lg px-3 py-2 font-medium text-slate-300 transition hover:bg-white/5 hover:text-cyan-300">
                Dashboard
              </Link>
              <Link to="/profile" className="flex items-center gap-2 rounded-full py-1 pl-1 pr-3 font-medium text-slate-200 transition hover:bg-white/5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400/15 text-sm font-bold text-cyan-300 ring-1 ring-cyan-400/40">
                  {user.name?.charAt(0)?.toUpperCase() || '?'}
                </span>
                <span className="hidden sm:inline">{user.name}</span>
              </Link>
              <button onClick={handleLogout} className="rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-4 py-2 font-bold text-white shadow-[0_0_18px_rgba(217,70,239,0.35)] transition hover:from-cyan-400 hover:to-fuchsia-400">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-lg px-3 py-2 font-medium text-slate-300 transition hover:bg-white/5 hover:text-cyan-300">
                Login
              </Link>
              <Link to="/register" className="rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-4 py-2 font-bold text-white shadow-[0_0_18px_rgba(34,211,238,0.35)] transition hover:from-cyan-400 hover:to-fuchsia-400">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
