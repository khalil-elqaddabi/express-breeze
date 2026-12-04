import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [details, setDetails] = useState({ name: user?.name || '', email: user?.email || '' });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleDetails = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const { data } = await authApi.updateDetails(details);
      setUser(data);
      setMessage('Profile updated.');
    } catch (err) {
      setError(err.message);
    }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const { token } = await authApi.updatePassword(passwords);
      localStorage.setItem('token', token);
      setPasswords({ currentPassword: '', newPassword: '' });
      setMessage('Password updated.');
    } catch (err) {
      setError(err.message);
    }
  };

  if (!user) return null;

  return (
    <div className="mx-auto mt-10 max-w-md space-y-6">
      {error && <p className="rounded bg-red-100 p-2 text-sm text-red-700">{error}</p>}
      {message && <p className="rounded bg-green-100 p-2 text-sm text-green-700">{message}</p>}

      <div className="rounded bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold">Profile</h1>
        <form onSubmit={handleDetails} className="space-y-3">
          <input value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} required placeholder="Name" className="w-full rounded border p-2" />
          <input value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} required type="email" placeholder="Email" className="w-full rounded border p-2" />
          <button className="w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-500">Save details</button>
        </form>
        <p className="mt-3 text-sm text-gray-500">Role: {user.role}</p>
      </div>

      <div className="rounded bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold">Change password</h2>
        <form onSubmit={handlePassword} className="space-y-3">
          <input type="password" required placeholder="Current password" value={passwords.currentPassword} onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} className="w-full rounded border p-2" />
          <input type="password" required minLength={6} placeholder="New password" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} className="w-full rounded border p-2" />
          <button className="w-full rounded bg-gray-800 py-2 text-white hover:bg-gray-700">Update password</button>
        </form>
      </div>
    </div>
  );
}
