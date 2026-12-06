export const commune = {
  nom: "Tanaff",
  nomComplet: "Commune de Tanaff",
  region: "Sédhiou",
  departement: "Goudomp",
  arrondissement: "Simbandi Brassou",
  population: "6 683",
  superficie: "6,25 km²",
  nbVillages: 5,
  nbHameaux: 1,
  creation: "2008",
  devise: "Un Peuple, Un But, Une Foi",
  adresse: "Hôtel de Ville, Quartier Mansacounda, Tanaff",
  codePostal: "CP 27402",
  telephone: "+221 33 994 10 15",
  telephone2: "+221 77 612 34 58",
  email: "contact@mairie-tanaff.sn",
  horaires: [
    { jour: "Lundi - Vendredi", heure: "08h00 - 13h00 / 15h00 - 17h00" },
    { jour: "Samedi", heure: "Fermé (jour non ouvrable)" },
    { jour: "Dimanche", heure: "Fermé" },
  ],
  maire: {
    nom: "Léonce Nzally",
    fonction: "Maire de la Commune",
    mandat: "2022 - 2027",
    photo: "/images/tanaff-mayor.jpg",
    message: `Chers habitants de Tanaff, chères familles, chers compatriotes,

C'est avec un profond sentiment de responsabilité et d'humilité que je vous adresse, au nom du conseil municipal, mes salutations les plus fraternelles. Notre commune, fondée vers 1840 par Moussa Doussou Kouyaté venu de Sikasso (Mali), est aujourd'hui un carrefour stratégique de la Moyenne-Casamance, situé à seulement 11 km de la frontière avec la République de Guinée-Bissau.

Depuis notre élection en 2022, nous nous sommes engagés à mettre en œuvre notre Plan de Développement Communal (PDC 2022-2026) articulé autour de trois axes : le renforcement de l'économie locale, l'amélioration des services sociaux de base, et la promotion d'une gouvernance inclusive. Ce site web s'inscrit dans cette démarche de transparence et d'accessibilité.

Tanaff, avec ses cinq quartiers — Néma, Moricounda, Escale, Bading et Mansacounda — est une terre de brassage culturel où Mandingues, Peuls, Balantes, Wolofs, Manjacques, Mancagnes, Sarakholés et Diolas vivent en harmonie depuis des générations. Cette diversité est notre force.

Ensemble, bâtissons une commune carrefour, prospère et solidaire, fidèle à notre devise nationale : « Un Peuple, Un But, Une Foi ».

Léonce Nzally
Maire de Tanaff`,
  },
  chiffres: [
    { label: "Habitants", value: "6 683", icon: "Users" },
    { label: "Superficie", value: "6,25 km²", icon: "Map" },
    { label: "Quartiers", value: "5", icon: "TreePalm" },
    { label: "Conseillers", value: "40", icon: "Home" },
  ],
};

export const conseilMunicipal = [
  { nom: "Léonce Nzally", role: "Maire", photo: "/images/tanaff-mayor.jpg" },
  { nom: "Baba Youssouph Dramé", role: "1er Adjoint au Maire", photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400" },
  { nom: "Awa Sané", role: "2ème Adjointe au Maire", photo: "https://images.pexels.com/photos/31647492/pexels-photo-31647492.jpeg?auto=compress&cs=tinysrgb&h=400&w=400" },
  { nom: "Amadou Sadio", role: "Président Commission Domaniale", photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400" },
  { nom: "Fatoumata Kouyaté", role: "Présidente Commission Action Sociale", photo: "https://images.pexels.com/photos/31647492/pexels-photo-31647492.jpeg?auto=compress&cs=tinysrgb&h=400&w=400" },
  { nom: "Marcel Farrage", role: "Président Commission Éducation & TIC", photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400" },
  { nom: "Binta Cissé", role: "Présidente Commission Environnement", photo: "https://images.pexels.com/photos/31647492/pexels-photo-31647492.jpeg?auto=compress&cs=tinysrgb&h=400&w=400" },
  { nom: "Mamadou Lamine Touré", role: "Président Commission Finances", photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400" },
  { nom: "Doro Niang", role: "Président Commission Planification & Coopération", photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400" },
  { nom: "Yousouph Biaye", role: "Président Commission Jeunesse & Sports", photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400" },
  { nom: "Ansoumana Sané", role: "Président Commission Santé & Hygiène", photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400" },
  { nom: "Abdoulaye Cissé", role: "Président Commission Gestion de l'Eau", photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400" },
];

export const villages = [
  { nom: "Néma", population: "~1 400", statut: "Quartier - Infrastructures sociales" },
  { nom: "Moricounda", population: "~1 200", statut: "Quartier - Apprentissage religieux" },
  { nom: "Escale", population: "~1 800", statut: "Quartier - Affaires commerciales" },
  { nom: "Mansacounda", population: "~1 500", statut: "Quartier administratif" },
  { nom: "Bading", population: "~783", statut: "Quartier - Ruralité" },
  { nom: "Bading (village rattaché)", population: "~0", statut: "Village rattaché" },
];

export const quartiers = [
  {
    nom: "Néma",
    description: "Quartier des infrastructures sociales. Abrite le forage principal, le lycée, le stade municipal et le mini complexe sportif (basket, handball, volleyball).",
    icon: "Building2",
  },
  {
    nom: "Moricounda",
    description: "Quartier d'apprentissage religieux. Caractérisé par la présence de nombreuses écoles coraniques (Daaras). Abrite l'unique poste de santé de la commune.",
    icon: "Heart",
  },
  {
    nom: "Escale",
    description: "Quartier des affaires commerciales. On y trouve le marché central, le marché hebdomadaire (dimanche), la grande mosquée, l'église, la Poste, la Brigade des Douanes et le Cantonnement militaire.",
    icon: "ShoppingBag",
  },
  {
    nom: "Mansacounda",
    description: "Quartier administratif traversé par la RN6. Abrite la Mairie (Hôtel de Ville), la Sous-Préfecture, la Brigade de Gendarmerie, le Poste de Police frontalier, le Musée des traditions culturelles et la gare routière.",
    icon: "Landmark",
  },
  {
    nom: "Bading",
    description: "Quartier de la ruralité, excentré et caractérisé par un environnement rural. Dispose d'une école élémentaire publique et d'un mini forage.",
    icon: "TreePine",
  },
];
