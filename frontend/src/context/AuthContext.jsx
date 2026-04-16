import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (accessToken, userData) => {
    localStorage.setItem('token', accessToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(accessToken);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const googleLogin = async (credentialResponse) => {
    try {
      const res = await authAPI.googleLogin(credentialResponse);
      login(res.data.access_token, res.data.user);
      return res.data;
    } catch (err) {
      throw err;
    }
  };

  const emailRegister = async (name, email, password) => {
    try {
      const res = await authAPI.register({ name, email, password });
      login(res.data.access_token, res.data.user);
      return res.data;
    } catch (err) {
      throw err;
    }
  };

  const emailLogin = async (email, password) => {
    try {
      const res = await authAPI.login({ email, password });
      login(res.data.access_token, res.data.user);
      return res.data;
    } catch (err) {
      throw err;
    }
  };

  return (
    <AuthContext.Provider value={{
      user, token, loading,
      login, logout, googleLogin, emailRegister, emailLogin,
      isAuthenticated: !!token,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
