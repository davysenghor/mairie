import { createContext, useContext, useState, useEffect } from 'react';
import { api, API_URL } from '../config/api';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const ADMIN_PERMISSIONS = {
  gerer_demandes: true,
  gerer_documents: true,
  gerer_agents: true,
};

function agentFromSupabaseUser(user) {
  return {
    id: user.id,
    nom_complet: user.user_metadata?.nom_complet || user.email,
    nom: user.user_metadata?.nom || user.email,
    email: user.email,
    role: 'administrateur',
  };
}

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [agent, setAgent] = useState(null);
  const [permissions, setPermissions] = useState({});
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('authToken'));

  // Vérifier la connexion au chargement
  useEffect(() => {
    if (isSupabaseConfigured) {
      supabase.auth.getSession().then(({ data }) => {
        const session = data?.session;
        if (session?.user) {
          setToken(session.access_token);
          setAgent(agentFromSupabaseUser(session.user));
          setPermissions(ADMIN_PERMISSIONS);
        } else {
          setToken(null);
          setAgent(null);
          setPermissions({});
        }
        setLoading(false);
      });

      const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          setToken(session.access_token);
          setAgent(agentFromSupabaseUser(session.user));
          setPermissions(ADMIN_PERMISSIONS);
        } else {
          setToken(null);
          setAgent(null);
          setPermissions({});
        }
      });

      return () => listener.subscription.unsubscribe();
    }

    const storedToken = localStorage.getItem('authToken');
    if (storedToken) {
      setToken(storedToken);
      verifyToken(storedToken);
    } else {
      setLoading(false);
    }
  }, []);

  const verifyToken = async (storedToken) => {
    if (storedToken?.startsWith('test-token-')) {
      setAgent({
        id: 1,
        nom_complet: 'Administrateur Test',
        nom: 'Admin Test',
        email: 'admin@tanaff.sn',
        role: 'administrateur'
      });
      setPermissions({
        gerer_demandes: true,
        gerer_documents: true,
        gerer_agents: true
      });
      setLoading(false);
      return;
    }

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
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          throw new Error(error.message || 'Identifiants incorrects');
        }
        setToken(data.session.access_token);
        setAgent(agentFromSupabaseUser(data.user));
        setPermissions(ADMIN_PERMISSIONS);
        return { success: true };
      }

      // MODE TEST LOCAL - Connexion sans backend
      if (email === 'admin@tanaff.sn' && password === 'admin123') {
        const fakeAgent = {
          id: 1,
          nom_complet: 'Administrateur Test',
          nom: 'Admin Test',
          email: 'admin@tanaff.sn',
          role: 'administrateur'
        };
        const fakeToken = 'test-token-' + Date.now();
        
        localStorage.setItem('authToken', fakeToken);
        setToken(fakeToken);
        setAgent(fakeAgent);
        setPermissions({
          gerer_demandes: true,
          gerer_documents: true,
          gerer_agents: true
        });
        
        return { success: true };
      }

      // Essayer avec le backend réel
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Identifiants incorrects');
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
    if (isSupabaseConfigured) {
      supabase.auth.signOut();
    }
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
