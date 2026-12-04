// ─── Comptes-rendus des Conseils Municipaux ────────────────────────────────
export const comptesRendus = [
  {
    id: 1,
    titre: "Compte-rendu du Conseil Municipal — Séance ordinaire",
    date: "15 mars 2024",
    dateISO: "2024-03-15",
    objet: "Adoption du budget primitif 2024, état d'avancement du PDC, questions diverses.",
    pages: 12,
    taille: "1.2 Mo",
    fichier: null, // Remplacer par le vrai chemin PDF quand disponible
  },
  {
    id: 2,
    titre: "Compte-rendu du Conseil Municipal — Séance extraordinaire",
    date: "28 juin 2024",
    dateISO: "2024-06-28",
    objet: "Approbation du projet d'extension du réseau d'eau potable au quartier Bading.",
    pages: 8,
    taille: "0.9 Mo",
    fichier: null,
  },
  {
    id: 3,
    titre: "Compte-rendu du Conseil Municipal — Séance ordinaire",
    date: "18 octobre 2024",
    dateISO: "2024-10-18",
    objet: "Bilan du premier semestre, affectation budgétaire, élection des délégués de quartier.",
    pages: 14,
    taille: "1.5 Mo",
    fichier: null,
  },
  {
    id: 4,
    titre: "Compte-rendu du Conseil Municipal — Séance ordinaire",
    date: "20 décembre 2024",
    dateISO: "2024-12-20",
    objet: "Clôture budgétaire 2024, orientations pour 2025, vœux de fin d'année.",
    pages: 10,
    taille: "1.1 Mo",
    fichier: null,
  },
  {
    id: 5,
    titre: "Compte-rendu du Conseil Municipal — Séance ordinaire",
    date: "14 février 2025",
    dateISO: "2025-02-14",
    objet: "Vote du budget 2025, programme d'investissement, état des marchés publics en cours.",
    pages: 16,
    taille: "1.8 Mo",
    fichier: null,
  },
  {
    id: 6,
    titre: "Compte-rendu du Conseil Municipal — Séance ordinaire",
    date: "22 mai 2025",
    dateISO: "2025-05-22",
    objet: "Bilan PDC 2022-2025, projets de développement rural, partenariats intercommunaux.",
    pages: 11,
    taille: "1.3 Mo",
    fichier: null,
  },
];

// ─── Bulletins Municipaux ──────────────────────────────────────────────────
export const bulletins = [
  {
    id: 1,
    titre: "Bulletin Municipal de Tanaff — N°1",
    periode: "Janvier - Juin 2023",
    annee: 2023,
    description:
      "Premier bulletin officiel de la commune. Au sommaire : message du Maire, bilan de la première année de mandat, projets structurants, vie associative.",
    couverture: null,
    pages: 24,
    taille: "3.2 Mo",
    fichier: null,
  },
  {
    id: 2,
    titre: "Bulletin Municipal de Tanaff — N°2",
    periode: "Juillet - Décembre 2023",
    annee: 2023,
    description:
      "Au sommaire : avancement du PDC 2022-2026, inauguration du forage de Bading, résultats scolaires, reportage sur le marché hebdomadaire.",
    couverture: null,
    pages: 28,
    taille: "3.8 Mo",
    fichier: null,
  },
  {
    id: 3,
    titre: "Bulletin Municipal de Tanaff — N°3",
    periode: "Janvier - Juin 2024",
    annee: 2024,
    description:
      "Au sommaire : budget 2024, état civil (naissances, mariages), focus sur les femmes entrepreneures de la commune, agenda culturel.",
    couverture: null,
    pages: 32,
    taille: "4.1 Mo",
    fichier: null,
  },
  {
    id: 4,
    titre: "Bulletin Municipal de Tanaff — N°4",
    periode: "Juillet - Décembre 2024",
    annee: 2024,
    description:
      "Au sommaire : bilan mi-mandat, projets financés par l'UEMOA, portraits d'acteurs locaux, calendrier des fêtes et manifestations 2025.",
    couverture: null,
    pages: 30,
    taille: "3.9 Mo",
    fichier: null,
  },
];

// ─── Documents Officiels (PDC, etc.) ──────────────────────────────────────
export const documentsOfficiels = [
  {
    id: 1,
    titre: "Plan de Développement Communal 2022 - 2026",
    categorie: "Planification",
    description:
      "Document stratégique de référence de la commune de Tanaff. Il définit les axes prioritaires de développement pour la période 2022-2026 : économie locale, services sociaux de base et gouvernance inclusive.",
    date: "Juillet 2022",
    pages: 87,
    taille: "2.4 Mo",
    fichier: "/documents/PDC-Tanaff-2022-2026.pdf",
    important: true,
  },
  {
    id: 2,
    titre: "Règlement Intérieur du Conseil Municipal",
    categorie: "Gouvernance",
    description:
      "Texte régissant le fonctionnement interne du conseil municipal de Tanaff : convocation, quorum, vote, commissions permanentes.",
    date: "Septembre 2022",
    pages: 18,
    taille: "0.8 Mo",
    fichier: null,
  },
  {
    id: 3,
    titre: "Budget Primitif 2025",
    categorie: "Finance",
    description:
      "Budget voté par le conseil municipal pour l'exercice 2025. Détail des recettes et dépenses de fonctionnement et d'investissement.",
    date: "Février 2025",
    pages: 22,
    taille: "1.1 Mo",
    fichier: null,
  },
];
