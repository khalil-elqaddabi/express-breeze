import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050510]">
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-cyan-400/25 bg-[#0d0d1f] p-8 shadow-[0_0_45px_rgba(34,211,238,0.12)] sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">Dashboard</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-100">
            Welcome{user ? ', ' : ''}
            {user && (
              <span className="bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
                {user.name}
              </span>
            )}{' '}
            🎮
          </h1>
          <p className="mt-2 max-w-lg text-slate-400">
            You're logged in{user ? ` as ${user.email}` : ''}. This protected page is your
            starting point — replace it with your real app.
          </p>
          <Link to="/profile" className="mt-6 inline-block rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-5 py-2.5 font-bold text-white shadow-[0_0_24px_rgba(34,211,238,0.35)] transition hover:from-cyan-400 hover:to-fuchsia-400">
            Edit your profile
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            { title: 'Protected route', text: 'This page sits behind ProtectedRoute — guests are bounced to /login.' },
            { title: 'JWT session', text: 'Your token lives in localStorage and an httpOnly cookie, sent on every API call.' },
            { title: 'Roles ready', text: `Your role is "${user?.role || 'user'}". Guard API routes with authorize('admin').` },
          ].map((card) => (
            <div key={card.title} className="rounded-3xl border border-white/10 bg-[#0d0d1f] p-6 shadow-sm transition hover:border-cyan-400/40">
              <h2 className="font-bold text-slate-100">{card.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
