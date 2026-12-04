import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { authApi } from '../services/api';
import AuthLayout from '../components/AuthLayout';
import { inputCls, labelCls, buttonCls, errorCls } from '../components/ui';

export default function ResetPassword() {
  const { resettoken } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ password: '', confirm: '' });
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
      const { token } = await authApi.resetPassword(resettoken, { password: form.password });
      localStorage.setItem('token', token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Set a new password" subtitle="Choose a strong one you don't use elsewhere">
      {error && <p className={`${errorCls} mb-4`}>{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={labelCls} htmlFor="password">New password</label>
          <input id="password" name="password" type="password" required minLength={6} autoComplete="new-password" placeholder="Min. 6 characters" value={form.password} onChange={handleChange} className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="confirm">Confirm new password</label>
          <input id="confirm" name="confirm" type="password" required autoComplete="new-password" placeholder="Repeat your new password" value={form.confirm} onChange={handleChange} className={inputCls} />
        </div>
        <button disabled={busy} className={buttonCls}>{busy ? 'Resetting…' : 'Reset password'}</button>
      </form>
    </AuthLayout>
  );
}
