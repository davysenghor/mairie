import { useState, useEffect } from "react";
import {
  FileText,
  Download,
  Calendar,
  ChevronRight,
  BookOpen,
  Landmark,
  BarChart3,
  Eye,
  AlertCircle,
  Star,
  Newspaper,
  FolderOpen,
  Filter,
} from "lucide-react";
import { comptesRendus, bulletins, documentsOfficiels } from "../data/documents";
import { asset } from "../utils/asset";
import { getPublicDocuments } from "../utils/publicContent";
import { fetchPublicDocuments } from "../services/supabaseContent";

function parseDateISO(dateStr) {
  if (!dateStr) return new Date().toISOString().slice(0, 10);
  const fr = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(dateStr);
  if (fr) return `${fr[3]}-${fr[2]}-${fr[1]}`;
  const d = new Date(dateStr);
  return Number.isNaN(d.getTime()) ? new Date().toISOString().slice(0, 10) : d.toISOString().slice(0, 10);
}

const categorieIcons = {
  Planification: BarChart3,
  Gouvernance: Landmark,
  Finance: BookOpen,
};

function BadgeCategorie({ label }) {
  const colors = {
    Planification: "bg-blue-50 text-blue-700 border-blue-200",
    Gouvernance:   "bg-purple-50 text-purple-700 border-purple-200",
    Finance:       "bg-amber-50 text-amber-700 border-amber-200",
  };
  return (
    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${colors[label] || "bg-neutral-100 text-neutral-600 border-neutral-200"}`}>
      {label}
    </span>
  );
}

function BoutonTelechargement({ fichier, fichierNom, label = "Télécharger le PDF" }) {
  if (fichier) {
    const href = fichier.startsWith("/") ? asset(fichier) : fichier;
    return (
      <a
        href={href}
        download={fichierNom || true}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-senegal-green text-white text-sm font-medium hover:bg-senegal-green/90 transition-all duration-200 hover:shadow-md group"
      >
        <Download size={15} className="group-hover:-translate-y-0.5 transition-transform" />
        {label}
      </a>
    );
  }
  return (
    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-100 text-neutral-400 text-sm font-medium cursor-not-allowed border border-dashed border-neutral-300">
      <Download size={15} />
      Bientôt disponible
    </span>
  );
}

export default function Documents() {
  const [ongletActif, setOngletActif] = useState("cr");
  const [anneeFiltre, setAnneeFiltre] = useState("Toutes");
  const [adminDocs, setAdminDocs] = useState(() => getPublicDocuments());

  useEffect(() => {
    let active = true;
    fetchPublicDocuments().then((docs) => {
      if (active) setAdminDocs(docs);
    });
    return () => {
      active = false;
    };
  }, []);
  const adminCR = adminDocs
    .filter((d) => d.categorie === "Comptes-rendus")
    .map((d) => ({
      id: d.id,
      titre: d.titre,
      objet: d.description || "Document officiel publié par la mairie.",
      date: d.dateAjout || "",
      dateISO: parseDateISO(d.dateAjout),
      pages: "-",
      taille: d.fichierNom || "PDF",
      fichier: d.fichier,
      fichierNom: d.fichierNom,
    }));
  const adminBulletins = adminDocs
    .filter((d) => d.categorie === "Bulletins Municipaux")
    .map((d) => ({
      id: d.id,
      titre: d.titre,
      periode: d.dateAjout || "Publication municipale",
      description: d.description || "Bulletin municipal publié par la mairie de Tanaff.",
      pages: "-",
      taille: d.fichierNom || "PDF",
      fichier: d.fichier,
      fichierNom: d.fichierNom,
    }));
  const adminOfficiels = adminDocs
    .filter((d) => d.categorie !== "Comptes-rendus" && d.categorie !== "Bulletins Municipaux")
    .map((d) => ({
      id: d.id,
      titre: d.titre,
      categorie: d.categorie || "Gouvernance",
      description: d.description || "Document officiel mis à disposition par la mairie.",
      date: d.dateAjout || "",
      pages: "-",
      taille: d.fichierNom || "PDF",
      fichier: d.fichier,
      fichierNom: d.fichierNom,
    }));

  const allCR = [...adminCR, ...comptesRendus];
  const allBulletins = [...adminBulletins, ...bulletins];
  const allOfficiels = [...adminOfficiels, ...documentsOfficiels];

  const onglets = [
    { id: "cr", label: "Comptes-rendus", icon: FileText, count: allCR.length },
    { id: "bulletins", label: "Bulletins Municipaux", icon: Newspaper, count: allBulletins.length },
    { id: "officiels", label: "Documents Officiels", icon: FolderOpen, count: allOfficiels.length },
  ];

  // Années disponibles pour les CR
  const anneesDispos = ["Toutes", ...new Set(
    allCR.map((cr) => new Date(cr.dateISO).getFullYear().toString())
  ).values()].reverse();

  const crFiltres = anneeFiltre === "Toutes"
    ? allCR
    : allCR.filter((cr) => cr.dateISO.startsWith(anneeFiltre));

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Hero */}
      <section className="relative h-64 md:h-72 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={asset("/images/tanaff-hero.jpg")}
            alt="Documents officiels de la Mairie de Tanaff"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/85 to-neutral-900/50" />
        </div>
        <div className="container-mairie relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <FolderOpen size={20} className="text-senegal-yellow" />
            </div>
            <span className="text-senegal-yellow text-sm font-medium uppercase tracking-wider">Transparence & Gouvernance</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white">Documents Officiels</h1>
          <p className="text-white/80 mt-2 text-lg">
            Comptes-rendus, bulletins et documents de planification de la commune
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="tricolor-bar">
            <div className="w-1/3 bg-senegal-green" />
            <div className="w-1/3 bg-senegal-yellow" />
            <div className="w-1/3 bg-senegal-red" />
          </div>
        </div>
      </section>

      {/* Bandeau info transparence */}
      <div className="bg-senegal-green/5 border-b border-senegal-green/15">
        <div className="container-mairie py-3 flex items-center gap-3">
          <AlertCircle size={17} className="text-senegal-green flex-shrink-0" />
          <p className="text-sm text-neutral-700">
            Dans un souci de transparence, la mairie de Tanaff publie ses comptes-rendus, bulletins et documents de planification. Les documents seront mis en ligne progressivement.
          </p>
        </div>
      </div>

      <div className="container-mairie py-10 md:py-14">

        {/* Onglets */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-neutral-200 pb-0">
          {onglets.map((o) => {
            const Icon = o.icon;
            const actif = ongletActif === o.id;
            return (
              <button
                key={o.id}
                id={`onglet-${o.id}`}
                onClick={() => setOngletActif(o.id)}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-t-xl border-b-2 transition-all duration-200 ${
                  actif
                    ? "text-senegal-green border-senegal-green bg-white shadow-sm"
                    : "text-neutral-500 border-transparent hover:text-neutral-800 hover:border-neutral-300"
                }`}
              >
                <Icon size={16} />
                {o.label}
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${actif ? "bg-senegal-green text-white" : "bg-neutral-100 text-neutral-500"}`}>
                  {o.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Onglet : Comptes-rendus ── */}
        {ongletActif === "cr" && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-serif font-bold text-neutral-800">Comptes-rendus des Conseils Municipaux</h2>
                <p className="text-neutral-500 text-sm mt-1">
                  Procès-verbaux des séances du conseil municipal, publiés conformément aux obligations légales de transparence.
                </p>
              </div>
              {/* Filtre par année */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Filter size={15} className="text-neutral-400" />
                <select
                  value={anneeFiltre}
                  onChange={(e) => setAnneeFiltre(e.target.value)}
                  className="text-sm border border-neutral-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-senegal-green/30"
                >
                  {anneesDispos.map((a) => <option key={a}>{a}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-4">
              {crFiltres.map((cr) => (
                <div key={cr.id} className="bg-white rounded-2xl border border-neutral-200 hover:border-senegal-green/30 hover:shadow-md transition-all duration-200 p-6 flex flex-col md:flex-row md:items-center gap-5">
                  {/* Icône date */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-senegal-green/10 flex flex-col items-center justify-center border border-senegal-green/20">
                      <span className="text-xs font-medium text-senegal-green uppercase">
                        {new Date(cr.dateISO).toLocaleString("fr-FR", { month: "short" })}
                      </span>
                      <span className="text-xl font-bold text-senegal-green leading-tight">
                        {new Date(cr.dateISO).getDate()}
                      </span>
                      <span className="text-xs text-neutral-400">
                        {new Date(cr.dateISO).getFullYear()}
                      </span>
                    </div>
                  </div>

                  {/* Contenu */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-serif font-bold text-neutral-800 text-lg leading-tight">{cr.titre}</h3>
                    </div>
                    <p className="text-sm text-neutral-500 mb-3 line-clamp-2">{cr.objet}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400">
                      <span className="flex items-center gap-1"><FileText size={12} /> {cr.pages} pages</span>
                      <span className="flex items-center gap-1"><Download size={12} /> {cr.taille}</span>
                      <span className="flex items-center gap-1"><Calendar size={12} /> {cr.date}</span>
                    </div>
                  </div>

                  {/* Bouton */}
                  <div className="flex-shrink-0 flex gap-2">
                    <BoutonTelechargement fichier={cr.fichier} fichierNom={cr.fichierNom} />
                  </div>
                </div>
              ))}
            </div>

            {crFiltres.length === 0 && (
              <div className="text-center py-16 text-neutral-400">
                <FileText size={40} className="mx-auto mb-3 opacity-40" />
                <p className="font-medium">Aucun document pour cette année.</p>
              </div>
            )}
          </div>
        )}

        {/* ── Onglet : Bulletins Municipaux ── */}
        {ongletActif === "bulletins" && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-serif font-bold text-neutral-800">Bulletins Municipaux</h2>
              <p className="text-neutral-500 text-sm mt-1">
                Publications semestrielles de la commune. Retrouvez l'actualité, les projets et la vie locale de Tanaff.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {allBulletins.map((b) => (
                <div key={b.id} className="bg-white rounded-2xl border border-neutral-200 hover:border-senegal-green/30 hover:shadow-md transition-all duration-200 overflow-hidden group">
                  {/* En-tête coloré */}
                  <div className="bg-gradient-to-br from-senegal-green to-emerald-700 p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 opacity-10 rounded-full bg-white -translate-y-8 translate-x-8" />
                    <div className="relative z-10">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-senegal-yellow text-xs font-semibold uppercase tracking-wider">{b.periode}</span>
                          <h3 className="text-white font-serif font-bold text-xl mt-1">{b.titre}</h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                          <Newspaper size={22} className="text-white" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Corps */}
                  <div className="p-6">
                    <p className="text-sm text-neutral-600 leading-relaxed mb-5">{b.description}</p>
                    <div className="flex flex-wrap gap-4 text-xs text-neutral-400 mb-5">
                      <span className="flex items-center gap-1"><FileText size={12} /> {b.pages} pages</span>
                      <span className="flex items-center gap-1"><Download size={12} /> {b.taille}</span>
                    </div>
                    <BoutonTelechargement fichier={b.fichier} fichierNom={b.fichierNom} label="Télécharger le bulletin" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Onglet : Documents Officiels ── */}
        {ongletActif === "officiels" && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-serif font-bold text-neutral-800">Documents Officiels</h2>
              <p className="text-neutral-500 text-sm mt-1">
                Textes de référence, budgets et documents stratégiques de la commune de Tanaff.
              </p>
            </div>

            <div className="space-y-5">
              {allOfficiels.map((doc) => {
                const CatIcon = categorieIcons[doc.categorie] || FileText;
                return (
                  <div
                    key={doc.id}
                    className={`bg-white rounded-2xl border transition-all duration-200 p-6 flex flex-col md:flex-row md:items-start gap-5 ${
                      doc.important
                        ? "border-senegal-yellow/50 shadow-md ring-1 ring-senegal-yellow/20"
                        : "border-neutral-200 hover:border-senegal-green/30 hover:shadow-md"
                    }`}
                  >
                    {/* Icône */}
                    <div className="flex-shrink-0">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center border ${
                        doc.important
                          ? "bg-senegal-yellow/10 border-senegal-yellow/30"
                          : "bg-senegal-green/10 border-senegal-green/20"
                      }`}>
                        <CatIcon size={26} className={doc.important ? "text-amber-600" : "text-senegal-green"} />
                      </div>
                    </div>

                    {/* Contenu */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        {doc.important && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-senegal-yellow/20 text-amber-700 border border-senegal-yellow/40">
                            <Star size={11} fill="currentColor" />
                            Document clé
                          </span>
                        )}
                        <BadgeCategorie label={doc.categorie} />
                      </div>
                      <h3 className="font-serif font-bold text-neutral-800 text-lg mb-2">{doc.titre}</h3>
                      <p className="text-sm text-neutral-500 leading-relaxed mb-4">{doc.description}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-neutral-400">
                        <span className="flex items-center gap-1"><Calendar size={12} /> Publié en {doc.date}</span>
                        <span className="flex items-center gap-1"><FileText size={12} /> {doc.pages} pages</span>
                        <span className="flex items-center gap-1"><Download size={12} /> {doc.taille}</span>
                      </div>
                    </div>

                    {/* Bouton */}
                    <div className="flex-shrink-0">
                      <BoutonTelechargement fichier={doc.fichier} fichierNom={doc.fichierNom} label="Télécharger" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Note PDC */}
            <div className="mt-8 p-5 rounded-2xl bg-amber-50 border border-amber-200 flex gap-3">
              <AlertCircle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800">
                <strong>Note :</strong> Le Plan de Développement Communal (PDC 2022-2026) est le document de référence de la commune. 
                Pour le recevoir en version papier, contactez la mairie au <strong>+221 33 994 10 15</strong>.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
