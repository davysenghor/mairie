/**
 * Désactive tous les logs console en production
 * À importer dans main.jsx
 */

// Vérifier si on est en production
const isProduction = window.location.hostname !== 'localhost' && 
                     window.location.hostname !== '127.0.0.1' &&
                     window.location.hostname !== '';

if (isProduction) {
  // Sauvegarder les fonctions originales (pour debug si besoin)
  window._console = {
    log: console.log,
    warn: console.warn,
    error: console.error,
    info: console.info,
    debug: console.debug
  };

  // Remplacer toutes les fonctions console par des no-op
  console.log = function() {};
  console.warn = function() {};
  console.error = function() {};
  console.info = function() {};
  console.debug = function() {};
  
  // Note: on garde console.assert et console.table pour les cas critiques
}

export default isProduction;
