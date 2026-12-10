import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { J as Coins, L as Info, W as FileText, Y as Clock, Z as CircleCheck, _ as Send, at as Car, f as Stamp, lt as BuildingComplex, pt as require_react, rt as ChevronDown, tt as ChevronUp } from "./icons-gf4kY_jd.js";
import { r as Link, t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { O as asset } from "./index-VzPJvmtb.js";
//#region src/components/ServiceCard.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function ServiceCard({ service }) {
	const [isExpanded, setIsExpanded] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "card border-l-4 border-l-senegal-green/60 transition-all duration-300 hover:shadow-lg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: () => setIsExpanded(!isExpanded),
			className: "w-full text-left p-5 flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-10 h-10 rounded-lg bg-senegal-green/10 flex items-center justify-center flex-shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
						size: 20,
						className: "text-senegal-green"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "text-lg font-serif font-semibold text-neutral-800",
					children: service.nom
				})]
			}), isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, {
				size: 20,
				className: "text-neutral-400 flex-shrink-0"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
				size: 20,
				className: "text-neutral-400 flex-shrink-0"
			})]
		}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-5 pb-5 animate-fade-in",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-neutral-200 pt-4 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-neutral-600 leading-relaxed",
						children: service.description
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
						className: "text-sm font-semibold text-neutral-700 mb-2 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
							size: 16,
							className: "text-senegal-green"
						}), "Documents requis"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1.5 ml-6",
						children: service.documents.map((doc, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "text-sm text-neutral-600 flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-senegal-green mt-1.5 flex-shrink-0" }), doc]
						}, i))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-neutral-50 rounded-lg p-3 flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
								size: 18,
								className: "text-senegal-green flex-shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-neutral-400 uppercase tracking-wide",
								children: "Délai"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-neutral-700",
								children: service.delai
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-neutral-50 rounded-lg p-3 flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, {
								size: 18,
								className: "text-senegal-green flex-shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-neutral-400 uppercase tracking-wide",
								children: "Coût"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-neutral-700",
								children: service.cout
							})] })]
						})]
					}),
					service.enLigne !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-4 mt-4 border-t border-neutral-200",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: `/demande-document?service=${encodeURIComponent(service.nom)}`,
							className: "inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-senegal-green text-white font-semibold rounded-xl hover:bg-senegal-green/90 transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 18 }), "Faire une demande en ligne"]
						})
					})
				]
			})
		})]
	});
}
//#endregion
//#region src/data/services.js
var services = [
	{
		categorie: "État Civil",
		icon: "FileText",
		couleur: "senegal-green",
		items: [
			{
				nom: "Acte de naissance",
				description: "Document officiel attestant de la naissance d'une personne, délivré par l'officier d'état civil de la commune de Tanaff.",
				documents: [
					"Pièce d'identité du déclarant",
					"Certificat de naissance ou jugement supplétif",
					"Fiche de renseignement dûment remplie",
					"Timbre fiscal de 1 000 FCFA"
				],
				delai: "3 à 5 jours ouvrables",
				cout: "1 000 FCFA"
			},
			{
				nom: "Acte de mariage",
				description: "Document officiel constatant l'union civile entre deux personnes, inscrit au registre d'état civil de Tanaff.",
				documents: [
					"Pièces d'identité des deux conjoints",
					"Certificat de célibat ou de résidence",
					"Copie de l'acte de naissance des conjoints",
					"Déclaration conjointe de mariage",
					"Timbre fiscal de 2 000 FCFA"
				],
				delai: "5 à 7 jours ouvrables",
				cout: "2 000 FCFA"
			},
			{
				nom: "Acte de décès",
				description: "Document officiel attestant du décès d'une personne, établi à partir de la déclaration faite à la mairie de Tanaff.",
				documents: [
					"Pièce d'identité du déclarant",
					"Certificat de décès délivré par un médecin",
					"Pièce d'identité du défunt (si disponible)",
					"Fiche de renseignement sur le défunt"
				],
				delai: "24 à 48 heures",
				cout: "Gratuit"
			},
			{
				nom: "Certificat de résidence",
				description: "Attestation officielle prouvant que la personne réside effectivement dans la commune de Tanaff.",
				documents: [
					"Pièce d'identité du demandeur",
					"Attestation de résidence signée par le chef de quartier",
					"Deux témoins résidant dans la commune",
					"Timbre fiscal de 500 FCFA"
				],
				delai: "2 à 3 jours ouvrables",
				cout: "500 FCFA"
			},
			{
				nom: "Jugement supplétif",
				description: "Acte tenant lieu d'acte de naissance, délivré par le tribunal compétent lorsque l'acte original n'existe pas ou est introuvable.",
				documents: [
					"Requête adressée au procureur de la République",
					"Certificat de non-inscription de l'acte de naissance",
					"Attestation de naissance établie par des témoins",
					"Pièce d'identité du demandeur",
					"Timbre fiscal de 2 000 FCFA"
				],
				delai: "30 à 60 jours (dépend du tribunal de Sédhiou)",
				cout: "2 000 FCFA + frais de greffe",
				enLigne: false
			}
		]
	},
	{
		categorie: "Urbanisme & Permis",
		icon: "Building2",
		couleur: "senegal-red",
		items: [
			{
				nom: "Permis de construire",
				description: "Autorisation administrative obligatoire pour toute construction nouvelle, surélévation ou reconstruction sur le territoire communal de Tanaff.",
				documents: [
					"Demande sur formulaire dûment rempli adressée au Maire",
					"Plan de situation du terrain",
					"Plan de masse et façades (établi par un technicien agréé)",
					"Titre de propriété ou acte de concession",
					"Quittance de paiement des frais de dossier"
				],
				delai: "30 à 60 jours",
				cout: "15 000 FCFA (frais de dossier) + taxes"
			},
			{
				nom: "Autorisation de lotissement",
				description: "Autorisation accordée pour diviser une propriété en plusieurs lots destinés à l'habitation ou à des activités économiques sur le territoire de Tanaff.",
				documents: [
					"Demande adressée au Maire",
					"Titre de propriété du terrain à lotir",
					"Plan de lotissement approuvé par un géomètre",
					"Étude d'impact environnemental (si requis)",
					"Quittance de paiement des frais de dossier"
				],
				delai: "45 à 90 jours",
				cout: "50 000 FCFA (frais de dossier)"
			},
			{
				nom: "Certificat de conformité",
				description: "Document attestant que les travaux réalisés sont conformes au permis de construire accordé et aux règles d'urbanisme en vigueur à Tanaff.",
				documents: [
					"Copie du permis de construire initial",
					"Procès-verbal de réception des travaux",
					"Plan de recollement (si modifications)",
					"Demande de certificat de conformité",
					"Quittance de paiement"
				],
				delai: "15 à 30 jours",
				cout: "10 000 FCFA"
			}
		]
	},
	{
		categorie: "Permis & Autorisations",
		icon: "Car",
		couleur: "senegal-yellow",
		items: [{
			nom: "Permis de circuler",
			description: "Autorisation de circulation délivrée par la mairie de Tanaff pour les véhicules à usage commercial ou les engins motorisés (jakartamans) opérant sur le territoire communal.",
			documents: [
				"Pièce d'identité du demandeur",
				"Carte grise du véhicule",
				"Attestation d'assurance en cours de validité",
				"Visite technique à jour",
				"Fiche de renseignement sur le véhicule",
				"Timbre fiscal"
			],
			delai: "2 à 5 jours ouvrables",
			cout: "Variable selon le type de véhicule"
		}, {
			nom: "Autorisation d'exercice commercial",
			description: "Autorisation délivrée par la mairie pour exercer une activité commerciale (boutique, souk, atelier) sur le territoire de la commune de Tanaff.",
			documents: [
				"Pièce d'identité du demandeur",
				"Registre de commerce (ou en cours d'obtention)",
				"Bail commercial ou titre de propriété du local",
				"Fiche de renseignement sur l'activité",
				"Timbre fiscal de 2 000 FCFA"
			],
			delai: "3 à 7 jours ouvrables",
			cout: "2 000 FCFA + taxes communales"
		}]
	},
	{
		categorie: "Autres Services",
		icon: "Stamp",
		couleur: "neutral-600",
		items: [
			{
				nom: "Légalisation de documents",
				description: "Authentification officielle de la signature apposée sur un document par comparaison avec la pièce d'identité du signataire.",
				documents: [
					"Pièce d'identité du demandeur (original)",
					"Document à légaliser (original)",
					"Le signataire doit être présent"
				],
				delai: "Immédiat",
				cout: "200 FCFA par signature"
			},
			{
				nom: "Certificat d'indigence",
				description: "Attestation reconnaissant l'état d'indigence d'une personne, lui permettant de bénéficier d'une assistance sociale ou d'une exonération de frais.",
				documents: [
					"Pièce d'identité du demandeur",
					"Attestation de résidence à Tanaff",
					"Enquête sociale menée par les services compétents",
					"Attestation du chef de quartier"
				],
				delai: "7 à 14 jours",
				cout: "Gratuit"
			},
			{
				nom: "Attestation de vie",
				description: "Document officiel certifiant qu'une personne est vivante à une date donnée, souvent demandé pour les pensions de retraite ou les assurances.",
				documents: [
					"Pièce d'identité du demandeur (présence obligatoire)",
					"Justificatif de l'organisme demandeur",
					"Photo d'identité récente"
				],
				delai: "Immédiat",
				cout: "Gratuit"
			},
			{
				nom: "Recensement",
				description: "Inscription au registre de recensement de la commune de Tanaff, obligatoire pour les citoyens âgés de 15 ans et plus, nécessaire pour l'obtention de la carte d'électeur.",
				documents: [
					"Pièce d'identité ou extrait de naissance",
					"Certificat de résidence",
					"Photo d'identité récente"
				],
				delai: "Immédiat (lors des périodes de recensement)",
				cout: "Gratuit"
			}
		]
	}
];
//#endregion
//#region src/pages/Services.jsx
var iconMap = {
	FileText,
	Building2: BuildingComplex,
	Stamp,
	Car
};
function Services() {
	const [activeCategorie, setActiveCategorie] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-neutral-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative h-64 md:h-72 flex items-center overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-0 z-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: asset("/images/image principale.jpg"),
							alt: "Services administratifs de la mairie de Tanaff",
							className: "w-full h-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-900/50" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container-mairie relative z-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl md:text-5xl font-serif font-bold text-white",
							children: "Services Administratifs"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-white/80 mt-2 text-lg",
							children: "Les services de la Mairie de Tanaff à votre disposition"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-0 left-0 right-0 z-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "tricolor-bar",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-green" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-yellow" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-red" })
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-senegal-green/5 border-b border-senegal-green/10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "container-mairie py-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
							size: 20,
							className: "text-senegal-green flex-shrink-0 mt-0.5"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-neutral-600",
							children: "Cliquez sur un service pour afficher les documents requis, le délai de traitement et le coût. Les tarifs indiqués sont susceptibles d'être modifiés. Pour toute information complémentaire, veuillez contacter la mairie."
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section-padding",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-mairie",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col sm:flex-row gap-3 mb-8",
							children: services.map((service, i) => {
								const Icon = iconMap[service.icon] || FileText;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setActiveCategorie(i),
									className: `flex items-center gap-3 px-6 py-4 rounded-xl font-medium text-sm transition-all duration-300 flex-1 ${activeCategorie === i ? "bg-senegal-green text-white shadow-lg" : "bg-white text-neutral-600 border border-neutral-200 hover:border-senegal-green/40"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 20 }),
										service.categorie,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `ml-auto text-xs px-2 py-0.5 rounded-full ${activeCategorie === i ? "bg-white/20" : "bg-neutral-100"}`,
											children: service.items.length
										})
									]
								}, i);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "animate-fade-in",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-2xl font-serif font-bold text-neutral-800",
									children: services[activeCategorie].categorie
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-neutral-500 text-sm mt-1",
									children: [services[activeCategorie].items.length, " service(s) disponible(s) dans cette catégorie"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
								children: services[activeCategorie].items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceCard, { service: item }, i))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-16 pt-12 border-t border-neutral-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-serif font-bold text-neutral-800 mb-6 text-center",
								children: "Tous les services en un coup d'œil"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-3 gap-6",
								children: services.map((cat, i) => {
									const Icon = iconMap[cat.icon] || FileText;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => {
											setActiveCategorie(i);
											window.scrollTo({
												top: 0,
												behavior: "smooth"
											});
										},
										className: "card p-6 text-left hover:-translate-y-1 transition-all duration-300",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-12 h-12 rounded-lg bg-senegal-green/10 flex items-center justify-center mb-4",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
													size: 24,
													className: "text-senegal-green"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-serif font-bold text-neutral-800 mb-2",
												children: cat.categorie
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "text-sm text-neutral-500 space-y-1",
												children: cat.items.map((item, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 h-1 rounded-full bg-senegal-green" }), item.nom]
												}, j))
											})
										]
									}, i);
								})
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { Services as default };
