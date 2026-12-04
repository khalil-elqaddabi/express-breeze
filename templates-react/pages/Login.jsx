import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-md rounded bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold">Login</h1>
      {error && <p className="mb-3 rounded bg-red-100 p-2 text-sm text-red-700">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="email" type="email" required placeholder="Email" value={form.email} onChange={handleChange} className="w-full rounded border p-2" />
        <input name="password" type="password" required placeholder="Password" value={form.password} onChange={handleChange} className="w-full rounded border p-2" />
        <button className="w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-500">Login</button>
      </form>
      <div className="mt-4 flex justify-between text-sm">
        <Link to="/forgot-password" className="text-blue-600 hover:underline">Forgot password?</Link>
        <Link to="/register" className="text-blue-600 hover:underline">Create an account</Link>
      </div>
    </div>
  );
}
