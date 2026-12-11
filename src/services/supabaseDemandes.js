import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { sanitizeErrorMessage, logError } from "../utils/errorHandler";

/**
 * Récupérer toutes les demandes (admin)
 */
export async function getAllDemandes() {
  if (!isSupabaseConfigured) {
    // Mode local - utiliser localStorage
    const stored = localStorage.getItem('demandes');
    return stored ? JSON.parse(stored) : [];
  }

  const { data, error } = await supabase
    .from('demandes')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    logError('Récupération demandes', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return data || [];
}

/**
 * Récupérer une demande par ID
 */
export async function getDemandeById(id) {
  if (!isSupabaseConfigured) {
    const stored = localStorage.getItem('demandes');
    const demandes = stored ? JSON.parse(stored) : [];
    return demandes.find(d => d.id === id);
  }

  const { data, error } = await supabase
    .from('demandes')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    logError('Récupération demande', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return data;
}

/**
 * Récupérer une demande par numéro de suivi
 */
export async function getDemandeByNumero(numeroSuivi) {
  if (!isSupabaseConfigured) {
    const stored = localStorage.getItem('demandes');
    const demandes = stored ? JSON.parse(stored) : [];
    return demandes.find(d => d.numero_suivi === numeroSuivi);
  }

  const { data, error } = await supabase
    .from('demandes')
    .select('*')
    .eq('numero_suivi', numeroSuivi)
    .single();

  if (error) {
    logError('Récupération demande par numéro', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return data;
}

/**
 * Créer une nouvelle demande
 */
export async function createDemande(demandeData) {
  if (!isSupabaseConfigured) {
    // Mode local
    const stored = localStorage.getItem('demandes');
    const demandes = stored ? JSON.parse(stored) : [];
    
    const newDemande = {
      ...demandeData,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    demandes.unshift(newDemande);
    localStorage.setItem('demandes', JSON.stringify(demandes));
    return newDemande;
  }

  const { data, error } = await supabase
    .from('demandes')
    .insert(demandeData)
    .select()
    .single();

  if (error) {
    logError('Création demande', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return data;
}

/**
 * Mettre à jour le statut d'une demande
 */
export async function updateDemandeStatut(id, statut) {
  if (!isSupabaseConfigured) {
    // Mode local
    const stored = localStorage.getItem('demandes');
    const demandes = stored ? JSON.parse(stored) : [];
    
    const updated = demandes.map(d =>
      d.id === id ? { ...d, statut, updated_at: new Date().toISOString() } : d
    );
    
    localStorage.setItem('demandes', JSON.stringify(updated));
    return updated.find(d => d.id === id);
  }

  const { data, error } = await supabase
    .from('demandes')
    .update({ statut })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    logError('Mise à jour statut', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return data;
}

/**
 * Mettre à jour une demande complète
 */
export async function updateDemande(id, updates) {
  if (!isSupabaseConfigured) {
    // Mode local
    const stored = localStorage.getItem('demandes');
    const demandes = stored ? JSON.parse(stored) : [];
    
    const updated = demandes.map(d =>
      d.id === id ? { ...d, ...updates, updated_at: new Date().toISOString() } : d
    );
    
    localStorage.setItem('demandes', JSON.stringify(updated));
    return updated.find(d => d.id === id);
  }

  const { data, error } = await supabase
    .from('demandes')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    logError('Mise à jour demande', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return data;
}

/**
 * Supprimer une demande
 */
export async function deleteDemande(id) {
  if (!isSupabaseConfigured) {
    // Mode local
    const stored = localStorage.getItem('demandes');
    const demandes = stored ? JSON.parse(stored) : [];
    
    const filtered = demandes.filter(d => d.id !== id);
    localStorage.setItem('demandes', JSON.stringify(filtered));
    return { success: true };
  }

  const { error } = await supabase
    .from('demandes')
    .delete()
    .eq('id', id);

  if (error) {
    logError('Suppression demande', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return { success: true };
}

/**
 * Statistiques des demandes
 */
export async function getDemandesStats() {
  if (!isSupabaseConfigured) {
    const stored = localStorage.getItem('demandes');
    const demandes = stored ? JSON.parse(stored) : [];
    
    return {
      total: demandes.length,
      en_attente: demandes.filter(d => d.statut === 'en_attente').length,
      en_traitement: demandes.filter(d => d.statut === 'en_traitement').length,
      pret: demandes.filter(d => d.statut === 'pret').length,
      livre: demandes.filter(d => d.statut === 'livre').length,
      annule: demandes.filter(d => d.statut === 'annule').length,
    };
  }

  const { data, error } = await supabase
    .from('demandes')
    .select('statut');

  if (error) {
    logError('Stats demandes', error);
    return {
      total: 0,
      en_attente: 0,
      en_traitement: 0,
      pret: 0,
      livre: 0,
      annule: 0,
    };
  }

  const stats = {
    total: data.length,
    en_attente: data.filter(d => d.statut === 'en_attente').length,
    en_traitement: data.filter(d => d.statut === 'en_traitement').length,
    pret: data.filter(d => d.statut === 'pret').length,
    livre: data.filter(d => d.statut === 'livre').length,
    annule: data.filter(d => d.statut === 'annule').length,
  };

  return stats;
}
