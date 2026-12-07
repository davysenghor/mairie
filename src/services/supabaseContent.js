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
