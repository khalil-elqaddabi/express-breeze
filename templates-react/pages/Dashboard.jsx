import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 p-8 text-white shadow-sm sm:p-10">
          <p className="text-sm font-medium uppercase tracking-wider text-indigo-100">Dashboard</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Welcome{user ? `, ${user.name}` : ''} 👋
          </h1>
          <p className="mt-2 max-w-lg text-indigo-100">
            You're logged in{user ? ` as ${user.email}` : ''}. This protected page is your
            starting point — replace it with your real app.
          </p>
          <Link to="/profile" className="mt-6 inline-block rounded-xl bg-white px-5 py-2.5 font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50">
            Edit your profile
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            { title: 'Protected route', text: 'This page sits behind ProtectedRoute — guests are bounced to /login.' },
            { title: 'JWT session', text: 'Your token lives in localStorage and an httpOnly cookie, sent on every API call.' },
            { title: 'Roles ready', text: `Your role is "${user?.role || 'user'}". Guard API routes with authorize('admin').` },
          ].map((card) => (
            <div key={card.title} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h2 className="font-semibold text-slate-900">{card.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
