import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { $ as CircleAlert, A as Mail, L as Info, Q as CircleCheckBig, S as Phone, W as FileText, a as User, dt as ArrowRight, ft as ArrowLeft, k as MapPin, n as X, o as Upload, ot as Calendar, pt as require_react } from "./icons-gf4kY_jd.js";
import { d as useSearchParams, r as Link, t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { E as creerDemande } from "./index-VzPJvmtb.js";
//#region src/pages/DemandeDocument.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TYPE_DOCUMENTS = [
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
var QUARTIERS = [
	"Néma",
	"Moricounda",
	"Escale",
	"Mansacounda",
	"Bading"
];
function DemandeDocument() {
	const [searchParams] = useSearchParams();
	const serviceFromUrl = searchParams.get("service");
	const [etape, setEtape] = (0, import_react.useState)(1);
	const [formData, setFormData] = (0, import_react.useState)({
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
	(0, import_react.useEffect)(() => {
		if (serviceFromUrl) {
			const docTrouve = TYPE_DOCUMENTS.find((doc) => doc.nom.toLowerCase() === serviceFromUrl.toLowerCase());
			if (docTrouve) setFormData((prev) => ({
				...prev,
				type_document: docTrouve.id
			}));
		}
	}, [serviceFromUrl]);
	const [fichiers, setFichiers] = (0, import_react.useState)([]);
	const [erreurs, setErreurs] = (0, import_react.useState)({});
	const [soumis, setSoumis] = (0, import_react.useState)(false);
	const [numeroSuivi, setNumeroSuivi] = (0, import_react.useState)("");
	const documentSelectionne = TYPE_DOCUMENTS.find((d) => d.id === formData.type_document);
	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value
		}));
		if (erreurs[name]) setErreurs((prev) => ({
			...prev,
			[name]: ""
		}));
	};
	const handleFileUpload = (e) => {
		const nouveauxFichiers = Array.from(e.target.files).map((file) => ({
			id: Math.random().toString(36).substr(2, 9),
			nom: file.name,
			taille: file.size,
			type: file.type,
			file
		}));
		setFichiers((prev) => [...prev, ...nouveauxFichiers]);
	};
	const supprimerFichier = (id) => {
		setFichiers((prev) => prev.filter((f) => f.id !== id));
	};
	const validerEtape1 = () => {
		if (!formData.type_document) {
			setErreurs({ type_document: "Veuillez sélectionner un type de document" });
			return false;
		}
		setErreurs({});
		setEtape(2);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const validerEtape2 = () => {
		const nouvellesErreurs = {};
		if (!formData.nom_complet.trim()) nouvellesErreurs.nom_complet = "Le nom complet est requis";
		if (!formData.telephone.trim()) nouvellesErreurs.telephone = "Le numéro de téléphone est requis";
		if (formData.telephone && !/^(77|78|76|70|75)\d{7}$/.test(formData.telephone.replace(/\s/g, ""))) nouvellesErreurs.telephone = "Numéro invalide (format: 77 123 45 67)";
		if (!formData.email.trim()) nouvellesErreurs.email = "L'email est requis";
		if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nouvellesErreurs.email = "Email invalide";
		if (!formData.quartier) nouvellesErreurs.quartier = "Le quartier est requis";
		if (formData.type_document === "acte_naissance" || formData.type_document === "extrait_naissance") {
			if (!formData.type_demandeur) nouvellesErreurs.type_demandeur = "Veuillez sélectionner le type de demande";
			if (formData.type_demandeur && !formData.numero_registre.trim()) nouvellesErreurs.numero_registre = "Le numéro de registre est requis";
			if (formData.type_demandeur && !formData.annee_registre.trim()) nouvellesErreurs.annee_registre = "L'année du registre est requise";
			if (formData.annee_registre && !/^\d{4}$/.test(formData.annee_registre)) nouvellesErreurs.annee_registre = "Format invalide (4 chiffres attendus)";
		}
		if (Object.keys(nouvellesErreurs).length > 0) {
			setErreurs(nouvellesErreurs);
			return false;
		}
		setErreurs({});
		setEtape(3);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const validerEtape3 = () => {
		if (fichiers.length === 0) {
			setErreurs({ fichiers: "Veuillez télécharger au moins un document justificatif" });
			return false;
		}
		setErreurs({});
		soumettreFormulaire();
	};
	const soumettreFormulaire = async () => {
		try {
			setErreurs({});
			const formDataToSend = new FormData();
			const telephoneNettoye = formData.telephone.replace(/\s/g, "");
			Object.keys(formData).forEach((key) => {
				if (formData[key]) {
					if (key === "telephone") formDataToSend.append(key, telephoneNettoye);
					else formDataToSend.append(key, formData[key]);
				}
			});
			formDataToSend.append("mode_paiement", "especes");
			fichiers.forEach((fichier) => {
				formDataToSend.append("fichiers", fichier.file);
			});
			console.log("📤 Envoi de la demande à l'API...");
			const data = await creerDemande(formDataToSend);
			if (data.success) {
				console.log("✅ Demande créée avec succès:", data.data);
				setNumeroSuivi(data.data.numero_suivi);
				setSoumis(true);
				setEtape(4);
			} else {
				if (data.errors && Array.isArray(data.errors)) {
					const messages = data.errors.map((e) => e.msg).join(", ");
					throw new Error(messages);
				}
				throw new Error(data.error || "Erreur lors de la soumission");
			}
		} catch (error) {
			console.error("❌ Erreur soumission:", error);
			let messageErreur = "Erreur lors de la soumission";
			if (error.message) messageErreur = error.message;
			else if (error.response?.data?.errors) messageErreur = error.response.data.errors.map((e) => e.msg).join(", ");
			setErreurs({ soumission: messageErreur });
		}
	};
	const formatTaille = (bytes) => {
		if (bytes < 1024) return bytes + " B";
		if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
		return (bytes / 1048576).toFixed(1) + " MB";
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-neutral-50 min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "relative h-48 md:h-56 flex items-center overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 z-0 bg-gradient-to-r from-senegal-green to-senegal-green/80" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-mairie relative z-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/services",
						className: "inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 16 }), "Retour aux services"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl md:text-4xl font-serif font-bold text-white",
						children: "Demande de document en ligne"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-white/90 mt-2 text-lg",
						children: "Remplissez le formulaire pour faire votre demande"
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "section-padding",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-mairie max-w-4xl",
				children: [
					!soumis && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-12",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between",
							children: [
								{
									num: 1,
									label: "Type de document"
								},
								{
									num: 2,
									label: "Vos informations"
								},
								{
									num: 3,
									label: "Documents"
								}
							].map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-center flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${etape > step.num ? "bg-senegal-green text-white" : etape === step.num ? "bg-senegal-green text-white ring-4 ring-senegal-green/20" : "bg-neutral-200 text-neutral-500"}`,
										children: etape > step.num ? "✓" : step.num
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs mt-2 text-center hidden sm:block ${etape >= step.num ? "text-neutral-800 font-medium" : "text-neutral-400"}`,
										children: step.label
									})]
								}), index < 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1 flex-1 mx-2 transition-all ${etape > step.num ? "bg-senegal-green" : "bg-neutral-200"}` })]
							}, step.num))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-2xl shadow-lg border border-neutral-200 p-6 md:p-10",
						children: [
							etape === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-2xl font-serif font-bold text-neutral-800 mb-2",
									children: "Quel document souhaitez-vous obtenir ?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-neutral-500 mb-8",
									children: "Sélectionnez le type de document dont vous avez besoin"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-4",
									children: TYPE_DOCUMENTS.map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: `block p-5 border-2 rounded-xl cursor-pointer transition-all hover:border-senegal-green/50 ${formData.type_document === doc.id ? "border-senegal-green bg-senegal-green/5" : "border-neutral-200"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "radio",
											name: "type_document",
											value: doc.id,
											checked: formData.type_document === doc.id,
											onChange: handleInputChange,
											className: "sr-only"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${formData.type_document === doc.id ? "bg-senegal-green text-white" : "bg-neutral-100 text-neutral-400"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 24 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start justify-between gap-4 mb-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
															className: "font-serif font-bold text-neutral-800 text-lg",
															children: doc.nom
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `text-sm font-bold px-3 py-1 rounded-full ${doc.gratuit ? "bg-green-100 text-green-700" : "bg-senegal-yellow/20 text-neutral-800"}`,
															children: doc.cout
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm text-neutral-600 mb-2",
														children: doc.description
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex items-center gap-4 text-xs text-neutral-500",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "flex items-center gap-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 12 }), doc.delai]
														})
													})
												]
											})]
										})]
									}, doc.id))
								}),
								erreurs.type_document && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-red-600 text-sm mt-4 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 16 }), erreurs.type_document]
								}),
								documentSelectionne && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "font-semibold text-neutral-800 mb-2 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
											size: 16,
											className: "text-blue-600"
										}), "Documents à préparer"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "text-sm text-neutral-700 space-y-1",
										children: documentSelectionne.documents_requis.map((doc, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-blue-600 mt-0.5",
												children: "•"
											}), doc]
										}, i))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: validerEtape1,
									className: "btn-primary w-full mt-8",
									children: ["Continuer", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
								})
							] }),
							etape === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-2xl font-serif font-bold text-neutral-800 mb-2",
									children: "Vos informations personnelles"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-neutral-500 mb-8",
									children: "Renseignez vos coordonnées pour le traitement de votre demande"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block text-sm font-medium text-neutral-700 mb-2",
												children: ["Nom complet ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-red-500",
													children: "*"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
													size: 18,
													className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													name: "nom_complet",
													value: formData.nom_complet,
													onChange: handleInputChange,
													placeholder: "Ex: Mamadou Lamine DIALLO",
													className: `w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent ${erreurs.nom_complet ? "border-red-500" : "border-neutral-200"}`
												})]
											}),
											erreurs.nom_complet && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-red-600 text-sm mt-1",
												children: erreurs.nom_complet
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 md:grid-cols-2 gap-6",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block text-sm font-medium text-neutral-700 mb-2",
													children: ["Téléphone ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-red-500",
														children: "*"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
														size: 18,
														className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "tel",
														name: "telephone",
														value: formData.telephone,
														onChange: handleInputChange,
														placeholder: "77 123 45 67",
														className: `w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent ${erreurs.telephone ? "border-red-500" : "border-neutral-200"}`
													})]
												}),
												erreurs.telephone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-red-600 text-sm mt-1",
													children: erreurs.telephone
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block text-sm font-medium text-neutral-700 mb-2",
													children: ["Email ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-red-500",
														children: "*"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
														size: 18,
														className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "email",
														name: "email",
														value: formData.email,
														onChange: handleInputChange,
														placeholder: "votre@email.com",
														className: `w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent ${erreurs.email ? "border-red-500" : "border-neutral-200"}`
													})]
												}),
												erreurs.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-red-600 text-sm mt-1",
													children: erreurs.email
												})
											] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 md:grid-cols-2 gap-6",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-sm font-medium text-neutral-700 mb-2",
												children: "Adresse"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
													size: 18,
													className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													name: "adresse",
													value: formData.adresse,
													onChange: handleInputChange,
													placeholder: "Votre adresse",
													className: "w-full pl-10 pr-4 py-3 border-2 border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent"
												})]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block text-sm font-medium text-neutral-700 mb-2",
													children: ["Quartier ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-red-500",
														children: "*"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													name: "quartier",
													value: formData.quartier,
													onChange: handleInputChange,
													className: `w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent ${erreurs.quartier ? "border-red-500" : "border-neutral-200"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "",
														children: "Sélectionnez votre quartier"
													}), QUARTIERS.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: q,
														children: q
													}, q))]
												}),
												erreurs.quartier && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-red-600 text-sm mt-1",
													children: erreurs.quartier
												})
											] })]
										}),
										(formData.type_document === "acte_naissance" || formData.type_document === "extrait_naissance") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "col-span-2 space-y-4 p-5 bg-senegal-green/5 border-2 border-senegal-green/20 rounded-xl",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block text-sm font-medium text-neutral-700 mb-3",
													children: ["Type de demande ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-red-500",
														children: "*"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "flex items-start gap-3 p-4 border-2 border-neutral-200 rounded-lg cursor-pointer hover:border-senegal-green hover:bg-white transition-all",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "radio",
															name: "type_demandeur",
															value: "propre",
															checked: formData.type_demandeur === "propre",
															onChange: handleInputChange,
															className: "mt-1 w-4 h-4 text-senegal-green focus:ring-senegal-green"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-medium text-neutral-800",
																children: "Vous demandez votre propre acte de naissance"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs text-neutral-500 mt-1",
																children: "Vous êtes la personne concernée par cet acte"
															})]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "flex items-start gap-3 p-4 border-2 border-neutral-200 rounded-lg cursor-pointer hover:border-senegal-green hover:bg-white transition-all",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "radio",
															name: "type_demandeur",
															value: "autre_personne",
															checked: formData.type_demandeur === "autre_personne",
															onChange: handleInputChange,
															className: "mt-1 w-4 h-4 text-senegal-green focus:ring-senegal-green"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-medium text-neutral-800",
																children: "Vous demandez l'acte de naissance d'une autre personne"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs text-neutral-500 mt-1",
																children: "Vous agissez pour le compte d'un tiers"
															})]
														})]
													})]
												}),
												formData.type_demandeur && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-senegal-green/20",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "block text-sm font-medium text-neutral-700 mb-2",
															children: ["Numéro de registre ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-red-500",
																children: "*"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															name: "numero_registre",
															value: formData.numero_registre,
															onChange: handleInputChange,
															placeholder: "Ex: 123",
															className: `w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent ${erreurs.numero_registre ? "border-red-500" : "border-neutral-200"}`
														}),
														erreurs.numero_registre && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-red-600 text-sm mt-1",
															children: erreurs.numero_registre
														})
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "block text-sm font-medium text-neutral-700 mb-2",
															children: ["Année du registre ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-red-500",
																children: "*"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															name: "annee_registre",
															value: formData.annee_registre,
															onChange: handleInputChange,
															placeholder: "Ex: 1990",
															maxLength: "4",
															className: `w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent ${erreurs.annee_registre ? "border-red-500" : "border-neutral-200"}`
														}),
														erreurs.annee_registre && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-red-600 text-sm mt-1",
															children: erreurs.annee_registre
														})
													] })]
												}),
												erreurs.type_demandeur && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-red-600 text-sm mt-2",
													children: erreurs.type_demandeur
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-4 mt-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => {
											setEtape(1);
											window.scrollTo({
												top: 0,
												behavior: "smooth"
											});
										},
										className: "btn-secondary flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 18 }), "Retour"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: validerEtape2,
										className: "btn-primary flex-1",
										children: ["Continuer", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
									})]
								})
							] }),
							etape === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-2xl font-serif font-bold text-neutral-800 mb-2",
									children: "Pièces justificatives"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-neutral-500 mb-8",
									children: "Téléchargez les documents nécessaires pour votre demande"
								}),
								documentSelectionne && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "font-semibold text-neutral-800 mb-2 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
											size: 16,
											className: "text-yellow-600"
										}), "Documents requis"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "text-sm text-neutral-700 space-y-1",
										children: documentSelectionne.documents_requis.map((doc, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-yellow-600 mt-0.5",
												children: "•"
											}), doc]
										}, i))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block border-2 border-dashed border-neutral-300 rounded-xl p-8 text-center hover:border-senegal-green hover:bg-senegal-green/5 transition-all cursor-pointer",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "file",
												multiple: true,
												accept: "image/*,.pdf,.doc,.docx",
												onChange: handleFileUpload,
												className: "sr-only"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
												size: 48,
												className: "mx-auto text-neutral-400 mb-4"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-neutral-700 font-medium mb-1",
												children: "Cliquez pour télécharger ou glissez-déposez"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-neutral-500",
												children: "PDF, DOC, DOCX, JPG, PNG (max 5MB par fichier)"
											})
										]
									})
								}),
								fichiers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3 mb-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "font-medium text-neutral-700",
										children: [
											"Fichiers téléchargés (",
											fichiers.length,
											")"
										]
									}), fichiers.map((fichier) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-4 p-4 bg-neutral-50 border border-neutral-200 rounded-lg",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-10 h-10 rounded-lg bg-senegal-green/10 flex items-center justify-center flex-shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
													size: 20,
													className: "text-senegal-green"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-medium text-neutral-800 truncate",
													children: fichier.nom
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-neutral-500",
													children: formatTaille(fichier.taille)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => supprimerFichier(fichier.id),
												className: "text-red-500 hover:text-red-700 transition-colors",
												"aria-label": "Supprimer le fichier",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 })
											})
										]
									}, fichier.id))]
								}),
								erreurs.fichiers && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-red-600 text-sm mb-6 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 16 }), erreurs.fichiers]
								}),
								erreurs.soumission && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-6 p-4 bg-red-50 border border-red-200 rounded-lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-red-600 text-sm flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 16 }), erreurs.soumission]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => {
											setEtape(2);
											window.scrollTo({
												top: 0,
												behavior: "smooth"
											});
										},
										className: "btn-secondary flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 18 }), "Retour"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: validerEtape3,
										className: "btn-primary flex-1",
										children: ["Soumettre la demande", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
									})]
								})
							] }),
							etape === 4 && soumis && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center py-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
											size: 48,
											className: "text-green-600"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-2xl md:text-3xl font-serif font-bold text-neutral-800 mb-3",
										children: "Demande envoyée avec succès !"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-neutral-600 mb-8 max-w-md mx-auto",
										children: [
											"Votre demande de ",
											documentSelectionne?.nom.toLowerCase(),
											" a bien été enregistrée"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-senegal-green/10 border-2 border-senegal-green rounded-xl p-6 mb-8 max-w-md mx-auto",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-neutral-600 mb-2",
												children: "Votre numéro de suivi"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-3xl font-bold text-senegal-green font-mono tracking-wider",
												children: numeroSuivi
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-neutral-500 mt-2",
												children: "Conservez ce numéro pour suivre votre demande"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8 max-w-md mx-auto text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "font-semibold text-neutral-800 mb-3 flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
												size: 18,
												className: "text-blue-600"
											}), "Prochaines étapes"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
											className: "space-y-2 text-sm text-neutral-700",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex items-start gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-blue-600 mt-0.5",
														children: "1."
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vous recevrez un SMS/Email de confirmation" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex items-start gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-blue-600 mt-0.5",
														children: "2."
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Votre demande sera traitée sous ", documentSelectionne?.delai] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex items-start gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-blue-600 mt-0.5",
														children: "3."
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Nous vous notifierons quand votre document sera prêt" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex items-start gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-blue-600 mt-0.5",
														children: "4."
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"Venez retirer votre document à la mairie avec votre numéro de suivi et le paiement (",
														documentSelectionne?.cout,
														")"
													] })]
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row gap-4 justify-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/services",
											className: "btn-secondary",
											children: "Retour aux services"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => {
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
											},
											className: "btn-primary",
											children: "Faire une nouvelle demande"
										})]
									})
								]
							})
						]
					}),
					!soumis && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 p-6 bg-white border border-neutral-200 rounded-xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-semibold text-neutral-800 mb-3 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
									size: 18,
									className: "text-senegal-green"
								}), "Besoin d'aide ?"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-neutral-600 mb-3",
								children: "Si vous rencontrez des difficultés pour remplir ce formulaire, n'hésitez pas à nous contacter :"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row gap-4 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "tel:+221339941015",
									className: "flex items-center gap-2 text-senegal-green hover:underline",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 16 }), "+221 33 994 10 15"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "mailto:contact@mairie-tanaff.sn",
									className: "flex items-center gap-2 text-senegal-green hover:underline",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 16 }), "contact@mairie-tanaff.sn"]
								})]
							})
						]
					})
				]
			})
		})]
	});
}
//#endregion
export { DemandeDocument as default };
