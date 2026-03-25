import { useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../types';
import * as authApi from '../api/auth';
import { AuthContext } from './AuthContextDef';

function loadSaved(): { token: string | null; user: User | null } {
  try {
    const t = localStorage.getItem('fetalynx_token');
    const u = localStorage.getItem('fetalynx_user');
    if (t && u) return { token: t, user: JSON.parse(u) };
  } catch { /* ignore */ }
  return { token: null, user: null };
}

const init = loadSaved();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(init.user);
  const [token, setToken] = useState<string | null>(init.token);

  const login = useCallback(async (email: string, password: string) => {
    const res = await authApi.login(email, password);
    setToken(res.token);
    setUser({ email: res.email, role: res.role });
    localStorage.setItem('fetalynx_token', res.token);
    localStorage.setItem('fetalynx_user', JSON.stringify({ email: res.email, role: res.role }));
  }, []);

  const register = useCallback(async (email: string, password: string, role = 'doctor') => {
    const res = await authApi.register(email, password, role);
    setToken(res.token);
    setUser({ email: res.email, role: res.role });
    localStorage.setItem('fetalynx_token', res.token);
    localStorage.setItem('fetalynx_user', JSON.stringify({ email: res.email, role: res.role }));
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('fetalynx_token');
    localStorage.removeItem('fetalynx_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, isLoading: false, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
