import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '../services/api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [resetToken, setResetToken] = useState(''); // dev only — in production this arrives by email
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const res = await authApi.forgotPassword({ email });
      setMessage('Reset token generated. Check your email for the reset link.');
      if (res.resetToken) setResetToken(res.resetToken);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-md rounded bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold">Forgot password</h1>
      {error && <p className="mb-3 rounded bg-red-100 p-2 text-sm text-red-700">{error}</p>}
      {message && <p className="mb-3 rounded bg-green-100 p-2 text-sm text-green-700">{message}</p>}
      {resetToken && (
        <p className="mb-3 break-all rounded bg-yellow-100 p-2 text-sm">
          Dev only:{' '}
          <Link to={`/reset-password/${resetToken}`} className="text-blue-600 underline">
            /reset-password/{resetToken}
          </Link>
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded border p-2" />
        <button className="w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-500">Send reset link</button>
      </form>
      <p className="mt-4 text-sm">
        <Link to="/login" className="text-blue-600 hover:underline">Back to login</Link>
      </p>
    </div>
  );
}
