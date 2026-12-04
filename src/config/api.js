// Configuration de l'API
// En production (ngrok), on utilise le proxy Vite (pas de URL)
// En local, on pointe vers le backend directement
export const API_URL = import.meta.env.VITE_API_URL || '';

// Helper pour faire des requêtes API
export async function apiRequest(endpoint, options = {}) {
  const url = `${API_URL}${endpoint}`;
  
  const config = {
    ...options,
    headers: {
      ...options.headers,
    }
  };

  // Si ce n'est pas FormData, ajouter Content-Type JSON
  if (!(options.body instanceof FormData)) {
    config.headers['Content-Type'] = 'application/json';
  }

  try {
    console.log('🌐 Requête:', options.method || 'GET', url);
    
    const response = await fetch(url, config);
    
    // Vérifier si la réponse est du JSON
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      throw new Error(`Réponse non-JSON reçue: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('📥 Réponse:', data);
    
    if (!response.ok) {
      throw new Error(data.error || `Erreur ${response.status}`);
    }
    
    return data;
  } catch (error) {
    console.error('❌ Erreur API:', error.message);
    throw error;
  }
}

// Fonctions spécifiques

/**
 * Créer une demande de document
 */
export async function creerDemande(formData) {
  const url = `${API_URL}/api/demandes`;
  
  try {
    console.log('📤 Envoi vers:', url);
    
    const response = await fetch(url, {
      method: 'POST',
      body: formData // FormData avec fichiers - NE PAS ajouter Content-Type, le navigateur le fait automatiquement
    });
    
    const data = await response.json();
    console.log('📥 Réponse API:', data);
    
    if (!response.ok) {
      throw new Error(data.error || `Erreur ${response.status}`);
    }
    
    return data;
  } catch (error) {
    console.error('❌ Erreur création demande:', error);
    throw error;
  }
}

/**
 * Récupérer une demande par numéro de suivi
 */
export async function getDemandeParNumero(numero_suivi) {
  return apiRequest(`/api/demandes/${numero_suivi}`);
}

/**
 * Récupérer les demandes d'un utilisateur
 */
export async function getDemandesParTelephone(telephone) {
  return apiRequest(`/api/demandes/user/${telephone}`);
}

/**
 * Vérifier l'authenticité d'un document
 */
export async function verifierDocument(numero_suivi) {
  return apiRequest(`/api/demandes/${numero_suivi}/verify`);
}

/**
 * Connexion agent
 */
export async function loginAgent(email, password) {
  return apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

/**
 * Initier un paiement
 */
export async function initierPaiement(demande_id, montant, mode_paiement, telephone) {
  return apiRequest('/api/paiements/initier', {
    method: 'POST',
    body: JSON.stringify({ demande_id, montant, mode_paiement, telephone })
  });
}

/**
 * API helper avec méthodes HTTP et JWT token
 */
export const api = {
  get: (endpoint) => {
    const token = localStorage.getItem('authToken');
    return apiRequest(endpoint, { 
      method: 'GET',
      headers: token ? { 'Authorization': `Bearer ${token}` } : {}
    });
  },
  post: (endpoint, data) => {
    const token = localStorage.getItem('authToken');
    return apiRequest(endpoint, { 
      method: 'POST', 
      body: JSON.stringify(data),
      headers: token ? { 'Authorization': `Bearer ${token}` } : {}
    });
  },
  put: (endpoint, data) => {
    const token = localStorage.getItem('authToken');
    return apiRequest(endpoint, { 
      method: 'PUT', 
      body: JSON.stringify(data),
      headers: token ? { 'Authorization': `Bearer ${token}` } : {}
    });
  },
  delete: (endpoint) => {
    const token = localStorage.getItem('authToken');
    return apiRequest(endpoint, { 
      method: 'DELETE',
      headers: token ? { 'Authorization': `Bearer ${token}` } : {}
    });
  }
};
