import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { V as Funnel, Y as Clock, dt as ArrowRight, k as MapPin, pt as require_react, st as CalendarDays } from "./icons-gf4kY_jd.js";
import { r as Link, t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { O as asset, s as fetchPublicAgenda, y as getPublicAgenda } from "./index-VzPJvmtb.js";
//#region src/pages/Agenda.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function Agenda() {
	const [categorieActive, setCategorieActive] = (0, import_react.useState)("Tous");
	const [allEvents, setAllEvents] = (0, import_react.useState)(() => getPublicAgenda());
	(0, import_react.useEffect)(() => {
		let active = true;
		fetchPublicAgenda().then((items) => {
			if (active) setAllEvents(items);
		});
		return () => {
			active = false;
		};
	}, []);
	const categories = ["Tous", ...new Set(allEvents.map((e) => e.categorie))];
	const eventsFiltres = categorieActive === "Tous" ? allEvents : allEvents.filter((e) => e.categorie === categorieActive);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-neutral-50 min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative h-64 md:h-72 flex items-center overflow-hidden bg-neutral-900",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 z-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: asset("/images/tanaff-sat-1.jpg"),
						alt: "Vue satellite de Tanaff - Agenda des événements",
						className: "w-full h-full object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-neutral-900/85 to-neutral-900/55" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-mairie relative z-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-full bg-white/15 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
									size: 20,
									className: "text-senegal-yellow"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-senegal-yellow text-sm font-medium uppercase tracking-wider",
								children: "Vie communale"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl md:text-5xl font-serif font-bold text-white",
							children: "Agenda des événements"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-white/80 mt-2 text-lg",
							children: "Réunions publiques, cérémonies, campagnes citoyennes et rendez-vous à Tanaff"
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
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-padding",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-mairie",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between flex-wrap gap-4 mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, {
								size: 18,
								className: "text-neutral-500"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-medium text-neutral-700",
								children: "Filtrer par thème"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-neutral-500",
							children: [
								eventsFiltres.length,
								" événement",
								eventsFiltres.length > 1 ? "s" : "",
								" à venir"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2 mb-10",
						children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setCategorieActive(cat),
							className: `px-4 py-2 rounded-lg text-sm font-medium transition-all ${categorieActive === cat ? "bg-senegal-green text-white shadow-md" : "bg-white text-neutral-600 border border-neutral-200 hover:border-senegal-green/40 hover:bg-neutral-50"}`,
							children: cat
						}, cat))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
						children: eventsFiltres.map((evt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-4 mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "w-14 h-14 rounded-xl bg-senegal-green text-white flex flex-col items-center justify-center flex-shrink-0 shadow-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-lg font-bold leading-none",
											children: evt.jour
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] uppercase tracking-wider text-senegal-yellow mt-0.5",
											children: evt.mois
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-3 py-1 rounded-full bg-senegal-green/10 text-senegal-green text-xs font-semibold",
										children: evt.categorie
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xl font-serif font-bold text-neutral-800 mb-2",
									children: evt.titre
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-neutral-600 leading-relaxed mb-5",
									children: evt.description
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-4 border-t border-neutral-100 space-y-2 text-xs text-neutral-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
											size: 14,
											className: "text-senegal-green flex-shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-neutral-700",
											children: evt.date
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
											size: 14,
											className: "text-senegal-green flex-shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: evt.horaire })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
											size: 14,
											className: "text-senegal-green flex-shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: evt.lieu })]
									})
								]
							})]
						}, evt.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-12 card p-6 md:p-8 bg-senegal-green/5 border-senegal-green/20 flex flex-col md:flex-row items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-serif font-bold text-neutral-800",
							children: "Vous organisez un événement associatif ou culturel à Tanaff ?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-neutral-600 mt-1",
							children: "Contactez le secrétariat de la mairie pour demander son inscription à l'agenda communal."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/contact",
							className: "btn-primary whitespace-nowrap",
							children: ["Contacter la mairie", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
						})]
					})
				]
			})
		})]
	});
}
//#endregion
export { Agenda as default };
