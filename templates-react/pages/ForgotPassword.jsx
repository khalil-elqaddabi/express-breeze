import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '../services/api';
import AuthLayout from '../components/AuthLayout';
import { inputCls, labelCls, buttonCls, errorCls, successCls, linkCls } from '../components/ui';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [resetToken, setResetToken] = useState(''); // dev only — in production this arrives by email
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setBusy(true);
    try {
      const res = await authApi.forgotPassword({ email });
      setMessage('Reset token generated. Check your email for the reset link.');
      if (res.resetToken) setResetToken(res.resetToken);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Forgot your password?" subtitle="No problem — we'll send you a reset link">
      {error && <p className={`${errorCls} mb-4`}>{error}</p>}
      {message && <p className={`${successCls} mb-4`}>{message}</p>}
      {resetToken && (
        <p className="mb-4 break-all rounded-xl bg-amber-500/10 px-4 py-3 text-sm text-amber-300 ring-1 ring-inset ring-amber-500/30">
          Dev only:{' '}
          <Link to={`/reset-password/${resetToken}`} className={linkCls}>
            /reset-password/{resetToken}
          </Link>
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={labelCls} htmlFor="email">Email</label>
          <input id="email" type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
        </div>
        <button disabled={busy} className={buttonCls}>{busy ? 'Sending…' : 'Send reset link'}</button>
      </form>
      <p className="mt-6 text-center text-sm">
        <Link to="/login" className={linkCls}>← Back to login</Link>
      </p>
    </AuthLayout>
  );
}
