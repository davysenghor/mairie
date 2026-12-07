import { news } from "../data/news";
import { agendaEvents } from "../data/agenda";

function readStorageArray(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getPublicNews() {
  const adminNews = readStorageArray("actualites_publiques")
    .filter((item) => item && item.visible !== false)
    .map((item) => ({
      ...item,
      image: item.image || "/images/tanaff-hero.jpg",
    }));

  return [...adminNews, ...news];
}

function normalizeEvent(evt) {
  let jour = evt.jour;
  let mois = evt.mois;
  let dateLabel = evt.date;

  if ((!jour || !mois) && evt.date) {
    const parsed = new Date(evt.date);
    if (!Number.isNaN(parsed.getTime())) {
      jour = jour || String(parsed.getDate()).padStart(2, "0");
      mois =
        mois ||
        parsed
          .toLocaleDateString("fr-FR", { month: "short" })
          .replace(".", "")
          .replace(/^./, (c) => c.toUpperCase());
      if (/^\d{4}-\d{2}-\d{2}$/.test(evt.date)) {
        dateLabel = parsed.toLocaleDateString("fr-FR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        });
      }
    }
  }

  return {
    ...evt,
    jour: jour || "--",
    mois: mois || "",
    date: dateLabel || "",
    horaire: evt.horaire || evt.heure || "À confirmer",
    categorie: evt.categorie || evt.type || "Événement",
  };
}

export function getPublicAgenda() {
  const adminEvents = readStorageArray("agenda_public")
    .filter((item) => item && item.visible !== false)
    .map(normalizeEvent);

  return [...adminEvents, ...agendaEvents];
}

export function getPublicDocuments() {
  return readStorageArray("documents_publics").filter(
    (item) => item && item.visible !== false
  );
}
