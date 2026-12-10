import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { V as Funnel, dt as ArrowRight, ft as ArrowLeft, g as Share2, ot as Calendar, pt as require_react, u as Tag } from "./icons-gf4kY_jd.js";
import { r as Link, t as require_jsx_runtime, u as useParams } from "./react-vendor-Bzbs0sx_.js";
import { O as asset, S as LazyImage, u as fetchPublicNews, x as getPublicNews } from "./index-VzPJvmtb.js";
//#region src/pages/Actualites.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function NewsList() {
	const [filter, setFilter] = (0, import_react.useState)("Tous");
	const [allNews, setAllNews] = (0, import_react.useState)(() => getPublicNews());
	(0, import_react.useEffect)(() => {
		let active = true;
		fetchPublicNews().then((items) => {
			if (active) setAllNews(items);
		});
		return () => {
			active = false;
		};
	}, []);
	const categories = ["Tous", ...new Set(allNews.map((n) => n.categorie))];
	const filtered = filter === "Tous" ? allNews : allNews.filter((n) => n.categorie === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-neutral-50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative h-56 md:h-64 flex items-center overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 z-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: asset("/images/image actual.jpeg"),
						alt: "Actualités de Tanaff",
						className: "w-full h-full object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-900/50" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-mairie relative z-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl md:text-5xl font-serif font-bold text-white",
						children: "Actualités & Annonces"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-white/80 mt-2 text-lg",
						children: "Suivez la vie de la commune de Tanaff"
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
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-padding",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-mairie",
				children: [
					filter === "Tous" && allNews.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-serif font-bold text-neutral-800 mb-6",
							children: "À la une"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card overflow-hidden lg:flex hover:shadow-2xl transition-all duration-300 group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "lg:w-1/2 h-64 lg:h-auto overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyImage, {
									src: allNews[0].image,
									alt: allNews[0].titre,
									className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500",
									containerClassName: "h-full"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:w-1/2 p-8 flex flex-col justify-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 px-3 py-1 rounded-full bg-senegal-green/10 text-senegal-green text-xs font-medium",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
												size: 10,
												"aria-hidden": "true"
											}), allNews[0].categorie]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-neutral-400 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
												size: 10,
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
												dateTime: allNews[0].date,
												children: allNews[0].date
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xl md:text-2xl font-serif font-bold text-neutral-800 mb-3 group-hover:text-senegal-green transition-colors",
										children: allNews[0].titre
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-neutral-600 leading-relaxed mb-4 line-clamp-3",
										children: allNews[0].extrait
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: `/actualites/${allNews[0].id}`,
										className: "inline-flex items-center gap-1 text-sm font-medium text-senegal-green group-hover:gap-2 transition-all",
										"aria-label": `Lire l'article complet : ${allNews[0].titre}`,
										children: ["Lire la suite ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
											size: 14,
											"aria-hidden": "true"
										})]
									})
								]
							})]
						})]
					}),
					allNews.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-8",
						role: "region",
						"aria-label": "Filtres des actualités",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-4 flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, {
									size: 18,
									className: "text-neutral-500",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-lg font-medium text-neutral-700",
									children: "Filtrer par catégorie"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-neutral-500",
								"aria-live": "polite",
								"aria-atomic": "true",
								children: [
									filtered.length,
									" article",
									filtered.length > 1 ? "s" : "",
									" affiché",
									filtered.length > 1 ? "s" : ""
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							role: "group",
							"aria-label": "Catégories d'actualités",
							children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setFilter(cat),
								className: `px-4 py-2 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2 ${filter === cat ? "bg-senegal-green text-white shadow-md" : "bg-white text-neutral-600 border border-neutral-200 hover:border-senegal-green/40 hover:bg-neutral-50"}`,
								"aria-pressed": filter === cat,
								"aria-label": `Filtrer par ${cat}`,
								children: [cat, filter === cat && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 inline-flex items-center justify-center w-5 h-5 text-xs bg-white/20 rounded-full",
									children: "✓"
								})]
							}, cat))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
						role: "list",
						children: filtered.map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
							role: "listitem",
							className: "group card overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: `/actualites/${article.id}`,
								className: "block focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2 rounded-xl",
								"aria-label": `Lire l'article : ${article.titre}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-48 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyImage, {
										src: article.image,
										alt: `Illustration de l'article : ${article.titre}`,
										className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500",
										containerClassName: "h-full"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-6 flex flex-col flex-grow",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-2 mb-3",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-senegal-green/10 text-senegal-green text-xs font-medium",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
													size: 10,
													"aria-hidden": "true"
												}), article.categorie]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-neutral-400 mb-2 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
												size: 10,
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
												dateTime: article.date,
												children: article.date
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-lg font-serif font-bold text-neutral-800 mb-2 group-hover:text-senegal-green transition-colors line-clamp-2",
											children: article.titre
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-neutral-500 leading-relaxed flex-grow line-clamp-3",
											children: article.extrait
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-sm font-medium text-senegal-green mt-4 group-hover:gap-2 transition-all",
											children: ["Lire la suite ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
												size: 14,
												"aria-hidden": "true"
											})]
										})
									]
								})]
							})
						}, article.id))
					}),
					filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center py-16",
						role: "status",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, {
									size: 32,
									className: "text-neutral-400",
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-serif font-bold text-neutral-800 mb-2",
								children: allNews.length === 0 ? "Aucune actualité publiée" : "Aucune actualité trouvée"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-neutral-500 mb-6",
								children: allNews.length === 0 ? "Les actualités ajoutées depuis l'espace administration apparaîtront ici." : "Aucun article ne correspond à cette catégorie."
							}),
							allNews.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setFilter("Tous"),
								className: "btn-primary",
								"aria-label": "Réinitialiser les filtres pour afficher toutes les actualités",
								children: "Voir toutes les actualités"
							})
						]
					})
				]
			})
		})]
	});
}
function NewsDetail() {
	const { id } = useParams();
	const [allNews, setAllNews] = (0, import_react.useState)(() => getPublicNews());
	(0, import_react.useEffect)(() => {
		let active = true;
		fetchPublicNews().then((items) => {
			if (active) setAllNews(items);
		});
		return () => {
			active = false;
		};
	}, []);
	const article = allNews.find((n) => String(n.id) === String(id));
	if (!article) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "section-padding",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-mairie text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title",
					children: "Article introuvable"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-neutral-500 mb-6",
					children: "L'article que vous recherchez n'existe pas ou a été déplacé."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/actualites",
					className: "btn-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
						size: 18,
						"aria-hidden": "true"
					}), "Retour aux actualités"]
				})
			]
		})
	});
	const autres = allNews.filter((n) => String(n.id) !== String(article.id)).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-neutral-50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "relative h-72 md:h-80 flex items-end overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyImage, {
					src: article.image,
					alt: article.titre,
					className: "w-full h-full object-cover",
					containerClassName: "h-full"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-neutral-900/50 to-transparent" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-mairie relative z-10 pb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/actualites",
						className: "inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-neutral-900 rounded",
						"aria-label": "Retour à la liste des actualités",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
							size: 16,
							"aria-hidden": "true"
						}), "Retour aux actualités"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 px-3 py-1 rounded-full bg-senegal-green text-white text-xs font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
								size: 10,
								"aria-hidden": "true"
							}), article.categorie]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-white/70 flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
								size: 10,
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
								dateTime: article.date,
								children: article.date
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl md:text-4xl font-serif font-bold text-white max-w-3xl",
						children: article.titre
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
			className: "section-padding",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-mairie",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-3xl mx-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-2xl shadow-sm border border-neutral-200 p-6 md:p-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-neutral-600 leading-relaxed text-lg mb-6 font-medium border-l-4 border-senegal-green pl-4",
								children: article.extrait
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "prose prose-neutral max-w-none",
								children: article.contenu.split("\n\n").map((para, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-neutral-600 leading-relaxed mb-4 whitespace-pre-line",
									children: para
								}, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
								className: "mt-8 pt-6 border-t border-neutral-200",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between flex-wrap gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm text-neutral-400 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {
											size: 16,
											"aria-hidden": "true"
										}), "Partager cet article"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2",
										role: "group",
										"aria-label": "Partager sur les réseaux sociaux",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												className: "w-9 h-9 rounded-lg bg-neutral-100 hover:bg-[#1877f2] hover:text-white text-neutral-500 transition-colors flex items-center justify-center text-sm font-bold focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2",
												"aria-label": "Partager sur Facebook",
												children: "f"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												className: "w-9 h-9 rounded-lg bg-neutral-100 hover:bg-[#0077b5] hover:text-white text-neutral-500 transition-colors flex items-center justify-center text-xs font-bold focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2",
												"aria-label": "Partager sur LinkedIn",
												children: "in"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												className: "w-9 h-9 rounded-lg bg-neutral-100 hover:bg-[#1DA1F2] hover:text-white text-neutral-500 transition-colors flex items-center justify-center text-sm font-bold focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2",
												"aria-label": "Partager sur Twitter",
												children: "@"
											})
										]
									})]
								})
							})
						]
					})
				}), autres.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "max-w-5xl mx-auto mt-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-serif font-bold text-neutral-800 mb-6",
						children: "Autres actualités"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-3 gap-6",
						role: "list",
						children: autres.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
							role: "listitem",
							className: "group card overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: `/actualites/${a.id}`,
								className: "block focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2 rounded-xl",
								"aria-label": `Lire l'article : ${a.titre}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-40 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyImage, {
										src: a.image,
										alt: `Illustration de l'article : ${a.titre}`,
										className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500",
										containerClassName: "h-full"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-neutral-400 mb-2 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
											size: 10,
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
											dateTime: a.date,
											children: a.date
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-serif font-bold text-neutral-800 group-hover:text-senegal-green transition-colors line-clamp-2",
										children: a.titre
									})]
								})]
							})
						}, a.id))
					})]
				})]
			})
		})]
	});
}
function Actualites() {
	const { id } = useParams();
	return id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsDetail, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsList, {});
}
//#endregion
export { Actualites as default };
