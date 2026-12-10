import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { $ as CircleAlert, H as FolderOpen, I as Landmark, V as Funnel, W as FileText, d as Star, it as ChartColumn, ot as Calendar, pt as require_react, q as Download, ut as BookOpen, w as Newspaper } from "./icons-gf4kY_jd.js";
import { t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { O as asset, b as getPublicDocuments, c as fetchPublicDocuments } from "./index-VzPJvmtb.js";
//#region src/data/documents.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var comptesRendus = [
	{
		id: 1,
		titre: "Compte-rendu du Conseil Municipal — Séance ordinaire",
		date: "15 mars 2024",
		dateISO: "2024-03-15",
		objet: "Adoption du budget primitif 2024, état d'avancement du PDC, questions diverses.",
		pages: 12,
		taille: "1.2 Mo",
		fichier: null
	},
	{
		id: 2,
		titre: "Compte-rendu du Conseil Municipal — Séance extraordinaire",
		date: "28 juin 2024",
		dateISO: "2024-06-28",
		objet: "Approbation du projet d'extension du réseau d'eau potable au quartier Bading.",
		pages: 8,
		taille: "0.9 Mo",
		fichier: null
	},
	{
		id: 3,
		titre: "Compte-rendu du Conseil Municipal — Séance ordinaire",
		date: "18 octobre 2024",
		dateISO: "2024-10-18",
		objet: "Bilan du premier semestre, affectation budgétaire, élection des délégués de quartier.",
		pages: 14,
		taille: "1.5 Mo",
		fichier: null
	},
	{
		id: 4,
		titre: "Compte-rendu du Conseil Municipal — Séance ordinaire",
		date: "20 décembre 2024",
		dateISO: "2024-12-20",
		objet: "Clôture budgétaire 2024, orientations pour 2025, vœux de fin d'année.",
		pages: 10,
		taille: "1.1 Mo",
		fichier: null
	},
	{
		id: 5,
		titre: "Compte-rendu du Conseil Municipal — Séance ordinaire",
		date: "14 février 2025",
		dateISO: "2025-02-14",
		objet: "Vote du budget 2025, programme d'investissement, état des marchés publics en cours.",
		pages: 16,
		taille: "1.8 Mo",
		fichier: null
	},
	{
		id: 6,
		titre: "Compte-rendu du Conseil Municipal — Séance ordinaire",
		date: "22 mai 2025",
		dateISO: "2025-05-22",
		objet: "Bilan PDC 2022-2025, projets de développement rural, partenariats intercommunaux.",
		pages: 11,
		taille: "1.3 Mo",
		fichier: null
	}
];
var bulletins = [
	{
		id: 1,
		titre: "Bulletin Municipal de Tanaff — N°1",
		periode: "Janvier - Juin 2023",
		annee: 2023,
		description: "Premier bulletin officiel de la commune. Au sommaire : message du Maire, bilan de la première année de mandat, projets structurants, vie associative.",
		couverture: null,
		pages: 24,
		taille: "3.2 Mo",
		fichier: null
	},
	{
		id: 2,
		titre: "Bulletin Municipal de Tanaff — N°2",
		periode: "Juillet - Décembre 2023",
		annee: 2023,
		description: "Au sommaire : avancement du PDC 2022-2026, inauguration du forage de Bading, résultats scolaires, reportage sur le marché hebdomadaire.",
		couverture: null,
		pages: 28,
		taille: "3.8 Mo",
		fichier: null
	},
	{
		id: 3,
		titre: "Bulletin Municipal de Tanaff — N°3",
		periode: "Janvier - Juin 2024",
		annee: 2024,
		description: "Au sommaire : budget 2024, état civil (naissances, mariages), focus sur les femmes entrepreneures de la commune, agenda culturel.",
		couverture: null,
		pages: 32,
		taille: "4.1 Mo",
		fichier: null
	},
	{
		id: 4,
		titre: "Bulletin Municipal de Tanaff — N°4",
		periode: "Juillet - Décembre 2024",
		annee: 2024,
		description: "Au sommaire : bilan mi-mandat, projets financés par l'UEMOA, portraits d'acteurs locaux, calendrier des fêtes et manifestations 2025.",
		couverture: null,
		pages: 30,
		taille: "3.9 Mo",
		fichier: null
	}
];
var documentsOfficiels = [
	{
		id: 1,
		titre: "Plan de Développement Communal 2022 - 2026",
		categorie: "Planification",
		description: "Document stratégique de référence de la commune de Tanaff. Il définit les axes prioritaires de développement pour la période 2022-2026 : économie locale, services sociaux de base et gouvernance inclusive.",
		date: "Juillet 2022",
		pages: 87,
		taille: "2.4 Mo",
		fichier: "/documents/PDC-Tanaff-2022-2026.pdf",
		important: true
	},
	{
		id: 2,
		titre: "Organisation et fonctionnement",
		categorie: "Gouvernance",
		description: "Texte régissant le fonctionnement interne du conseil municipal de Tanaff : convocation, quorum, vote, commissions permanentes.",
		date: "Septembre 2022",
		pages: 18,
		taille: "0.8 Mo",
		fichier: null
	},
	{
		id: 3,
		titre: "Budget Primitif 2025",
		categorie: "Finance",
		description: "Budget voté par le conseil municipal pour l'exercice 2025. Détail des recettes et dépenses de fonctionnement et d'investissement.",
		date: "Février 2025",
		pages: 22,
		taille: "1.1 Mo",
		fichier: null
	}
];
//#endregion
//#region src/pages/Documents.jsx
var import_jsx_runtime = require_jsx_runtime();
function parseDateISO(dateStr) {
	if (!dateStr) return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const fr = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(dateStr);
	if (fr) return `${fr[3]}-${fr[2]}-${fr[1]}`;
	const d = new Date(dateStr);
	return Number.isNaN(d.getTime()) ? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) : d.toISOString().slice(0, 10);
}
var categorieIcons = {
	Planification: ChartColumn,
	Gouvernance: Landmark,
	Finance: BookOpen
};
function BadgeCategorie({ label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `text-xs font-medium px-2.5 py-0.5 rounded-full border ${{
			Planification: "bg-blue-50 text-blue-700 border-blue-200",
			Gouvernance: "bg-purple-50 text-purple-700 border-purple-200",
			Finance: "bg-amber-50 text-amber-700 border-amber-200"
		}[label] || "bg-neutral-100 text-neutral-600 border-neutral-200"}`,
		children: label
	});
}
function BoutonTelechargement({ fichier, fichierNom, label = "Télécharger le PDF" }) {
	if (fichier) {
		const href = fichier.startsWith("/") ? asset(fichier) : fichier;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href,
			download: fichierNom || true,
			className: "inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-senegal-green text-white text-sm font-medium hover:bg-senegal-green/90 transition-all duration-200 hover:shadow-md group",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
				size: 15,
				className: "group-hover:-translate-y-0.5 transition-transform"
			}), label]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-100 text-neutral-400 text-sm font-medium cursor-not-allowed border border-dashed border-neutral-300",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }), "Bientôt disponible"]
	});
}
function Documents() {
	const [ongletActif, setOngletActif] = (0, import_react.useState)("cr");
	const [anneeFiltre, setAnneeFiltre] = (0, import_react.useState)("Toutes");
	const [adminDocs, setAdminDocs] = (0, import_react.useState)(() => getPublicDocuments());
	(0, import_react.useEffect)(() => {
		let active = true;
		fetchPublicDocuments().then((docs) => {
			if (active) setAdminDocs(docs);
		});
		return () => {
			active = false;
		};
	}, []);
	const adminCR = adminDocs.filter((d) => d.categorie === "Comptes-rendus").map((d) => ({
		id: d.id,
		titre: d.titre,
		objet: d.description || "Document officiel publié par la mairie.",
		date: d.dateAjout || "",
		dateISO: parseDateISO(d.dateAjout),
		pages: "-",
		taille: d.fichierNom || "PDF",
		fichier: d.fichier,
		fichierNom: d.fichierNom
	}));
	const adminBulletins = adminDocs.filter((d) => d.categorie === "Bulletins Municipaux").map((d) => ({
		id: d.id,
		titre: d.titre,
		periode: d.dateAjout || "Publication municipale",
		description: d.description || "Bulletin municipal publié par la mairie de Tanaff.",
		pages: "-",
		taille: d.fichierNom || "PDF",
		fichier: d.fichier,
		fichierNom: d.fichierNom
	}));
	const adminOfficiels = adminDocs.filter((d) => d.categorie !== "Comptes-rendus" && d.categorie !== "Bulletins Municipaux").map((d) => ({
		id: d.id,
		titre: d.titre,
		categorie: d.categorie || "Gouvernance",
		description: d.description || "Document officiel mis à disposition par la mairie.",
		date: d.dateAjout || "",
		pages: "-",
		taille: d.fichierNom || "PDF",
		fichier: d.fichier,
		fichierNom: d.fichierNom
	}));
	const allCR = [...adminCR, ...comptesRendus];
	const allBulletins = [...adminBulletins, ...bulletins];
	const allOfficiels = [...adminOfficiels, ...documentsOfficiels];
	const onglets = [
		{
			id: "cr",
			label: "Comptes-rendus",
			icon: FileText,
			count: allCR.length
		},
		{
			id: "bulletins",
			label: "Bulletins Municipaux",
			icon: Newspaper,
			count: allBulletins.length
		},
		{
			id: "officiels",
			label: "Documents Officiels",
			icon: FolderOpen,
			count: allOfficiels.length
		}
	];
	const anneesDispos = ["Toutes", ...new Set(allCR.map((cr) => new Date(cr.dateISO).getFullYear().toString())).values()].reverse();
	const crFiltres = anneeFiltre === "Toutes" ? allCR : allCR.filter((cr) => cr.dateISO.startsWith(anneeFiltre));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-neutral-50 min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative h-64 md:h-72 flex items-center overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-0 z-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: asset("/images/tanaff-hero.jpg"),
							alt: "Documents officiels de la Mairie de Tanaff",
							className: "w-full h-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-neutral-900/85 to-neutral-900/50" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container-mairie relative z-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-full bg-white/20 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, {
										size: 20,
										className: "text-senegal-yellow"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-senegal-yellow text-sm font-medium uppercase tracking-wider",
									children: "Transparence & Gouvernance"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-3xl md:text-5xl font-serif font-bold text-white",
								children: "Documents Officiels"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-white/80 mt-2 text-lg",
								children: "Comptes-rendus, bulletins et documents de planification de la commune"
							})
						]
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-senegal-green/5 border-b border-senegal-green/15",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-mairie py-3 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
						size: 17,
						className: "text-senegal-green flex-shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-neutral-700",
						children: "Dans un souci de transparence, la mairie de Tanaff publie ses comptes-rendus, bulletins et documents de planification. Les documents seront mis en ligne progressivement."
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-mairie py-10 md:py-14",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2 mb-10 border-b border-neutral-200 pb-0",
						children: onglets.map((o) => {
							const Icon = o.icon;
							const actif = ongletActif === o.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								id: `onglet-${o.id}`,
								onClick: () => setOngletActif(o.id),
								className: `flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-t-xl border-b-2 transition-all duration-200 ${actif ? "text-senegal-green border-senegal-green bg-white shadow-sm" : "text-neutral-500 border-transparent hover:text-neutral-800 hover:border-neutral-300"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 16 }),
									o.label,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs px-2 py-0.5 rounded-full font-semibold ${actif ? "bg-senegal-green text-white" : "bg-neutral-100 text-neutral-500"}`,
										children: o.count
									})
								]
							}, o.id);
						})
					}),
					ongletActif === "cr" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-serif font-bold text-neutral-800",
								children: "Comptes-rendus des Conseils Municipaux"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-neutral-500 text-sm mt-1",
								children: "Procès-verbaux des séances du conseil municipal, publiés conformément aux obligations légales de transparence."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 flex-shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, {
									size: 15,
									className: "text-neutral-400"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: anneeFiltre,
									onChange: (e) => setAnneeFiltre(e.target.value),
									className: "text-sm border border-neutral-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-senegal-green/30",
									children: anneesDispos.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: a }, a))
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-4",
							children: crFiltres.map((cr) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-2xl border border-neutral-200 hover:border-senegal-green/30 hover:shadow-md transition-all duration-200 p-6 flex flex-col md:flex-row md:items-center gap-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex-shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-16 h-16 rounded-xl bg-senegal-green/10 flex flex-col items-center justify-center border border-senegal-green/20",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-medium text-senegal-green uppercase",
													children: new Date(cr.dateISO).toLocaleString("fr-FR", { month: "short" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xl font-bold text-senegal-green leading-tight",
													children: new Date(cr.dateISO).getDate()
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs text-neutral-400",
													children: new Date(cr.dateISO).getFullYear()
												})
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center gap-2 mb-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-serif font-bold text-neutral-800 text-lg leading-tight",
													children: cr.titre
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-neutral-500 mb-3 line-clamp-2",
												children: cr.objet
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-4 text-xs text-neutral-400",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 12 }),
															" ",
															cr.pages,
															" pages"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 12 }),
															" ",
															cr.taille
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 12 }),
															" ",
															cr.date
														]
													})
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex-shrink-0 flex gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoutonTelechargement, {
											fichier: cr.fichier,
											fichierNom: cr.fichierNom
										})
									})
								]
							}, cr.id))
						}),
						crFiltres.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center py-16 text-neutral-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
								size: 40,
								className: "mx-auto mb-3 opacity-40"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: "Aucun document pour cette année."
							})]
						})
					] }),
					ongletActif === "bulletins" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-serif font-bold text-neutral-800",
							children: "Bulletins Municipaux"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-neutral-500 text-sm mt-1",
							children: "Publications semestrielles de la commune. Retrouvez l'actualité, les projets et la vie locale de Tanaff."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-6",
						children: allBulletins.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white rounded-2xl border border-neutral-200 hover:border-senegal-green/30 hover:shadow-md transition-all duration-200 overflow-hidden group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-gradient-to-br from-senegal-green to-emerald-700 p-6 relative overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 w-32 h-32 opacity-10 rounded-full bg-white -translate-y-8 translate-x-8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative z-10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-senegal-yellow text-xs font-semibold uppercase tracking-wider",
											children: b.periode
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-white font-serif font-bold text-xl mt-1",
											children: b.titre
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newspaper, {
												size: 22,
												className: "text-white"
											})
										})]
									})
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-neutral-600 leading-relaxed mb-5",
										children: b.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-4 text-xs text-neutral-400 mb-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 12 }),
												" ",
												b.pages,
												" pages"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 12 }),
												" ",
												b.taille
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoutonTelechargement, {
										fichier: b.fichier,
										fichierNom: b.fichierNom,
										label: "Télécharger le bulletin"
									})
								]
							})]
						}, b.id))
					})] }),
					ongletActif === "officiels" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-serif font-bold text-neutral-800",
								children: "Documents Officiels"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-neutral-500 text-sm mt-1",
								children: "Textes de référence, budgets et documents stratégiques de la commune de Tanaff."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-5",
							children: allOfficiels.map((doc) => {
								const CatIcon = categorieIcons[doc.categorie] || FileText;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `bg-white rounded-2xl border transition-all duration-200 p-6 flex flex-col md:flex-row md:items-start gap-5 ${doc.important ? "border-senegal-yellow/50 shadow-md ring-1 ring-senegal-yellow/20" : "border-neutral-200 hover:border-senegal-green/30 hover:shadow-md"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex-shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-14 h-14 rounded-xl flex items-center justify-center border ${doc.important ? "bg-senegal-yellow/10 border-senegal-yellow/30" : "bg-senegal-green/10 border-senegal-green/20"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatIcon, {
													size: 26,
													className: doc.important ? "text-amber-600" : "text-senegal-green"
												})
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2 mb-2",
													children: [doc.important && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-senegal-yellow/20 text-amber-700 border border-senegal-yellow/40",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
															size: 11,
															fill: "currentColor"
														}), "Document clé"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCategorie, { label: doc.categorie })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-serif font-bold text-neutral-800 text-lg mb-2",
													children: doc.titre
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-neutral-500 leading-relaxed mb-4",
													children: doc.description
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap gap-4 text-xs text-neutral-400",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "flex items-center gap-1",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 12 }),
																" Publié en ",
																doc.date
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "flex items-center gap-1",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 12 }),
																" ",
																doc.pages,
																" pages"
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "flex items-center gap-1",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 12 }),
																" ",
																doc.taille
															]
														})
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex-shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoutonTelechargement, {
												fichier: doc.fichier,
												fichierNom: doc.fichierNom,
												label: "Télécharger"
											})
										})
									]
								}, doc.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 p-5 rounded-2xl bg-amber-50 border border-amber-200 flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
								size: 18,
								className: "text-amber-600 flex-shrink-0 mt-0.5"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-amber-800",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Note :" }),
									" Le Plan de Développement Communal (PDC 2022-2026) est le document de référence de la commune. Pour le recevoir en version papier, contactez la mairie au ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "+221 33 994 10 15" }),
									"."
								]
							})]
						})
					] })
				]
			})
		]
	});
}
//#endregion
export { Documents as default };
