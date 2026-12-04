import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="mx-auto mt-10 max-w-2xl rounded bg-white p-6 shadow">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-2 text-gray-600">
        You are logged in{user ? ` as ${user.name} (${user.email})` : ''}.
      </p>
      <p className="mt-4 text-sm text-gray-500">
        This page is protected by <code>ProtectedRoute</code> — replace it with your real app.
      </p>
    </div>
  );
}
