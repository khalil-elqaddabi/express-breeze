import { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load: if we have a token, ask the API who we are
  useEffect(() => {
    const loadUser = async () => {
      if (!localStorage.getItem('token')) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await authApi.me();
        setUser(data);
      } catch {
        localStorage.removeItem('token');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  const saveSession = async (token) => {
    localStorage.setItem('token', token);
    const { data } = await authApi.me();
    setUser(data);
  };

  const register = async (name, email, password) => {
    const { token } = await authApi.register({ name, email, password });
    await saveSession(token);
  };

  const login = async (email, password) => {
    const { token } = await authApi.login({ email, password });
    await saveSession(token);
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // cookie may already be gone — logging out locally is enough
    }
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}

export default AuthContext;
