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
    <nav className="flex items-center justify-between bg-gray-900 px-6 py-3 text-white">
      <Link to="/" className="font-bold">
        My App
      </Link>
      <div className="flex items-center gap-4 text-sm">
        {user ? (
          <>
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            <Link to="/profile" className="hover:underline">{user.name}</Link>
            <button onClick={handleLogout} className="rounded bg-red-600 px-3 py-1 hover:bg-red-500">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/register" className="rounded bg-blue-600 px-3 py-1 hover:bg-blue-500">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
