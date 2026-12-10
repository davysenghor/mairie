import { supabase, isSupabaseConfigured } from "../lib/supabase";
import {
  getPublicNews,
  getPublicAgenda,
  getPublicDocuments,
  normalizeEvent,
} from "../utils/publicContent";

const STORAGE_BUCKET = "mairie-public";

function readLocal(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocal(key, items) {
  localStorage.setItem(key, JSON.stringify(items));
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Erreur de lecture du fichier"));
    reader.readAsDataURL(file);
  });
}

/**
 * Téléverse un fichier (image ou PDF) vers Supabase Storage si configuré,
 * sinon le convertit en Data URL pour stockage local.
 */
export async function uploadPublicFile(file, folder = "uploads") {
  if (!isSupabaseConfigured) {
    return readFileAsDataUrl(file);
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const filePath = `${folder}/${Date.now()}-${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, { upsert: false });

  if (uploadError) {
    throw new Error(uploadError.message || "Erreur lors de l'upload du fichier");
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}

/* ── ACTUALITÉS ─────────────────────────────────────────── */

export async function fetchPublicNews() {
  if (!isSupabaseConfigured) return getPublicNews();

  const { data, error } = await supabase
    .from("actualites")
    .select("*")
    .eq("visible", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erreur chargement actualités Supabase:", error);
    return getPublicNews();
  }

  return (data || []).map((item) => ({
    ...item,
    image: item.image || "/images/tanaff-hero.jpg",
  }));
}

export async function fetchAdminActualites() {
  if (!isSupabaseConfigured) return readLocal("actualites_publiques");

  // Check if user is authenticated
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const { data, error } = await supabase
    .from("actualites")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}

export async function saveActualite(payload, editingId = null) {
  const date =
    payload.date ||
    new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

  if (!isSupabaseConfigured) {
    const current = readLocal("actualites_publiques");
    const entry = { ...payload, id: editingId ?? Date.now(), date };
    const next = editingId
      ? current.map((a) => (a.id === editingId ? entry : a))
      : [entry, ...current];
    writeLocal("actualites_publiques", next);
    return next;
  }

  // Check if user is authenticated
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const record = {
    titre: payload.titre,
    extrait: payload.extrait,
    contenu: payload.contenu,
    categorie: payload.categorie,
    image: payload.image || "",
    date,
    visible: payload.visible !== false,
  };

  if (editingId) {
    const { error } = await supabase.from("actualites").update(record).eq("id", editingId);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from("actualites").insert(record);
    if (error) throw new Error(error.message);
  }

  return fetchAdminActualites();
}

export async function deleteActualite(id) {
  if (!isSupabaseConfigured) {
    const next = readLocal("actualites_publiques").filter((a) => a.id !== id);
    writeLocal("actualites_publiques", next);
    return next;
  }

  // Check if user is authenticated
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const { error } = await supabase.from("actualites").delete().eq("id", id);
  if (error) throw new Error(error.message);
  return fetchAdminActualites();
}

export async function toggleActualiteVisible(id, currentVisible) {
  if (!isSupabaseConfigured) {
    const next = readLocal("actualites_publiques").map((a) =>
      a.id === id ? { ...a, visible: !a.visible } : a
    );
    writeLocal("actualites_publiques", next);
    return next;
  }

  // Check if user is authenticated
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const { error } = await supabase
    .from("actualites")
    .update({ visible: !currentVisible })
    .eq("id", id);
  if (error) throw new Error(error.message);
  return fetchAdminActualites();
}

/* ── AGENDA ─────────────────────────────────────────────── */

export async function fetchPublicAgenda() {
  if (!isSupabaseConfigured) return getPublicAgenda();

  const { data, error } = await supabase
    .from("agenda")
    .select("*")
    .eq("visible", true)
    .order("date", { ascending: true });

  if (error) {
    console.error("Erreur chargement agenda Supabase:", error);
    return getPublicAgenda();
  }

  const remoteEvents = (data || []).map(normalizeEvent);
  return [...remoteEvents, ...getPublicAgenda().filter((e) => !remoteEvents.some((r) => r.id === e.id))];
}

export async function fetchAdminAgenda() {
  if (!isSupabaseConfigured) return readLocal("agenda_public");

  // Check if user is authenticated
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const { data, error } = await supabase
    .from("agenda")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}

export async function saveAgendaEvent(payload, editingId = null) {
  if (!isSupabaseConfigured) {
    const current = readLocal("agenda_public");
    const entry = { ...payload, id: editingId ?? Date.now() };
    const next = editingId
      ? current.map((e) => (e.id === editingId ? entry : e))
      : [entry, ...current];
    writeLocal("agenda_public", next);
    return next;
  }

  // Check if user is authenticated
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const record = {
    titre: payload.titre,
    description: payload.description || "",
    date: payload.date,
    heure: payload.heure || "",
    lieu: payload.lieu,
    type: payload.type || "Événement",
    image: payload.image || "",
    visible: payload.visible !== false,
  };

  if (editingId) {
    const { error } = await supabase.from("agenda").update(record).eq("id", editingId);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from("agenda").insert(record);
    if (error) throw new Error(error.message);
  }

  return fetchAdminAgenda();
}

export async function deleteAgendaEvent(id) {
  if (!isSupabaseConfigured) {
    const next = readLocal("agenda_public").filter((e) => e.id !== id);
    writeLocal("agenda_public", next);
    return next;
  }

  // Check if user is authenticated
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const { error } = await supabase.from("agenda").delete().eq("id", id);
  if (error) throw new Error(error.message);
  return fetchAdminAgenda();
}

export async function toggleAgendaVisible(id, currentVisible) {
  if (!isSupabaseConfigured) {
    const next = readLocal("agenda_public").map((e) =>
      e.id === id ? { ...e, visible: !e.visible } : e
    );
    writeLocal("agenda_public", next);
    return next;
  }

  // Check if user is authenticated
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const { error } = await supabase
    .from("agenda")
    .update({ visible: !currentVisible })
    .eq("id", id);
  if (error) throw new Error(error.message);
  return fetchAdminAgenda();
}

/* ── DOCUMENTS ──────────────────────────────────────────── */

export async function fetchPublicDocuments() {
  if (!isSupabaseConfigured) return getPublicDocuments();

  const { data, error } = await supabase
    .from("documents")
    .select("*")
    .eq("visible", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erreur chargement documents Supabase:", error);
    return getPublicDocuments();
  }

  return (data || []).map((doc) => ({
    ...doc,
    fichierNom: doc.fichier_nom || doc.fichierNom || "",
    dateAjout: doc.date_ajout || doc.dateAjout || "",
  }));
}

export async function fetchAdminDocuments() {
  if (!isSupabaseConfigured) return readLocal("documents_publics");

  // Check if user is authenticated
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const { data, error } = await supabase
    .from("documents")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data || []).map((doc) => ({
    ...doc,
    fichierNom: doc.fichier_nom || "",
    dateAjout: doc.date_ajout || "",
  }));
}

export async function saveDocument(payload, editingId = null) {
  const dateAjout = payload.dateAjout || new Date().toLocaleDateString("fr-FR");

  if (!isSupabaseConfigured) {
    const current = readLocal("documents_publics");
    const entry = { ...payload, id: editingId ?? Date.now(), dateAjout };
    const next = editingId
      ? current.map((d) => (d.id === editingId ? entry : d))
      : [entry, ...current];
    writeLocal("documents_publics", next);
    return next;
  }

  // Check if user is authenticated
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const record = {
    titre: payload.titre,
    description: payload.description || "",
    categorie: payload.categorie,
    fichier: payload.fichier,
    fichier_nom: payload.fichierNom || "",
    date_ajout: dateAjout,
    visible: payload.visible !== false,
  };

  if (editingId) {
    const { error } = await supabase.from("documents").update(record).eq("id", editingId);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from("documents").insert(record);
    if (error) throw new Error(error.message);
  }

  return fetchAdminDocuments();
}

export async function deleteDocument(id) {
  if (!isSupabaseConfigured) {
    const next = readLocal("documents_publics").filter((d) => d.id !== id);
    writeLocal("documents_publics", next);
    return next;
  }

  // Check if user is authenticated
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const { error } = await supabase.from("documents").delete().eq("id", id);
  if (error) throw new Error(error.message);
  return fetchAdminDocuments();
}

export async function toggleDocumentVisible(id, currentVisible) {
  if (!isSupabaseConfigured) {
    const next = readLocal("documents_publics").map((d) =>
      d.id === id ? { ...d, visible: !d.visible } : d
    );
    writeLocal("documents_publics", next);
    return next;
  }

  // Check if user is authenticated
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const { error } = await supabase
    .from("documents")
    .update({ visible: !currentVisible })
    .eq("id", id);
  if (error) throw new Error(error.message);
  return fetchAdminDocuments();
}


// ==========================================
// RÉALISATIONS
// ==========================================

export async function fetchPublicRealisations() {
  if (!isSupabaseConfigured) {
    // Fallback data statique
    return [
      {
        id: 1,
        titre: "Bitumage de la Route Principale",
        description: "Réhabilitation et bitumage de 5 km de route reliant Tanaff au centre urbain, facilitant le transport des personnes et des marchandises.",
        categorie: "infrastructure",
        date: "Décembre 2023",
        lieu: "Axe Tanaff-Centre",
        beneficiaires: "Toute la population",
        statut: "termine",
        budget: 150000000,
        image: "/images/tanaff-sat-1.jpg"
      },
      {
        id: 2,
        titre: "Construction du Poste de Santé",
        description: "Mise en place d'un poste de santé moderne équipé avec personnel qualifié pour améliorer l'accès aux soins de santé primaires.",
        categorie: "sante",
        date: "Juin 2023",
        lieu: "Quartier Centre",
        beneficiaires: "15 000 habitants",
        statut: "termine",
        budget: 75000000,
        image: "/images/tanaff-sat-2.jpg"
      },
      {
        id: 3,
        titre: "Rénovation de l'École Primaire",
        description: "Réhabilitation complète de l'école primaire avec construction de nouvelles salles de classe, équipement en mobilier et fournitures scolaires.",
        categorie: "education",
        date: "Septembre 2023",
        lieu: "Tanaff Centre",
        beneficiaires: "800 élèves",
        statut: "termine",
        budget: 45000000,
        image: "/images/tanaff-sat-3.jpg"
      },
      {
        id: 4,
        titre: "Forage et Installation de Pompes",
        description: "Installation de 3 nouveaux forages équipés de pompes solaires pour améliorer l'accès à l'eau potable dans les quartiers périphériques.",
        categorie: "eau",
        date: "Mars 2024",
        lieu: "Quartiers Ouest et Sud",
        beneficiaires: "5 000 habitants",
        statut: "en_cours",
        budget: 30000000,
        image: "/images/tanaff-landscape.jpg"
      },
      {
        id: 5,
        titre: "Marché Municipal Moderne",
        description: "Construction d'un marché couvert moderne avec 150 étals, installations sanitaires et système de drainage pour dynamiser le commerce local.",
        categorie: "economie",
        date: "Prévu 2024",
        lieu: "Centre-ville",
        beneficiaires: "Commerçants et population",
        statut: "planifie",
        budget: 120000000,
        image: "/images/tanaff-market.jpg"
      }
    ];
  }

  const { data, error } = await supabase
    .from("realisations")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erreur chargement réalisations Supabase:", error);
    return [];
  }

  return data || [];
}

export async function fetchAdminRealisations() {
  if (!isSupabaseConfigured) return readLocal("realisations_admin");

  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const { data, error } = await supabase
    .from("realisations")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}

export async function saveRealisation(payload, editingId = null) {
  if (!isSupabaseConfigured) {
    const current = readLocal("realisations_admin");
    const entry = { ...payload, id: editingId ?? Date.now() };
    const next = editingId
      ? current.map((r) => (r.id === editingId ? entry : r))
      : [entry, ...current];
    writeLocal("realisations_admin", next);
    return next;
  }

  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const record = {
    titre: payload.titre,
    description: payload.description,
    categorie: payload.categorie,
    date: payload.date || "",
    lieu: payload.lieu || "",
    budget: payload.budget ? parseFloat(payload.budget) : null,
    beneficiaires: payload.beneficiaires || "",
    statut: payload.statut,
    image: payload.image || "",
  };

  if (editingId) {
    const { error } = await supabase.from("realisations").update(record).eq("id", editingId);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from("realisations").insert(record);
    if (error) throw new Error(error.message);
  }

  return fetchAdminRealisations();
}

export async function deleteRealisation(id) {
  if (!isSupabaseConfigured) {
    const next = readLocal("realisations_admin").filter((r) => r.id !== id);
    writeLocal("realisations_admin", next);
    return next;
  }

  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const { error } = await supabase.from("realisations").delete().eq("id", id);
  if (error) throw new Error(error.message);
  return fetchAdminRealisations();
}

// ==========================================
// GALERIE PHOTOS
// ==========================================

export async function fetchPublicGalerie() {
  if (!isSupabaseConfigured) {
    // Fallback data statique
    return [
      {
        id: 1,
        titre: "Cérémonies Officielles",
        description: "Moments forts des cérémonies et événements officiels de la commune",
        date: "2023-2024",
        photos: [
          { id: 1, url: "/images/tanaff-mayor.jpg", legende: "Le Maire lors d'une cérémonie officielle" },
          { id: 2, url: "/images/senegal-map-tanaff.jpg", legende: "Localisation de Tanaff" },
          { id: 3, url: "/images/logo-tanaff.jpg", legende: "Logo de la commune" },
        ]
      },
      {
        id: 2,
        titre: "Vues Aériennes",
        description: "Vue satellite et aérienne de la commune de Tanaff",
        date: "2024",
        photos: [
          { id: 4, url: "/images/tanaff-sat-1.jpg", legende: "Vue aérienne - Zone Nord" },
          { id: 5, url: "/images/tanaff-sat-2.jpg", legende: "Vue aérienne - Centre-ville" },
          { id: 6, url: "/images/tanaff-sat-3.jpg", legende: "Vue aérienne - Zone Sud" },
        ]
      },
      {
        id: 3,
        titre: "Patrimoine et Paysages",
        description: "Découvrez les beautés naturelles et le patrimoine de Tanaff",
        date: "2023-2024",
        photos: [
          { id: 7, url: "/images/tanaff-landscape.jpg", legende: "Paysage de Tanaff" },
          { id: 8, url: "/images/tanaff-market.jpg", legende: "Le marché traditionnel" },
          { id: 9, url: "/images/culture.jpg", legende: "Événement culturel" },
        ]
      }
    ];
  }

  const { data, error } = await supabase
    .from("galerie_albums")
    .select(`
      *,
      photos:galerie_photos(*)
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erreur chargement galerie Supabase:", error);
    return [];
  }

  return data || [];
}

export async function fetchAdminGalerie() {
  if (!isSupabaseConfigured) return readLocal("galerie_admin");

  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const { data, error } = await supabase
    .from("galerie_albums")
    .select(`
      *,
      photos:galerie_photos(*)
    `)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}

export async function saveAlbum(payload, editingId = null) {
  if (!isSupabaseConfigured) {
    const current = readLocal("galerie_admin");
    const entry = { ...payload, id: editingId ?? Date.now(), photos: payload.photos || [] };
    const next = editingId
      ? current.map((a) => (a.id === editingId ? entry : a))
      : [entry, ...current];
    writeLocal("galerie_admin", next);
    return next;
  }

  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const record = {
    titre: payload.titre,
    description: payload.description || "",
    date: payload.date || "",
  };

  if (editingId) {
    const { error } = await supabase.from("galerie_albums").update(record).eq("id", editingId);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from("galerie_albums").insert(record);
    if (error) throw new Error(error.message);
  }

  return fetchAdminGalerie();
}

export async function deleteAlbum(id) {
  if (!isSupabaseConfigured) {
    const next = readLocal("galerie_admin").filter((a) => a.id !== id);
    writeLocal("galerie_admin", next);
    return next;
  }

  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  // Les photos seront supprimées automatiquement grâce au ON DELETE CASCADE
  const { error } = await supabase.from("galerie_albums").delete().eq("id", id);
  if (error) throw new Error(error.message);
  return fetchAdminGalerie();
}

export async function addPhotoToAlbum(albumId, photo) {
  if (!isSupabaseConfigured) {
    const current = readLocal("galerie_admin");
    const next = current.map((album) => {
      if (album.id === albumId) {
        return {
          ...album,
          photos: [...(album.photos || []), { ...photo, id: Date.now() }]
        };
      }
      return album;
    });
    writeLocal("galerie_admin", next);
    return next;
  }

  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const record = {
    album_id: albumId,
    url: photo.url,
    legende: photo.legende || "",
    ordre: 0,
  };

  const { error } = await supabase.from("galerie_photos").insert(record);
  if (error) throw new Error(error.message);
  
  return fetchAdminGalerie();
}

export async function deletePhoto(photoId) {
  if (!isSupabaseConfigured) {
    const current = readLocal("galerie_admin");
    const next = current.map((album) => ({
      ...album,
      photos: (album.photos || []).filter((p) => p.id !== photoId)
    }));
    writeLocal("galerie_admin", next);
    return next;
  }

  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }

  const { error } = await supabase.from("galerie_photos").delete().eq("id", photoId);
  if (error) throw new Error(error.message);
  
  return fetchAdminGalerie();
}
