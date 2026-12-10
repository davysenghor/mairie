import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { i as Users, k as MapPin, ot as Calendar, pt as require_react } from "./icons-gf4kY_jd.js";
import { t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { S as LazyImage, d as fetchPublicRealisations } from "./index-VzPJvmtb.js";
//#region src/pages/Realisations.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function Realisations() {
	const [realisations, setRealisations] = (0, import_react.useState)([]);
	const [categorieActive, setCategorieActive] = (0, import_react.useState)("toutes");
	const categories = [
		{
			id: "toutes",
			label: "Toutes"
		},
		{
			id: "infrastructure",
			label: "Infrastructure"
		},
		{
			id: "education",
			label: "Éducation"
		},
		{
			id: "sante",
			label: "Santé"
		},
		{
			id: "eau",
			label: "Eau & Assainissement"
		},
		{
			id: "economie",
			label: "Développement Économique"
		},
		{
			id: "culture",
			label: "Culture & Sport"
		}
	];
	(0, import_react.useEffect)(() => {
		chargerRealisations();
	}, []);
	const chargerRealisations = async () => {
		try {
			const data = await fetchPublicRealisations();
			setRealisations(data);
		} catch (err) {
			console.error("Erreur chargement réalisations:", err);
		}
	};
	const realisationsFiltrees = categorieActive === "toutes" ? realisations : realisations.filter((r) => r.categorie === categorieActive);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative bg-gradient-to-br from-senegal-green to-green-700 text-white py-16 md:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-4xl md:text-5xl font-serif font-bold mb-4",
						children: "Nos Réalisations"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xl text-white/90 leading-relaxed",
						children: "Découvrez les projets et infrastructures réalisés par la Commune de Tanaff pour améliorer le cadre de vie des citoyens et favoriser le développement local."
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute bottom-0 left-0 right-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tricolor-bar",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-green" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-yellow" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-red" })
					]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-gray-50 border-b border-gray-200 sticky top-16 z-40",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex overflow-x-auto gap-2 pb-2 scrollbar-hide",
					children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setCategorieActive(cat.id),
						className: `px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${categorieActive === cat.id ? "bg-senegal-green text-white shadow-md" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"}`,
						children: [cat.label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "ml-2 text-xs opacity-75",
							children: [
								"(",
								cat.id === "toutes" ? realisations.length : realisations.filter((r) => r.categorie === cat.id).length,
								")"
							]
						})]
					}, cat.id))
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-padding flex-1",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie",
				children: realisationsFiltrees.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-center py-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xl text-gray-500",
						children: "Aucune réalisation dans cette catégorie"
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8",
					children: realisationsFiltrees.map((realisation) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RealisationCard, { realisation }, realisation.id))
				})
			})
		})
	] });
}
function RealisationCard({ realisation }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group",
		children: [realisation.image && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative h-56 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyImage, {
				src: realisation.image,
				alt: realisation.titre,
				className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-4 right-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `px-3 py-1 rounded-full text-xs font-semibold ${{
						infrastructure: "bg-blue-100 text-blue-800",
						education: "bg-purple-100 text-purple-800",
						sante: "bg-red-100 text-red-800",
						eau: "bg-cyan-100 text-cyan-800",
						economie: "bg-yellow-100 text-yellow-800",
						culture: "bg-pink-100 text-pink-800"
					}[realisation.categorie] || "bg-gray-100 text-gray-800"}`,
					children: {
						infrastructure: "Infrastructure",
						education: "Éducation",
						sante: "Santé",
						eau: "Eau & Assainissement",
						economie: "Développement Économique",
						culture: "Culture & Sport"
					}[realisation.categorie] || realisation.categorie
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xl font-bold text-gray-900 mb-3 group-hover:text-senegal-green transition-colors",
					children: realisation.titre
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-gray-600 mb-4 line-clamp-3",
					children: realisation.description
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 text-sm text-gray-500 mb-4",
					children: [
						realisation.date && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
								size: 16,
								className: "text-senegal-green"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: realisation.date })]
						}),
						realisation.lieu && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
								size: 16,
								className: "text-senegal-green"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: realisation.lieu })]
						}),
						realisation.beneficiaires && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
								size: 16,
								className: "text-senegal-green"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: realisation.beneficiaires })]
						})
					]
				}),
				realisation.statut && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pt-4 border-t border-gray-100",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `px-3 py-1 rounded-full text-xs font-semibold ${realisation.statut === "termine" ? "bg-green-100 text-green-800" : realisation.statut === "en_cours" ? "bg-orange-100 text-orange-800" : "bg-gray-100 text-gray-800"}`,
						children: realisation.statut === "termine" ? "✓ Terminé" : realisation.statut === "en_cours" ? "⏳ En cours" : "📋 Planifié"
					}), realisation.budget && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm font-semibold text-senegal-green",
						children: [realisation.budget.toLocaleString("fr-FR"), " FCFA"]
					})]
				})
			]
		})]
	});
}
//#endregion
export { Realisations as default };
