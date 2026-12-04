import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Wrap private routes with this. Usage in your router:
//   <Route element={<ProtectedRoute />}>
//     <Route path="/dashboard" element={<Dashboard />} />
//   </Route>
export default function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) return <p className="p-6 text-center">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;

  return <Outlet />;
}
