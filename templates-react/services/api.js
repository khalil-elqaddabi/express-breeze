// Tiny fetch wrapper for the express-breeze API — no extra dependency needed.
// Base URL: set VITE_API_URL in your frontend .env, e.g. VITE_API_URL=http://localhost:5000/api
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(endpoint, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include', // also accept the httpOnly cookie
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const authApi = {
  register: (payload) => request('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),
  logout: () => request('/auth/logout'),
  me: () => request('/auth/me'),
  updateDetails: (payload) => request('/auth/updatedetails', { method: 'PUT', body: payload }),
  updatePassword: (payload) => request('/auth/updatepassword', { method: 'PUT', body: payload }),
  forgotPassword: (payload) => request('/auth/forgotpassword', { method: 'POST', body: payload }),
  resetPassword: (token, payload) =>
    request(`/auth/resetpassword/${token}`, { method: 'PUT', body: payload }),
};

export default request;
