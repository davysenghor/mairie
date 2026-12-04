/**
 * Générer un numéro de suivi unique
 * Format: TNF-YYYY-XXXX
 */
exports.genererNumeroSuivi = async () => {
  const annee = new Date().getFullYear();
  const numero = Math.floor(Math.random() * 9000) + 1000;
  return `TNF-${annee}-${numero}`;
};

/**
 * Calculer le montant selon le type de document
 */
exports.calculerMontant = (type_document) => {
  const tarifs = {
    'extrait_naissance': { montant: 1000, gratuit: false },
    'certificat_residence': { montant: 500, gratuit: false },
    'attestation_vie': { montant: 0, gratuit: true },
    'certificat_indigence': { montant: 0, gratuit: true },
    'legalisation': { montant: 200, gratuit: false }
  };

  const tarif = tarifs[type_document] || { montant: 1000, gratuit: false };
  
  return {
    montant: tarif.montant,
    paiement_statut: tarif.gratuit ? 'gratuit' : 'en_attente'
  };
};

/**
 * Formater un numéro de téléphone sénégalais
 */
exports.formaterTelephone = (telephone) => {
  // Supprimer tous les espaces et tirets
  let cleaned = telephone.replace(/[\s-]/g, '');
  
  // Ajouter le préfixe +221 si absent
  if (!cleaned.startsWith('+221')) {
    if (cleaned.startsWith('221')) {
      cleaned = '+' + cleaned;
    } else if (cleaned.startsWith('0')) {
      cleaned = '+221' + cleaned.substring(1);
    } else {
      cleaned = '+221' + cleaned;
    }
  }
  
  return cleaned;
};

/**
 * Valider un email
 */
exports.validerEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Générer un code QR pour un document
 */
exports.genererQRCode = async (numero_suivi) => {
  // En production, utiliser une bibliothèque comme 'qrcode'
  // Pour l'instant, retourner juste l'URL
  const url = `${process.env.API_URL}/api/demandes/${numero_suivi}/verify`;
  return url;
};
