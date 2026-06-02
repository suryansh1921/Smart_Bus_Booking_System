import { createContext, useContext, useMemo, useState } from 'react';
import api from '../api/axios.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('smartbus_user') || 'null'));

  const persist = ({ user: nextUser, token }) => {
    localStorage.setItem('smartbus_user', JSON.stringify(nextUser));
    localStorage.setItem('smartbus_token', token);
    setUser(nextUser);
  };

  const login = async (payload) => persist((await api.post('/auth/login', payload)).data);
  const register = async (payload) => persist((await api.post('/auth/register', payload)).data);
  const logout = () => {
    localStorage.removeItem('smartbus_user');
    localStorage.removeItem('smartbus_token');
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, register, logout, isAdmin: user?.role === 'admin' }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
