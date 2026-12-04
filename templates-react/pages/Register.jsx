import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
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
      await register(form.name, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-md rounded bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold">Register</h1>
      {error && <p className="mb-3 rounded bg-red-100 p-2 text-sm text-red-700">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="name" required placeholder="Name" value={form.name} onChange={handleChange} className="w-full rounded border p-2" />
        <input name="email" type="email" required placeholder="Email" value={form.email} onChange={handleChange} className="w-full rounded border p-2" />
        <input name="password" type="password" required minLength={6} placeholder="Password (min. 6 characters)" value={form.password} onChange={handleChange} className="w-full rounded border p-2" />
        <input name="confirm" type="password" required placeholder="Confirm password" value={form.confirm} onChange={handleChange} className="w-full rounded border p-2" />
        <button className="w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-500">Register</button>
      </form>
      <p className="mt-4 text-sm">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
      </p>
    </div>
  );
}
