import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { authApi } from '../services/api';

export default function ResetPassword() {
  const { resettoken } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }
    try {
      const { token } = await authApi.resetPassword(resettoken, { password: form.password });
      localStorage.setItem('token', token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-md rounded bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold">Reset password</h1>
      {error && <p className="mb-3 rounded bg-red-100 p-2 text-sm text-red-700">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="password" type="password" required minLength={6} placeholder="New password" value={form.password} onChange={handleChange} className="w-full rounded border p-2" />
        <input name="confirm" type="password" required placeholder="Confirm new password" value={form.confirm} onChange={handleChange} className="w-full rounded border p-2" />
        <button className="w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-500">Reset password</button>
      </form>
    </div>
  );
}
