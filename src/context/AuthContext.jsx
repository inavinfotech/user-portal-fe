import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { setStoredAuth, clearStoredAuth } from '../shared';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token') || localStorage.getItem('portal_token');
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async () => {
    try {
      const response = await api.get('/users/me');
      setUser(response.data);
      setStoredAuth(localStorage.getItem('token'), response.data);
    } catch (error) {
      localStorage.removeItem('token');
      localStorage.removeItem('token_jti');
      clearStoredAuth();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const params = new URLSearchParams();
    params.append('username', email);
    params.append('password', password);
    const response = await api.post('/auth/login', params, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    const { access_token, token_jti } = response.data;

    localStorage.setItem('token', access_token);
    if (token_jti) {
      localStorage.setItem('token_jti', token_jti);
    }
    setStoredAuth(access_token, response.data.user);
    await fetchUser();
    return response.data;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // ignore logout error
    }
    localStorage.removeItem('token');
    localStorage.removeItem('token_jti');
    clearStoredAuth();
    setUser(null);
    window.location.href = '/users/login';
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
