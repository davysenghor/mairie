import { B as Heart, I as Landmark, b as Quote, ct as Building, i as Users, k as MapPin, lt as BuildingComplex, m as ShoppingBag, s as TreePine } from "./icons-gf4kY_jd.js";
import { t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { A as conseilMunicipal, S as LazyImage, j as quartiers, k as commune } from "./index-VzPJvmtb.js";
//#region src/pages/LaCommune.jsx
var import_jsx_runtime = require_jsx_runtime();
var quartiersIconMap = {
	Building2: BuildingComplex,
	Heart,
	ShoppingBag,
	Landmark,
	TreePine
};
function LaCommune() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-neutral-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "relative h-64 md:h-72 flex items-center overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-0 z-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyImage, {
							src: "/images/image sat 3.jpeg",
							alt: "Vue satellite de Tanaff, Moyenne-Casamance",
							className: "w-full h-full object-cover",
							containerClassName: "h-full",
							priority: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-900/50",
							"aria-hidden": "true"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container-mairie relative z-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl md:text-5xl font-serif font-bold text-white",
							children: "La Commune"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-white/80 mt-2 text-lg",
							children: "Découvrez l'histoire, la géographie et la gouvernance de Tanaff"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-0 left-0 right-0 z-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "tricolor-bar",
							"aria-hidden": "true",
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
				className: "section-padding bg-white",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "container-mairie",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl md:text-3xl font-bold text-neutral-800 mb-6",
							children: "Présentation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4 text-neutral-600 leading-relaxed",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"La commune de Tanaff est située dans l'arrondissement de Simbandi Brassou, dans le département de Goudomp, région de Sédhiou, au cœur de la Moyenne-Casamance. Elle s'étend sur une superficie de ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: commune.superficie }),
									" (625 hectares) et compte ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "cinq quartiers" }),
									" : Néma, Moricounda, Escale, Mansacounda et Bading."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Carrefour frontalier stratégique sur la Route Nationale 6 (la « route du Sud »), Tanaff est à ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "11 km de la frontière" }),
									" avec la République de Guinée-Bissau (Farim), à 18 km de Sédhiou (capitale régionale), à 65 km de Kolda et à 123 km de Ziguinchor. La commune est traversée au nord par le bolong de Tanaff, affluent du fleuve Casamance."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Fondée vers 1840 par Moussa Doussou Kouyate venu de Sikasso (Mali), Tanaff fut d'abord Chef-lieu de Communauté rurale en 1978, puis érigée en ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Commune de plein exercice par le décret 2008-748 du 10 juillet 2008" }),
									", à la suite de la création de la région de Sédhiou. Sa population est estimée à 6 683 habitants (RGPHAE 2023), dont 52% d'hommes. ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Elle est constitée par toutes les ethnies du Sénégal et des pays limitrophes."
								] })
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl overflow-hidden shadow-xl border-4 border-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyImage, {
										src: "/images/senegal-map-tanaff.jpg",
										alt: "Carte du Sénégal avec localisation de Tanaff en Moyenne-Casamance",
										className: "w-full h-full object-cover",
										containerClassName: "min-h-[300px]"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white px-4 py-3 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "inline-block w-3 h-3 rounded-full bg-senegal-red",
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-semibold text-neutral-700",
												children: "Tanaff"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-neutral-400",
												children: "— Région de Sédhiou"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://www.google.com/maps/search/Tanaff+Sénégal",
										target: "_blank",
										rel: "noopener noreferrer",
										className: "text-xs text-senegal-green hover:underline font-medium focus:outline-none focus:ring-2 focus:ring-senegal-green rounded",
										"aria-label": "Voir la localisation de Tanaff sur Google Maps",
										children: "Voir sur Google Maps →"
									})]
								})]
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section-padding bg-neutral-50",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "container-mairie",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12 items-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute -top-3 -left-3 w-full h-full rounded-2xl border-2 border-senegal-green/20",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyImage, {
										src: commune.maire.photo,
										alt: `Portrait de ${commune.maire.nom}, ${commune.maire.fonction}`,
										className: "relative rounded-2xl shadow-lg w-full object-cover aspect-[4/5]",
										containerClassName: "relative"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-md",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-serif font-bold text-neutral-800",
												children: commune.maire.nom
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-senegal-green font-medium",
												children: commune.maire.fonction
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-neutral-400",
												children: ["Mandat ", commune.maire.mandat]
											})
										]
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, {
										size: 24,
										className: "text-senegal-yellow"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-medium text-senegal-green uppercase tracking-wider",
										children: "Mot du Maire"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "section-title",
									children: "Message du Maire"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-4 text-neutral-600 leading-relaxed",
									children: commune.maire.message.split("\n\n").map((para, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: para }, i))
								})
							]
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section-padding bg-white",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-mairie",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center mb-12",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-medium text-senegal-green uppercase tracking-wider mb-2 block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building, {
										size: 18,
										className: "inline mr-1"
									}), " Gouvernance"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "section-title",
									children: "Le Conseil Municipal"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "section-subtitle",
									children: "Les élus au service de la commune de Tanaff"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center mb-12",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-sm w-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute -top-3 -left-3 w-full h-full rounded-2xl border-2 border-senegal-green/20",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyImage, {
										src: commune.maire.photo,
										alt: `Portrait de ${commune.maire.nom}, ${commune.maire.fonction}`,
										className: "relative rounded-2xl shadow-lg w-full object-cover aspect-[3/4]",
										containerClassName: "relative"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 text-center bg-senegal-green/5 rounded-lg p-4 border border-senegal-green/20",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-serif font-bold text-neutral-800 text-lg",
											children: commune.maire.nom
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-senegal-green font-medium mt-1",
											children: commune.maire.fonction
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-neutral-500 mt-1",
											children: ["Mandat ", commune.maire.mandat]
										})
									]
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-4xl mx-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-serif font-bold text-neutral-800 mb-6 text-center",
								children: "Membres du Conseil Municipal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-4",
								children: conseilMunicipal.map((membre, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-4 p-4 bg-neutral-50 rounded-lg border border-neutral-200 hover:border-senegal-green/40 hover:bg-white transition-all duration-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-full bg-senegal-green/10 flex items-center justify-center flex-shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
											size: 20,
											className: "text-senegal-green"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold text-neutral-800 text-sm",
											children: membre.nom
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-senegal-green font-medium mt-0.5",
											children: membre.role
										})]
									})]
								}, i))
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section-padding bg-neutral-50",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-mairie",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm font-medium text-senegal-green uppercase tracking-wider mb-2 block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
									size: 18,
									className: "inline mr-1"
								}), " Territoire"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "section-title",
								children: "Les 5 quartiers de Tanaff"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-subtitle",
								children: "La commune de Tanaff est composée de cinq quartiers aux identités distinctes"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
						role: "list",
						children: quartiers.map((q, i) => {
							const Icon = quartiersIconMap[q.icon] || BuildingComplex;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
								className: "card p-6 hover:border-senegal-green/40 hover:-translate-y-1 transition-all duration-300",
								role: "listitem",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-xl bg-senegal-green/10 flex items-center justify-center flex-shrink-0",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											size: 24,
											className: "text-senegal-green"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-serif font-bold text-neutral-800 mb-2",
										children: q.nom
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-neutral-500 leading-relaxed",
										children: q.description
									})] })]
								})
							}, i);
						})
					})]
				})
			})
		]
	});
}
//#endregion
export { LaCommune as default };
