import { createContext, useContext, useState, useEffect } from 'react';
import { api, API_URL } from '../config/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [agent, setAgent] = useState(null);
  const [permissions, setPermissions] = useState({});
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('authToken'));

  // Vérifier la connexion au chargement
  useEffect(() => {
    const storedToken = localStorage.getItem('authToken');
    if (storedToken) {
      setToken(storedToken);
      // Vérifier que le token est encore valide
      verifyToken(storedToken);
    } else {
      setLoading(false);
    }
  }, []);

  const verifyToken = async () => {
    try {
      const [verifyRes, permRes] = await Promise.all([
        api.get('/api/auth/verify'),
        api.get('/api/auth/permissions').catch(() => null),
      ]);
      if (verifyRes) {
        setAgent(verifyRes.agent);
        if (permRes?.success) {
          setPermissions(permRes.permissions);
        }
      } else {
        logout();
      }
    } catch (err) {
      console.error('Erreur vérification token:', err);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const loadPermissions = async () => {
    try {
      const response = await api.get('/api/auth/permissions');
      if (response.success) {
        setPermissions(response.permissions);
      }
    } catch (err) {
      console.error('Erreur chargement permissions:', err);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Erreur de connexion');
      }

      const data = await response.json();
      
      // Stocker le token
      localStorage.setItem('authToken', data.token);
      setToken(data.token);
      setAgent(data.agent);
      
      // Charger les permissions
      await loadPermissions();
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setToken(null);
    setAgent(null);
    setPermissions({});
  };

  const hasPermission = (permission) => {
    return permissions[permission] === true;
  };

  const isAuthenticated = !!token && !!agent;

  return (
    <AuthContext.Provider value={{ 
      agent, 
      token, 
      permissions,
      loading, 
      isAuthenticated, 
      hasPermission,
      login, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans AuthProvider');
  }
  return context;
}
