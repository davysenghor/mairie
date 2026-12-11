import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { sanitizeErrorMessage, logError } from "../utils/errorHandler";

// ============================================
// GESTION DU PROFIL AGENT
// ============================================

/**
 * Récupérer les informations de l'agent connecté
 */
export async function getAgentProfile(userId) {
  if (!isSupabaseConfigured) {
    // Mode local - retourner les données depuis localStorage
    const stored = localStorage.getItem('agent_profile');
    return stored ? JSON.parse(stored) : null;
  }

  const { data, error } = await supabase
    .from('agents')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    logError('Erreur récupération profil:', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return data;
}

/**
 * Mettre à jour les informations de profil
 */
export async function updateAgentProfile(userId, updates) {
  if (!isSupabaseConfigured) {
    // Mode local
    const current = JSON.parse(localStorage.getItem('agent_profile') || '{}');
    const updated = { ...current, ...updates };
    localStorage.setItem('agent_profile', JSON.stringify(updated));
    return updated;
  }

  const { data, error } = await supabase
    .from('agents')
    .update(updates)
    .eq('id', userId)
    .select();

  if (error) {
    logError('Erreur mise à jour profil:', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  // Retourner le premier élément ou null
  return data && data.length > 0 ? data[0] : null;
}

/**
 * Uploader et mettre à jour la photo de profil
 */
export async function uploadAgentPhoto(userId, file) {
  if (!isSupabaseConfigured) {
    // Mode local - convertir en base64
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const photoUrl = reader.result;
        localStorage.setItem('userPhoto', photoUrl);
        resolve(photoUrl);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Upload vers Supabase Storage
  const fileExt = file.name.split('.').pop();
  const fileName = `${userId}-${Date.now()}.${fileExt}`;
  const filePath = `photos/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from('mairie-public')
    .upload(filePath, file, { upsert: true });

  if (uploadError) {
    logError('Erreur upload photo:', uploadError);
    throw new Error(uploadError.message);
  }

  // Récupérer l'URL publique
  const { data } = supabase.storage
    .from('mairie-public')
    .getPublicUrl(filePath);

  const photoUrl = data.publicUrl;

  // Mettre à jour le profil avec la nouvelle URL (sans .single() car peut ne pas exister)
  const { error: updateError } = await supabase
    .from('agents')
    .update({ photo_url: photoUrl })
    .eq('id', userId);

  if (updateError) {
    logError('Erreur mise à jour photo profil:', updateError);
    // Ne pas throw l'erreur, la photo est quand même uploadée
    console.warn('Photo uploadée mais profil non mis à jour. Créez votre agent dans la table agents.');
  }

  return photoUrl;
}

/**
 * Changer le mot de passe
 */
export async function changePassword(currentPassword, newPassword) {
  if (!isSupabaseConfigured) {
    // Mode local - simulation
    return { success: true };
  }

  const { error } = await supabase.auth.updateUser({
    password: newPassword
  });

  if (error) {
    logError('Erreur changement mot de passe:', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return { success: true };
}

// ============================================
// GESTION DES PRÉFÉRENCES
// ============================================

/**
 * Récupérer les préférences de l'utilisateur
 */
export async function getUserPreferences(userId) {
  if (!isSupabaseConfigured) {
    const stored = localStorage.getItem('user_preferences');
    return stored ? JSON.parse(stored) : {
      sound_notifications: true,
      email_notifications: true,
      dark_mode: false,
      language: 'fr'
    };
  }

  const { data, error } = await supabase
    .from('user_preferences')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error) {
    // Si pas de préférences, créer les valeurs par défaut
    if (error.code === 'PGRST116') {
      return await createUserPreferences(userId);
    }
    logError('Erreur récupération préférences:', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return data;
}

/**
 * Créer les préférences par défaut
 */
async function createUserPreferences(userId) {
  const defaults = {
    user_id: userId,
    sound_notifications: true,
    email_notifications: true,
    dark_mode: false,
    language: 'fr'
  };

  const { data, error } = await supabase
    .from('user_preferences')
    .insert(defaults)
    .select()
    .single();

  if (error) {
    logError('Erreur création préférences:', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return data;
}

/**
 * Mettre à jour les préférences
 */
export async function updateUserPreferences(userId, preferences) {
  if (!isSupabaseConfigured) {
    localStorage.setItem('user_preferences', JSON.stringify(preferences));
    return preferences;
  }

  const { data, error } = await supabase
    .from('user_preferences')
    .update(preferences)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) {
    logError('Erreur mise à jour préférences:', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return data;
}

// ============================================
// GESTION DES NOTIFICATIONS
// ============================================

/**
 * Récupérer toutes les notifications de l'utilisateur
 */
export async function getUserNotifications(userId, limit = 50) {
  if (!isSupabaseConfigured) {
    const stored = localStorage.getItem('notifications');
    return stored ? JSON.parse(stored) : [];
  }

  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    logError('Erreur récupération notifications:', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return data || [];
}

/**
 * Marquer une notification comme lue
 */
export async function markNotificationAsRead(notificationId, userId) {
  if (!isSupabaseConfigured) {
    const stored = JSON.parse(localStorage.getItem('notifications') || '[]');
    const updated = stored.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    );
    localStorage.setItem('notifications', JSON.stringify(updated));
    return { id: notificationId, read: true };
  }

  const { data, error } = await supabase
    .from('notifications')
    .update({ read: true })
    .eq('id', notificationId)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) {
    logError('Erreur marquage notification:', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return data;
}

/**
 * Supprimer une notification
 */
export async function deleteNotification(notificationId, userId) {
  if (!isSupabaseConfigured) {
    const stored = JSON.parse(localStorage.getItem('notifications') || '[]');
    const updated = stored.filter(n => n.id !== notificationId);
    localStorage.setItem('notifications', JSON.stringify(updated));
    return { success: true };
  }

  const { error } = await supabase
    .from('notifications')
    .delete()
    .eq('id', notificationId)
    .eq('user_id', userId);

  if (error) {
    logError('Erreur suppression notification:', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return { success: true };
}

/**
 * Créer une nouvelle notification
 */
export async function createNotification(userId, notification) {
  if (!isSupabaseConfigured) {
    const stored = JSON.parse(localStorage.getItem('notifications') || '[]');
    const newNotif = {
      id: Date.now().toString(),
      user_id: userId,
      ...notification,
      read: false,
      created_at: new Date().toISOString()
    };
    stored.unshift(newNotif);
    localStorage.setItem('notifications', JSON.stringify(stored));
    return newNotif;
  }

  const { data, error } = await supabase
    .from('notifications')
    .insert({
      user_id: userId,
      ...notification,
      read: false
    })
    .select()
    .single();

  if (error) {
    logError('Erreur création notification:', error);
    throw new Error(sanitizeErrorMessage(error));
  }

  return data;
}

/**
 * Compter les notifications non lues
 */
export async function getUnreadNotificationsCount(userId) {
  if (!isSupabaseConfigured) {
    const stored = JSON.parse(localStorage.getItem('notifications') || '[]');
    return stored.filter(n => !n.read).length;
  }

  const { count, error } = await supabase
    .from('notifications')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('read', false);

  if (error) {
    logError('Erreur comptage notifications:', error);
    return 0;
  }

  return count || 0;
}

// ============================================
// RECHERCHE GLOBALE
// ============================================

/**
 * Rechercher dans toutes les tables admin
 */
export async function globalAdminSearch(query) {
  if (!isSupabaseConfigured) {
    return {
      actualites: [],
      documents: [],
      agenda: [],
      demandes: []
    };
  }

  const searchTerm = `%${query}%`;

  const [actualites, documents, agenda, demandes] = await Promise.all([
    // Actualités
    supabase
      .from('actualites')
      .select('id, titre, contenu')
      .or(`titre.ilike.${searchTerm},contenu.ilike.${searchTerm}`)
      .limit(5)
      .then(({ data }) => data || []),

    // Documents
    supabase
      .from('documents')
      .select('id, titre, description')
      .or(`titre.ilike.${searchTerm},description.ilike.${searchTerm}`)
      .limit(5)
      .then(({ data }) => data || []),

    // Agenda
    supabase
      .from('agenda')
      .select('id, titre, description')
      .or(`titre.ilike.${searchTerm},description.ilike.${searchTerm}`)
      .limit(5)
      .then(({ data }) => data || []),

    // Demandes
    supabase
      .from('demandes')
      .select('id, type_document, nom_complet')
      .or(`type_document.ilike.${searchTerm},nom_complet.ilike.${searchTerm}`)
      .limit(5)
      .then(({ data }) => data || [])
  ]);

  return {
    actualites,
    documents,
    agenda,
    demandes
  };
}
