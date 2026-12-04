import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';
import { inputCls, labelCls, buttonCls, errorCls, successCls } from '../components/ui';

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

  const cardCls = 'rounded-3xl border border-white/10 bg-[#0d0d1f] p-6 shadow-sm sm:p-8';

  return (
    <div className="min-h-screen bg-[#050510]">
      <div className="mx-auto max-w-2xl space-y-6 px-4 py-10 sm:px-6">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-fuchsia-500 text-xl font-black text-white shadow-[0_0_18px_rgba(34,211,238,0.4)]">
            {user.name?.charAt(0)?.toUpperCase() || '?'}
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-100">{user.name}</h1>
            <p className="text-sm text-slate-400">{user.email} · role: {user.role}</p>
          </div>
        </div>

        {error && <p className={errorCls}>{error}</p>}
        {message && <p className={successCls}>{message}</p>}

        <div className={cardCls}>
          <h2 className="mb-5 text-lg font-semibold text-slate-100">Profile information</h2>
          <form onSubmit={handleDetails} className="space-y-4">
            <div>
              <label className={labelCls} htmlFor="name">Name</label>
              <input id="name" value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} required className={inputCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="email">Email</label>
              <input id="email" value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} required type="email" className={inputCls} />
            </div>
            <button className={buttonCls}>Save details</button>
          </form>
        </div>

        <div className={cardCls}>
          <h2 className="mb-5 text-lg font-semibold text-slate-100">Change password</h2>
          <form onSubmit={handlePassword} className="space-y-4">
            <div>
              <label className={labelCls} htmlFor="currentPassword">Current password</label>
              <input id="currentPassword" type="password" required value={passwords.currentPassword} onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="newPassword">New password</label>
              <input id="newPassword" type="password" required minLength={6} value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} className={inputCls} />
            </div>
            <button className="w-full rounded-xl bg-slate-800 px-4 py-2.5 font-bold text-slate-100 ring-1 ring-white/15 transition hover:bg-slate-700 focus:outline-none focus:ring-4 focus:ring-cyan-400/25">
              Update password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
