import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';
import { inputCls, labelCls, buttonCls, errorCls, linkCls } from '../components/ui';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }
    setBusy(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Create your account" subtitle="Join us — it takes less than a minute">
      {error && <p className={`${errorCls} mb-4`}>{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={labelCls} htmlFor="name">Name</label>
          <input id="name" name="name" required autoComplete="name" placeholder="Your name" value={form.name} onChange={handleChange} className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" value={form.email} onChange={handleChange} className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="password">Password</label>
          <input id="password" name="password" type="password" required minLength={6} autoComplete="new-password" placeholder="Min. 6 characters" value={form.password} onChange={handleChange} className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="confirm">Confirm password</label>
          <input id="confirm" name="confirm" type="password" required autoComplete="new-password" placeholder="Repeat your password" value={form.confirm} onChange={handleChange} className={inputCls} />
        </div>
        <button disabled={busy} className={buttonCls}>{busy ? 'Creating account…' : 'Register'}</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-600">
        Already have an account? <Link to="/login" className={linkCls}>Login</Link>
      </p>
    </AuthLayout>
  );
}
