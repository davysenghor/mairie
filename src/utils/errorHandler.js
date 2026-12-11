/**
 * Utilitaire pour gérer les erreurs et masquer les informations sensibles
 */

/**
 * Nettoyer un message d'erreur pour masquer les URLs et informations techniques
 */
export function sanitizeErrorMessage(error) {
  if (!error) return 'Une erreur est survenue';
  
  let message = error.message || error.toString();
  
  // Masquer les URLs complètes (GitHub Pages, Supabase, etc.)
  message = message.replace(/https?:\/\/[^\s]+/gi, '[URL masquée]');
  
  // Masquer les chemins de fichiers
  message = message.replace(/\/[a-zA-Z0-9_\-\/]+\.(js|jsx|ts|tsx)/gi, '[fichier]');
  
  // Masquer les noms d'utilisateur GitHub
  message = message.replace(/davysenghor/gi, '[utilisateur]');
  
  // Masquer les IDs et UUIDs
  message = message.replace(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/gi, '[ID]');
  
  // Masquer les tokens et clés
  message = message.replace(/[a-zA-Z0-9_-]{32,}/g, '[token]');
  
  // Messages d'erreur plus conviviaux
  const friendlyMessages = {
    'Network request failed': 'Problème de connexion réseau',
    'Failed to fetch': 'Impossible de contacter le serveur',
    '404': 'Ressource non trouvée',
    '403': 'Accès refusé',
    '401': 'Non autorisé',
    '500': 'Erreur serveur',
    'CORS': 'Problème de sécurité réseau',
    'Cannot coerce': 'Données introuvables',
    'violates row-level security': 'Accès non autorisé',
    'permission denied': 'Permission refusée',
    'Not Acceptable': 'Données non disponibles',
    'Forbidden': 'Accès interdit',
  };
  
  // Remplacer par des messages plus conviviaux
  for (const [pattern, friendly] of Object.entries(friendlyMessages)) {
    if (message.toLowerCase().includes(pattern.toLowerCase())) {
      return friendly;
    }
  }
  
  return message;
}

/**
 * Logger une erreur en développement seulement
 */
export function logError(context, error) {
  // Vérifier qu'on est vraiment en mode DEV
  const isDev = import.meta.env.MODE === 'development' || 
                import.meta.env.DEV === true ||
                window.location.hostname === 'localhost' ||
                window.location.hostname === '127.0.0.1';
  
  if (isDev) {
    console.error(`❌ [${context}]`, error);
  }
  // En production, on ne log rien (ou on envoie à un service de monitoring)
}

/**
 * Afficher une erreur à l'utilisateur de manière sécurisée
 */
export function showError(error, context = 'Opération') {
  const sanitized = sanitizeErrorMessage(error);
  logError(context, error);
  
  // Retourner un message propre pour l'utilisateur
  return {
    message: sanitized,
    type: 'error'
  };
}

/**
 * Wrapper pour les appels API avec gestion d'erreur
 */
export async function safeApiCall(apiFunction, errorContext = 'API') {
  try {
    return await apiFunction();
  } catch (error) {
    logError(errorContext, error);
    throw new Error(sanitizeErrorMessage(error));
  }
}
