import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { 
  FileText, 
  Upload, 
  X, 
  CheckCircle, 
  AlertCircle,
  Phone,
  Mail,
  User,
  MapPin,
  Calendar,
  CreditCard,
  ArrowRight,
  ArrowLeft,
  Info
} from "lucide-react";
import { creerDemande } from "../config/api";

const TYPE_DOCUMENTS = [
  {
    id: "acte_naissance",
    nom: "Acte de naissance",
    delai: "3 à 5 jours ouvrables",
    cout: "1 000 FCFA",
    gratuit: false,
    documents_requis: [
      "Pièce d'identité du déclarant",
      "Certificat de naissance ou jugement supplétif",
      "Fiche de renseignement dûment remplie"
    ],
    description: "Document officiel attestant de la naissance d'une personne"
  },
  {
    id: "extrait_naissance",
    nom: "Extrait de naissance",
    delai: "3 à 5 jours ouvrables",
    cout: "1 000 FCFA",
    gratuit: false,
    documents_requis: [
      "Pièce d'identité du demandeur",
      "Certificat de naissance ou jugement supplétif",
      "Fiche de renseignement dûment remplie"
    ],
    description: "Document officiel attestant de la naissance d'une personne"
  },
  {
    id: "acte_mariage",
    nom: "Acte de mariage",
    delai: "5 à 7 jours ouvrables",
    cout: "2 000 FCFA",
    gratuit: false,
    documents_requis: [
      "Pièces d'identité des deux conjoints",
      "Certificat de célibat ou de résidence",
      "Copie de l'acte de naissance des conjoints",
      "Déclaration conjointe de mariage"
    ],
    description: "Document officiel constatant l'union civile entre deux personnes"
  },
  {
    id: "acte_deces",
    nom: "Acte de décès",
    delai: "24 à 48 heures",
    cout: "Gratuit",
    gratuit: true,
    documents_requis: [
      "Pièce d'identité du déclarant",
      "Certificat de décès délivré par un médecin",
      "Pièce d'identité du défunt (si disponible)",
      "Fiche de renseignement sur le défunt"
    ],
    description: "Document officiel attestant du décès d'une personne"
  },
  {
    id: "certificat_residence",
    nom: "Certificat de résidence",
    delai: "2 à 3 jours ouvrables",
    cout: "500 FCFA",
    gratuit: false,
    documents_requis: [
      "Pièce d'identité du demandeur",
      "Attestation de résidence signée par le chef de quartier",
      "Justificatif de domicile (facture d'eau/électricité)"
    ],
    description: "Attestation prouvant que vous résidez effectivement dans la commune de Tanaff"
  },
  {
    id: "permis_construire",
    nom: "Permis de construire",
    delai: "30 à 60 jours",
    cout: "15 000 FCFA",
    gratuit: false,
    documents_requis: [
      "Demande sur formulaire dûment rempli",
      "Plan de situation du terrain",
      "Plan de masse et façades",
      "Titre de propriété ou acte de concession"
    ],
    description: "Autorisation administrative pour toute construction nouvelle"
  },
  {
    id: "autorisation_lotissement",
    nom: "Autorisation de lotissement",
    delai: "45 à 90 jours",
    cout: "50 000 FCFA",
    gratuit: false,
    documents_requis: [
      "Demande adressée au Maire",
      "Titre de propriété du terrain à lotir",
      "Plan de lotissement approuvé par un géomètre",
      "Étude d'impact environnemental (si requis)"
    ],
    description: "Autorisation pour diviser une propriété en plusieurs lots"
  },
  {
    id: "certificat_conformite",
    nom: "Certificat de conformité",
    delai: "15 à 30 jours",
    cout: "10 000 FCFA",
    gratuit: false,
    documents_requis: [
      "Copie du permis de construire initial",
      "Procès-verbal de réception des travaux",
      "Plan de recollement (si modifications)",
      "Demande de certificat de conformité"
    ],
    description: "Document attestant que les travaux sont conformes au permis de construire"
  },
  {
    id: "permis_circuler",
    nom: "Permis de circuler",
    delai: "2 à 5 jours ouvrables",
    cout: "Variable selon le type de véhicule",
    gratuit: false,
    documents_requis: [
      "Pièce d'identité du demandeur",
      "Carte grise du véhicule",
      "Attestation d'assurance en cours de validité",
      "Visite technique à jour",
      "Fiche de renseignement sur le véhicule"
    ],
    description: "Autorisation de circulation pour véhicules commerciaux"
  },
  {
    id: "autorisation_commerce",
    nom: "Autorisation d'exercice commercial",
    delai: "3 à 7 jours ouvrables",
    cout: "2 000 FCFA",
    gratuit: false,
    documents_requis: [
      "Pièce d'identité du demandeur",
      "Registre de commerce (ou en cours)",
      "Bail commercial ou titre de propriété du local",
      "Fiche de renseignement sur l'activité"
    ],
    description: "Autorisation pour exercer une activité commerciale"
  },
  {
    id: "attestation_vie",
    nom: "Attestation de vie",
    delai: "Immédiat à 24h",
    cout: "Gratuit",
    gratuit: true,
    documents_requis: [
      "Pièce d'identité du demandeur",
      "Photo d'identité récente (à télécharger)",
      "Justificatif de l'organisme demandeur"
    ],
    description: "Document certifiant qu'une personne est vivante à une date donnée"
  },
  {
    id: "certificat_indigence",
    nom: "Certificat d'indigence",
    delai: "7 à 14 jours",
    cout: "Gratuit",
    gratuit: true,
    documents_requis: [
      "Pièce d'identité du demandeur",
      "Attestation de résidence à Tanaff",
      "Attestation du chef de quartier"
    ],
    description: "Attestation reconnaissant l'état d'indigence d'une personne"
  },
  {
    id: "legalisation",
    nom: "Légalisation de documents",
    delai: "Immédiat",
    cout: "200 FCFA par signature",
    gratuit: false,
    documents_requis: [
      "Pièce d'identité du demandeur",
      "Document original à légaliser (scan ou photo)",
      "Le signataire doit être présent (sauf si procuration)"
    ],
    description: "Authentification officielle de la signature apposée sur un document"
  },
  {
    id: "recensement",
    nom: "Recensement",
    delai: "Immédiat (lors des périodes de recensement)",
    cout: "Gratuit",
    gratuit: true,
    documents_requis: [
      "Pièce d'identité ou extrait de naissance",
      "Certificat de résidence",
      "Photo d'identité récente"
    ],
    description: "Inscription au registre de recensement communal pour les citoyens âgés de 15 ans et plus"
  }
];

const QUARTIERS = ["Néma", "Moricounda", "Escale", "Mansacounda", "Bading"];

const MODES_PAIEMENT = [
  { id: "orange_money", nom: "Orange Money", icon: "🟠" },
  { id: "wave", nom: "Wave", icon: "🔵" },
  { id: "especes", nom: "Paiement sur place (espèces)", icon: "💵" }
];

export default function DemandeDocument() {
  const [searchParams] = useSearchParams();
  const serviceFromUrl = searchParams.get('service');
  
  const [etape, setEtape] = useState(1); // 1: Type doc, 2: Infos perso, 3: Upload, 4: Paiement, 5: Confirmation
  const [formData, setFormData] = useState({
    type_document: "",
    nom_complet: "",
    telephone: "",
    email: "",
    numero_cni: "",
    date_naissance: "",
    lieu_naissance: "",
    adresse: "",
    quartier: "",
    type_demandeur: "", // "propre" ou "autre_personne"
    numero_registre: "",
    annee_registre: "",
    mode_paiement: "",
    mode_retrait: "mairie" // mairie ou livraison
  });
  
  // Pré-sélectionner le service depuis l'URL
  useEffect(() => {
    if (serviceFromUrl) {
      // Trouver le document qui correspond au nom du service
      const docTrouve = TYPE_DOCUMENTS.find(doc => 
        doc.nom.toLowerCase() === serviceFromUrl.toLowerCase()
      );
      if (docTrouve) {
        setFormData(prev => ({ ...prev, type_document: docTrouve.id }));
      }
    }
  }, [serviceFromUrl]);
  
  const [fichiers, setFichiers] = useState([]);
  const [erreurs, setErreurs] = useState({});
  const [soumis, setSoumis] = useState(false);
  const [numeroSuivi, setNumeroSuivi] = useState("");

  const documentSelectionne = TYPE_DOCUMENTS.find(d => d.id === formData.type_document);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Effacer l'erreur quand l'utilisateur corrige
    if (erreurs[name]) {
      setErreurs(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const nouveauxFichiers = files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      nom: file.name,
      taille: file.size,
      type: file.type,
      file: file
    }));
    setFichiers(prev => [...prev, ...nouveauxFichiers]);
  };

  const supprimerFichier = (id) => {
    setFichiers(prev => prev.filter(f => f.id !== id));
  };

  const validerEtape1 = () => {
    if (!formData.type_document) {
      setErreurs({ type_document: "Veuillez sélectionner un type de document" });
      return false;
    }
    setErreurs({});
    setEtape(2);
    // Scroll vers le haut
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const validerEtape2 = () => {
    const nouvellesErreurs = {};
    
    if (!formData.nom_complet.trim()) nouvellesErreurs.nom_complet = "Le nom complet est requis";
    if (!formData.telephone.trim()) nouvellesErreurs.telephone = "Le numéro de téléphone est requis";
    if (formData.telephone && !/^(77|78|76|70|75)\d{7}$/.test(formData.telephone.replace(/\s/g, ""))) {
      nouvellesErreurs.telephone = "Numéro invalide (format: 77 123 45 67)";
    }
    if (!formData.email.trim()) nouvellesErreurs.email = "L'email est requis";
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nouvellesErreurs.email = "Email invalide";
    }
    if (!formData.quartier) nouvellesErreurs.quartier = "Le quartier est requis";

    // Validation pour acte de naissance
    if (formData.type_document === "acte_naissance" || formData.type_document === "extrait_naissance") {
      if (!formData.type_demandeur) {
        nouvellesErreurs.type_demandeur = "Veuillez sélectionner le type de demande";
      }
      if (formData.type_demandeur && !formData.numero_registre.trim()) {
        nouvellesErreurs.numero_registre = "Le numéro de registre est requis";
      }
      if (formData.type_demandeur && !formData.annee_registre.trim()) {
        nouvellesErreurs.annee_registre = "L'année du registre est requise";
      }
      if (formData.annee_registre && !/^\d{4}$/.test(formData.annee_registre)) {
        nouvellesErreurs.annee_registre = "Format invalide (4 chiffres attendus)";
      }
    }

    if (Object.keys(nouvellesErreurs).length > 0) {
      setErreurs(nouvellesErreurs);
      return false;
    }

    setErreurs({});
    setEtape(3);
    // Scroll vers le haut
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const validerEtape3 = () => {
    if (fichiers.length === 0) {
      setErreurs({ fichiers: "Veuillez télécharger au moins un document justificatif" });
      return false;
    }
    setErreurs({});
    // Soumettre directement (pas d'étape paiement en ligne)
    soumettreFormulaire();
  };

  const soumettreFormulaire = async () => {
    try {
      setErreurs({});
      
      // Préparer FormData pour l'upload
      const formDataToSend = new FormData();
      
      // Nettoyer le téléphone (enlever les espaces)
      const telephoneNettoye = formData.telephone.replace(/\s/g, '');
      
      // Ajouter les données du formulaire
      Object.keys(formData).forEach(key => {
        if (formData[key]) {
          // Utiliser le téléphone nettoyé
          if (key === 'telephone') {
            formDataToSend.append(key, telephoneNettoye);
          } else {
            formDataToSend.append(key, formData[key]);
          }
        }
      });
      
      // Forcer le paiement sur place (espèces au retrait)
      formDataToSend.append('mode_paiement', 'especes');
      
      // Ajouter les fichiers
      fichiers.forEach(fichier => {
        formDataToSend.append('fichiers', fichier.file);
      });

      console.log('📤 Envoi de la demande à l\'API...');

      // Envoyer à l'API
      const data = await creerDemande(formDataToSend);

      if (data.success) {
        console.log('✅ Demande créée avec succès:', data.data);
        setNumeroSuivi(data.data.numero_suivi);
        setSoumis(true);
        setEtape(4); // Passer à la confirmation
      } else {
        // Afficher les erreurs de validation
        if (data.errors && Array.isArray(data.errors)) {
          const messages = data.errors.map(e => e.msg).join(', ');
          throw new Error(messages);
        }
        throw new Error(data.error || 'Erreur lors de la soumission');
      }
    } catch (error) {
      console.error('❌ Erreur soumission:', error);
      
      // Message d'erreur détaillé
      let messageErreur = 'Erreur lors de la soumission';
      
      if (error.message) {
        messageErreur = error.message;
      } else if (error.response?.data?.errors) {
        const erreurs = error.response.data.errors;
        messageErreur = erreurs.map(e => e.msg).join(', ');
      }
      
      setErreurs({ 
        soumission: messageErreur
      });
    }
  };

  const formatTaille = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Header */}
      <header className="relative h-48 md:h-56 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-senegal-green to-senegal-green/80" />
        <div className="container-mairie relative z-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors"
          >
            <ArrowLeft size={16} />
            Retour aux services
          </Link>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-white">
            Demande de document en ligne
          </h1>
          <p className="text-white/90 mt-2 text-lg">
            Remplissez le formulaire pour faire votre demande
          </p>
        </div>
      </header>

      <div className="section-padding">
        <div className="container-mairie max-w-4xl">
          {/* Indicateur d'étapes */}
          {!soumis && (
            <div className="mb-12">
              <div className="flex items-center justify-between">
                {[
                  { num: 1, label: "Type de document" },
                  { num: 2, label: "Vos informations" },
                  { num: 3, label: "Documents" }
                ].map((step, index) => (
                  <div key={step.num} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-1">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                          etape > step.num
                            ? "bg-senegal-green text-white"
                            : etape === step.num
                            ? "bg-senegal-green text-white ring-4 ring-senegal-green/20"
                            : "bg-neutral-200 text-neutral-500"
                        }`}
                      >
                        {etape > step.num ? "✓" : step.num}
                      </div>
                      <span
                        className={`text-xs mt-2 text-center hidden sm:block ${
                          etape >= step.num ? "text-neutral-800 font-medium" : "text-neutral-400"
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                    {index < 2 && (
                      <div
                        className={`h-1 flex-1 mx-2 transition-all ${
                          etape > step.num ? "bg-senegal-green" : "bg-neutral-200"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Formulaire */}
          <div className="bg-white rounded-2xl shadow-lg border border-neutral-200 p-6 md:p-10">
            {/* Étape 1 : Choix du document */}
            {etape === 1 && (
              <div>
                <h2 className="text-2xl font-serif font-bold text-neutral-800 mb-2">
                  Quel document souhaitez-vous obtenir ?
                </h2>
                <p className="text-neutral-500 mb-8">
                  Sélectionnez le type de document dont vous avez besoin
                </p>

                <div className="space-y-4">
                  {TYPE_DOCUMENTS.map((doc) => (
                    <label
                      key={doc.id}
                      className={`block p-5 border-2 rounded-xl cursor-pointer transition-all hover:border-senegal-green/50 ${
                        formData.type_document === doc.id
                          ? "border-senegal-green bg-senegal-green/5"
                          : "border-neutral-200"
                      }`}
                    >
                      <input
                        type="radio"
                        name="type_document"
                        value={doc.id}
                        checked={formData.type_document === doc.id}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            formData.type_document === doc.id
                              ? "bg-senegal-green text-white"
                              : "bg-neutral-100 text-neutral-400"
                          }`}
                        >
                          <FileText size={24} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <h3 className="font-serif font-bold text-neutral-800 text-lg">
                              {doc.nom}
                            </h3>
                            <span
                              className={`text-sm font-bold px-3 py-1 rounded-full ${
                                doc.gratuit
                                  ? "bg-green-100 text-green-700"
                                  : "bg-senegal-yellow/20 text-neutral-800"
                              }`}
                            >
                              {doc.cout}
                            </span>
                          </div>
                          <p className="text-sm text-neutral-600 mb-2">{doc.description}</p>
                          <div className="flex items-center gap-4 text-xs text-neutral-500">
                            <span className="flex items-center gap-1">
                              <Calendar size={12} />
                              {doc.delai}
                            </span>
                          </div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>

                {erreurs.type_document && (
                  <p className="text-red-600 text-sm mt-4 flex items-center gap-2">
                    <AlertCircle size={16} />
                    {erreurs.type_document}
                  </p>
                )}

                {documentSelectionne && (
                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-neutral-800 mb-2 flex items-center gap-2">
                      <Info size={16} className="text-blue-600" />
                      Documents à préparer
                    </h4>
                    <ul className="text-sm text-neutral-700 space-y-1">
                      {documentSelectionne.documents_requis.map((doc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-blue-600 mt-0.5">•</span>
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button onClick={validerEtape1} className="btn-primary w-full mt-8">
                  Continuer
                  <ArrowRight size={18} />
                </button>
              </div>
            )}

            {/* Étape 2 : Informations personnelles */}
            {etape === 2 && (
              <div>
                <h2 className="text-2xl font-serif font-bold text-neutral-800 mb-2">
                  Vos informations personnelles
                </h2>
                <p className="text-neutral-500 mb-8">
                  Renseignez vos coordonnées pour le traitement de votre demande
                </p>

                <div className="space-y-6">
                  {/* Nom complet */}
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Nom complet <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <input
                        type="text"
                        name="nom_complet"
                        value={formData.nom_complet}
                        onChange={handleInputChange}
                        placeholder="Ex: Mamadou Lamine DIALLO"
                        className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent ${
                          erreurs.nom_complet ? "border-red-500" : "border-neutral-200"
                        }`}
                      />
                    </div>
                    {erreurs.nom_complet && (
                      <p className="text-red-600 text-sm mt-1">{erreurs.nom_complet}</p>
                    )}
                  </div>

                  {/* Téléphone et Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Téléphone <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type="tel"
                          name="telephone"
                          value={formData.telephone}
                          onChange={handleInputChange}
                          placeholder="77 123 45 67"
                          className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent ${
                            erreurs.telephone ? "border-red-500" : "border-neutral-200"
                          }`}
                        />
                      </div>
                      {erreurs.telephone && (
                        <p className="text-red-600 text-sm mt-1">{erreurs.telephone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="votre@email.com"
                          className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent ${
                            erreurs.email ? "border-red-500" : "border-neutral-200"
                          }`}
                        />
                      </div>
                      {erreurs.email && (
                        <p className="text-red-600 text-sm mt-1">{erreurs.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Adresse et Quartier */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Adresse
                      </label>
                      <div className="relative">
                        <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type="text"
                          name="adresse"
                          value={formData.adresse}
                          onChange={handleInputChange}
                          placeholder="Votre adresse"
                          className="w-full pl-10 pr-4 py-3 border-2 border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Quartier <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="quartier"
                        value={formData.quartier}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent ${
                          erreurs.quartier ? "border-red-500" : "border-neutral-200"
                        }`}
                      >
                        <option value="">Sélectionnez votre quartier</option>
                        {QUARTIERS.map((q) => (
                          <option key={q} value={q}>
                            {q}
                          </option>
                        ))}
                      </select>
                      {erreurs.quartier && (
                        <p className="text-red-600 text-sm mt-1">{erreurs.quartier}</p>
                      )}
                    </div>
                  </div>

                  {/* Type de demandeur - Pour acte de naissance uniquement */}
                  {(formData.type_document === "acte_naissance" || formData.type_document === "extrait_naissance") && (
                    <div className="col-span-2 space-y-4 p-5 bg-senegal-green/5 border-2 border-senegal-green/20 rounded-xl">
                      <label className="block text-sm font-medium text-neutral-700 mb-3">
                        Type de demande <span className="text-red-500">*</span>
                      </label>
                      
                      <div className="space-y-3">
                        <label className="flex items-start gap-3 p-4 border-2 border-neutral-200 rounded-lg cursor-pointer hover:border-senegal-green hover:bg-white transition-all">
                          <input
                            type="radio"
                            name="type_demandeur"
                            value="propre"
                            checked={formData.type_demandeur === "propre"}
                            onChange={handleInputChange}
                            className="mt-1 w-4 h-4 text-senegal-green focus:ring-senegal-green"
                          />
                          <div className="flex-1">
                            <span className="font-medium text-neutral-800">Vous demandez votre propre acte de naissance</span>
                            <p className="text-xs text-neutral-500 mt-1">Vous êtes la personne concernée par cet acte</p>
                          </div>
                        </label>

                        <label className="flex items-start gap-3 p-4 border-2 border-neutral-200 rounded-lg cursor-pointer hover:border-senegal-green hover:bg-white transition-all">
                          <input
                            type="radio"
                            name="type_demandeur"
                            value="autre_personne"
                            checked={formData.type_demandeur === "autre_personne"}
                            onChange={handleInputChange}
                            className="mt-1 w-4 h-4 text-senegal-green focus:ring-senegal-green"
                          />
                          <div className="flex-1">
                            <span className="font-medium text-neutral-800">Vous demandez l'acte de naissance d'une autre personne</span>
                            <p className="text-xs text-neutral-500 mt-1">Vous agissez pour le compte d'un tiers</p>
                          </div>
                        </label>
                      </div>

                      {/* Champs conditionnels - Numéro et année de registre */}
                      {formData.type_demandeur && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-senegal-green/20">
                          <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-2">
                              Numéro de registre <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              name="numero_registre"
                              value={formData.numero_registre}
                              onChange={handleInputChange}
                              placeholder="Ex: 123"
                              className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent ${
                                erreurs.numero_registre ? "border-red-500" : "border-neutral-200"
                              }`}
                            />
                            {erreurs.numero_registre && (
                              <p className="text-red-600 text-sm mt-1">{erreurs.numero_registre}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-2">
                              Année du registre <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              name="annee_registre"
                              value={formData.annee_registre}
                              onChange={handleInputChange}
                              placeholder="Ex: 1990"
                              maxLength="4"
                              className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent ${
                                erreurs.annee_registre ? "border-red-500" : "border-neutral-200"
                              }`}
                            />
                            {erreurs.annee_registre && (
                              <p className="text-red-600 text-sm mt-1">{erreurs.annee_registre}</p>
                            )}
                          </div>
                        </div>
                      )}

                      {erreurs.type_demandeur && (
                        <p className="text-red-600 text-sm mt-2">{erreurs.type_demandeur}</p>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => {
                      setEtape(1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="btn-secondary flex-1"
                  >
                    <ArrowLeft size={18} />
                    Retour
                  </button>
                  <button onClick={validerEtape2} className="btn-primary flex-1">
                    Continuer
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* Étape 3 : Upload de documents */}
            {etape === 3 && (
              <div>
                <h2 className="text-2xl font-serif font-bold text-neutral-800 mb-2">
                  Pièces justificatives
                </h2>
                <p className="text-neutral-500 mb-8">
                  Téléchargez les documents nécessaires pour votre demande
                </p>

                {documentSelectionne && (
                  <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <h4 className="font-semibold text-neutral-800 mb-2 flex items-center gap-2">
                      <Info size={16} className="text-yellow-600" />
                      Documents requis
                    </h4>
                    <ul className="text-sm text-neutral-700 space-y-1">
                      {documentSelectionne.documents_requis.map((doc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-yellow-600 mt-0.5">•</span>
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Zone de drop */}
                <div className="mb-6">
                  <label className="block border-2 border-dashed border-neutral-300 rounded-xl p-8 text-center hover:border-senegal-green hover:bg-senegal-green/5 transition-all cursor-pointer">
                    <input
                      type="file"
                      multiple
                      accept="image/*,.pdf,.doc,.docx"
                      onChange={handleFileUpload}
                      className="sr-only"
                    />
                    <Upload size={48} className="mx-auto text-neutral-400 mb-4" />
                    <p className="text-neutral-700 font-medium mb-1">
                      Cliquez pour télécharger ou glissez-déposez
                    </p>
                    <p className="text-sm text-neutral-500">
                      PDF, DOC, DOCX, JPG, PNG (max 5MB par fichier)
                    </p>
                  </label>
                </div>

                {/* Liste des fichiers */}
                {fichiers.length > 0 && (
                  <div className="space-y-3 mb-6">
                    <h4 className="font-medium text-neutral-700">
                      Fichiers téléchargés ({fichiers.length})
                    </h4>
                    {fichiers.map((fichier) => (
                      <div
                        key={fichier.id}
                        className="flex items-center gap-4 p-4 bg-neutral-50 border border-neutral-200 rounded-lg"
                      >
                        <div className="w-10 h-10 rounded-lg bg-senegal-green/10 flex items-center justify-center flex-shrink-0">
                          <FileText size={20} className="text-senegal-green" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-neutral-800 truncate">{fichier.nom}</p>
                          <p className="text-xs text-neutral-500">{formatTaille(fichier.taille)}</p>
                        </div>
                        <button
                          onClick={() => supprimerFichier(fichier.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                          aria-label="Supprimer le fichier"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {erreurs.fichiers && (
                  <p className="text-red-600 text-sm mb-6 flex items-center gap-2">
                    <AlertCircle size={16} />
                    {erreurs.fichiers}
                  </p>
                )}

                {erreurs.soumission && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600 text-sm flex items-center gap-2">
                      <AlertCircle size={16} />
                      {erreurs.soumission}
                    </p>
                  </div>
                )}

                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setEtape(2);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="btn-secondary flex-1"
                  >
                    <ArrowLeft size={18} />
                    Retour
                  </button>
                  <button onClick={validerEtape3} className="btn-primary flex-1">
                    Soumettre la demande
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* Étape 4 : Confirmation */}
            {etape === 4 && soumis && (
              <div className="text-center py-8">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={48} className="text-green-600" />
                </div>
                
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-neutral-800 mb-3">
                  Demande envoyée avec succès !
                </h2>
                
                <p className="text-neutral-600 mb-8 max-w-md mx-auto">
                  Votre demande de {documentSelectionne?.nom.toLowerCase()} a bien été enregistrée
                </p>

                <div className="bg-senegal-green/10 border-2 border-senegal-green rounded-xl p-6 mb-8 max-w-md mx-auto">
                  <p className="text-sm text-neutral-600 mb-2">Votre numéro de suivi</p>
                  <p className="text-3xl font-bold text-senegal-green font-mono tracking-wider">
                    {numeroSuivi}
                  </p>
                  <p className="text-xs text-neutral-500 mt-2">
                    Conservez ce numéro pour suivre votre demande
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8 max-w-md mx-auto text-left">
                  <h3 className="font-semibold text-neutral-800 mb-3 flex items-center gap-2">
                    <Info size={18} className="text-blue-600" />
                    Prochaines étapes
                  </h3>
                  <ol className="space-y-2 text-sm text-neutral-700">
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-blue-600 mt-0.5">1.</span>
                      <span>Vous recevrez un SMS/Email de confirmation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-blue-600 mt-0.5">2.</span>
                      <span>Votre demande sera traitée sous {documentSelectionne?.delai}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-blue-600 mt-0.5">3.</span>
                      <span>Nous vous notifierons quand votre document sera prêt</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-blue-600 mt-0.5">4.</span>
                      <span>Venez retirer votre document à la mairie avec votre numéro de suivi et le paiement ({documentSelectionne?.cout})</span>
                    </li>
                  </ol>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/services" className="btn-secondary">
                    Retour aux services
                  </Link>
                  <button
                    onClick={() => {
                      setEtape(1);
                      setFormData({
                        type_document: "",
                        nom_complet: "",
                        telephone: "",
                        email: "",
                        numero_cni: "",
                        date_naissance: "",
                        lieu_naissance: "",
                        adresse: "",
                        quartier: "",
                        type_demandeur: "",
                        numero_registre: "",
                        annee_registre: "",
                        mode_paiement: "",
                        mode_retrait: "mairie"
                      });
                      setFichiers([]);
                      setSoumis(false);
                      setNumeroSuivi("");
                      setErreurs({});
                    }}
                    className="btn-primary"
                  >
                    Faire une nouvelle demande
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Aide */}
          {!soumis && (
            <div className="mt-8 p-6 bg-white border border-neutral-200 rounded-xl">
              <h3 className="font-semibold text-neutral-800 mb-3 flex items-center gap-2">
                <Info size={18} className="text-senegal-green" />
                Besoin d'aide ?
              </h3>
              <p className="text-sm text-neutral-600 mb-3">
                Si vous rencontrez des difficultés pour remplir ce formulaire, n'hésitez pas à nous contacter :
              </p>
              <div className="flex flex-col sm:flex-row gap-4 text-sm">
                <a
                  href="tel:+221339941015"
                  className="flex items-center gap-2 text-senegal-green hover:underline"
                >
                  <Phone size={16} />
                  +221 33 994 10 15
                </a>
                <a
                  href="mailto:contact@mairie-tanaff.sn"
                  className="flex items-center gap-2 text-senegal-green hover:underline"
                >
                  <Mail size={16} />
                  contact@mairie-tanaff.sn
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
