import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { username, roles: [...] }
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const cargarUsuario = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const data = await authApi.me();
      setUser(data);
    } catch {
      localStorage.removeItem('token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarUsuario();
  }, [cargarUsuario]);

  // Si cualquier llamada a la API recibe un 401, se limpia la sesión y se redirige al login
  useEffect(() => {
    function handleUnauthorized() {
      setUser(null);
      navigate('/login', { replace: true });
    }
    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, [navigate]);

  async function login(username, password) {
    const { token } = await authApi.login(username, password);
    localStorage.setItem('token', token);
    const data = await authApi.me();
    setUser(data);
    return data;
  }

  async function register(username, password, email, rol) {
    return authApi.register(username, password, email, rol);
  }

  function logout() {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login', { replace: true });
  }

  const isAdmin = !!user?.roles?.includes('ROLE_ADMIN');
  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return ctx;
}
