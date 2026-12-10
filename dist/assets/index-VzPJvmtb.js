const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/LaCommune-Cxp-0z0G.js","assets/icons-gf4kY_jd.js","assets/rolldown-runtime-CuZPuSbt.js","assets/react-vendor-Bzbs0sx_.js","assets/Realisations-ClQVX2vz.js","assets/Galerie-DW8h7sv9.js","assets/Services-X0Cy1WTY.js","assets/Actualites-B9uf8dpe.js","assets/Agenda-CxhgS44Q.js","assets/Contact-t54Uyuqx.js","assets/BoiteAIdees-B9HSGhDM.js","assets/Documents-BDG-LAZM.js","assets/DemandeDocument-M85E3D32.js","assets/SuivreDemande-DDdoMCHS.js","assets/LoginAgent-Bzw6H9Bv.js","assets/AdminPanel-D6iwmYWL.js","assets/AdminNavbar-BNXO-zko.js","assets/AdminDashboard-B9TrjLFS.js","assets/AdminDocuments-CyR_leed.js","assets/AdminActualites-C9zpiWtl.js","assets/AdminAgenda-EapE2Ihn.js"])))=>i.map(i=>d[i]);
import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { A as Mail, D as Menu, O as Map, P as Lightbulb, S as Phone, W as FileText, Y as Clock, _ as Send, b as Quote, c as TreePalm, dt as ArrowRight, et as ChevronRight, i as Users, k as MapPin, lt as BuildingComplex, n as X, nt as ChevronLeft, ot as Calendar, pt as require_react, st as CalendarDays, u as Tag, z as House } from "./icons-gf4kY_jd.js";
import { a as Navigate, c as useLocation, f as __vitePreload, i as NavLink, n as BrowserRouter, o as Route, p as require_client, r as Link, s as Routes, t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { t as createClient } from "./supabase-BEIvQtbr.js";
//#region \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
//#endregion
//#region src/index.css
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_client = require_client();
//#endregion
//#region src/components/ScrollToTop.jsx
function ScrollToTop() {
	const { pathname } = useLocation();
	(0, import_react.useEffect)(() => {
		window.scrollTo(0, 0);
	}, [pathname]);
	return null;
}
//#endregion
//#region src/data/commune.js
var commune = {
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
		{
			jour: "Lundi - Vendredi",
			heure: "08h00 - 13h00 / 15h00 - 17h00"
		},
		{
			jour: "Samedi",
			heure: "Fermé (jour non ouvrable)"
		},
		{
			jour: "Dimanche",
			heure: "Fermé"
		}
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
Maire de Tanaff`
	},
	chiffres: [
		{
			label: "Habitants",
			value: "6 683",
			icon: "Users"
		},
		{
			label: "Superficie",
			value: "6,25 km²",
			icon: "Map"
		},
		{
			label: "Quartiers",
			value: "5",
			icon: "TreePalm"
		},
		{
			label: "Conseillers",
			value: "40",
			icon: "Home"
		}
	]
};
var conseilMunicipal = [
	{
		nom: "Léonce Nzally",
		role: "Maire",
		photo: "/images/tanaff-mayor.jpg"
	},
	{
		nom: "Baba Youssouph Dramé",
		role: "1er Adjoint au Maire",
		photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
	},
	{
		nom: "Awa Sané",
		role: "2ème Adjointe au Maire",
		photo: "https://images.pexels.com/photos/31647492/pexels-photo-31647492.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
	},
	{
		nom: "Amadou Sadio",
		role: "Président Commission Domaniale",
		photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
	},
	{
		nom: "Fatoumata Kouyaté",
		role: "Présidente Commission Action Sociale",
		photo: "https://images.pexels.com/photos/31647492/pexels-photo-31647492.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
	},
	{
		nom: "Marcel Farrage",
		role: "Président Commission Éducation & TIC",
		photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
	},
	{
		nom: "Binta Cissé",
		role: "Présidente Commission Environnement",
		photo: "https://images.pexels.com/photos/31647492/pexels-photo-31647492.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
	},
	{
		nom: "Mamadou Lamine Touré",
		role: "Président Commission Finances",
		photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
	},
	{
		nom: "Doro Niang",
		role: "Président Commission Planification & Coopération",
		photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
	},
	{
		nom: "Yousouph Biaye",
		role: "Président Commission Jeunesse & Sports",
		photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
	},
	{
		nom: "Ansoumana Sané",
		role: "Président Commission Santé & Hygiène",
		photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
	},
	{
		nom: "Abdoulaye Cissé",
		role: "Président Commission Gestion de l'Eau",
		photo: "https://images.pexels.com/photos/5859629/pexels-photo-5859629.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
	}
];
var quartiers = [
	{
		nom: "Néma",
		description: "Quartier des infrastructures sociales. Abrite le forage principal, le lycée, le stade municipal et le mini complexe sportif (basket, handball, volleyball).",
		icon: "Building2"
	},
	{
		nom: "Moricounda",
		description: "Quartier d'apprentissage religieux. Caractérisé par la présence de nombreuses écoles coraniques (Daaras). Abrite l'unique poste de santé de la commune.",
		icon: "Heart"
	},
	{
		nom: "Escale",
		description: "Quartier des affaires commerciales. On y trouve le marché central, le marché hebdomadaire (dimanche), la grande mosquée, l'église, la Poste, la Brigade des Douanes et le Cantonnement militaire.",
		icon: "ShoppingBag"
	},
	{
		nom: "Mansacounda",
		description: "Quartier administratif traversé par la RN6. Abrite la Mairie (Hôtel de Ville), la Sous-Préfecture, la Brigade de Gendarmerie, le Poste de Police frontalier, le Musée des traditions culturelles et la gare routière.",
		icon: "Landmark"
	},
	{
		nom: "Bading",
		description: "Quartier de la ruralité, excentré et caractérisé par un environnement rural. Dispose d'une école élémentaire publique et d'un mini forage.",
		icon: "TreePine"
	}
];
//#endregion
//#region src/components/SenegalFlag.jsx
var import_jsx_runtime = require_jsx_runtime();
function SenegalFlag({ className = "h-4 w-6", rounded = "rounded-sm" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `inline-flex overflow-hidden border border-white/20 flex-shrink-0 ${rounded} ${className}`,
		title: "République du Sénégal",
		role: "img",
		"aria-label": "Drapeau du Sénégal",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: "0 0 30 20",
			className: "w-full h-full",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "0",
					y: "0",
					width: "10",
					height: "20",
					fill: "#00853F"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "10",
					y: "0",
					width: "10",
					height: "20",
					fill: "#FDEF42"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
					points: "15,6.5 16.1,9.9 19.7,9.9 16.8,12 17.9,15.4 15,13.3 12.1,15.4 13.2,12 10.3,9.9 13.9,9.9",
					fill: "#00853F"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "20",
					y: "0",
					width: "10",
					height: "20",
					fill: "#E31B23"
				})
			]
		})
	});
}
//#endregion
//#region src/utils/asset.js
function asset(path) {
	if (!path || !path.startsWith("/")) return path;
	return `/mairie/${path.slice(1)}`;
}
//#endregion
//#region src/components/Navbar.jsx
var navItems = [
	{
		path: "/",
		label: "Accueil"
	},
	{
		path: "/commune",
		label: "La Commune",
		submenu: [
			{
				path: "/commune",
				label: "Présentation"
			},
			{
				path: "/commune/realisations",
				label: "Réalisations"
			},
			{
				path: "/commune/galerie",
				label: "Galerie Photos"
			}
		]
	},
	{
		path: "/services",
		label: "Services"
	},
	{
		path: "/actualites",
		label: "Actualités"
	},
	{
		path: "/agenda",
		label: "Agenda des événements"
	},
	{
		path: "/documents",
		label: "Documents"
	},
	{
		path: "/contact",
		label: "Contact"
	}
];
function Navbar() {
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [openSubmenu, setOpenSubmenu] = (0, import_react.useState)(null);
	const location = useLocation();
	(0, import_react.useEffect)(() => {
		const handleScroll = () => setScrolled(window.scrollY > 10);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		setIsOpen(false);
		setOpenSubmenu(null);
	}, [location.pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-senegal-green text-white text-sm hidden md:block",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-mairie flex items-center justify-between py-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 14 }), commune.adresse]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 14 }), commune.telephone]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SenegalFlag, { className: "h-4 w-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-senegal-yellow font-medium",
					children: "République du Sénégal"
				})]
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: `sticky top-0 z-50 bg-white shadow-md transition-all duration-300 ${scrolled ? "shadow-lg" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between h-20 sm:h-24 lg:h-28 gap-2 sm:gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NavLink, {
							to: "/",
							className: "flex items-center gap-2 sm:gap-3 group min-w-0 lg:flex-shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 flex-shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: asset("/images/logo-tanaff.jpg"),
									alt: "Logo Commune de Tanaff",
									className: "w-full h-full object-contain rounded-full"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-sm sm:text-lg font-serif font-bold text-senegal-green leading-tight truncate",
									children: commune.nomComplet
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] sm:text-xs text-neutral-500 truncate",
									children: "Hôtel de Ville, Sénégal"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden lg:flex items-center gap-0.5 flex-1 justify-center",
							children: navItems.map((item) => item.submenu ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative group",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NavLink, {
									to: item.path,
									className: ({ isActive }) => `px-2.5 py-2 rounded-lg font-medium text-xs xl:text-sm transition-all duration-200 whitespace-nowrap flex items-center gap-1 ${isActive || location.pathname.startsWith(item.path) ? "text-senegal-green bg-senegal-green/10" : "text-neutral-600 hover:text-senegal-green hover:bg-neutral-100"}`,
									children: [item.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										className: "w-3 h-3",
										fill: "none",
										stroke: "currentColor",
										viewBox: "0 0 24 24",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											strokeLinecap: "round",
											strokeLinejoin: "round",
											strokeWidth: 2,
											d: "M19 9l-7 7-7-7"
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute left-0 top-full mt-1 w-56 bg-white rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "py-2",
										children: item.submenu.map((subitem) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
											to: subitem.path,
											className: ({ isActive }) => `block px-4 py-2.5 text-sm transition-colors ${isActive ? "text-senegal-green bg-senegal-green/10 font-medium" : "text-neutral-700 hover:text-senegal-green hover:bg-neutral-50"}`,
											children: subitem.label
										}, subitem.path))
									})
								})]
							}, item.path) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
								to: item.path,
								className: ({ isActive }) => `px-2.5 py-2 rounded-lg font-medium text-xs xl:text-sm transition-all duration-200 whitespace-nowrap ${isActive ? "text-senegal-green bg-senegal-green/10" : "text-neutral-600 hover:text-senegal-green hover:bg-neutral-100"}`,
								children: item.label
							}, item.path))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden lg:flex items-center gap-2 flex-shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NavLink, {
								to: "/boite-a-idees",
								id: "btn-boite-idees",
								className: ({ isActive }) => `relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-sm ${isActive ? "bg-senegal-green text-white shadow-md" : "bg-senegal-green text-white hover:bg-senegal-green/90 hover:shadow-md hover:-translate-y-0.5"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute -top-7 -right-3 z-10",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute -top-2 -left-2 w-1 h-1 bg-white rounded-full animate-snow opacity-70",
												style: { animationDelay: "0s" }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute -top-1 right-2 w-1 h-1 bg-white rounded-full animate-snow opacity-60",
												style: { animationDelay: "0.5s" }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute top-2 -left-3 w-1 h-1 bg-white rounded-full animate-snow opacity-50",
												style: { animationDelay: "1s" }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative w-9 h-9",
												style: { animation: "bounceSlow 3s ease-in-out infinite, swing 4s ease-in-out infinite" },
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "absolute w-8 h-8 bg-gradient-to-br from-red-400 via-red-600 to-red-800 shadow-2xl",
														style: {
															clipPath: "polygon(50% 0%, 10% 90%, 90% 90%)",
															transform: "rotate(-15deg)",
															filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.4))",
															animation: "wiggle 2.5s ease-in-out infinite"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-2 left-2 w-2 h-2 bg-white/60 rounded-full blur-sm animate-sparkle" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "absolute bottom-2 left-1 right-1 h-1.5 bg-white rounded-full shadow-lg",
														style: { transform: "rotate(-15deg)" }
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "absolute -top-1 right-0.5 w-3 h-3 bg-white rounded-full animate-pulse-glow",
														style: { boxShadow: "0 0 15px rgba(255,255,255,0.8), 0 0 25px rgba(255,255,255,0.5), inset 0 0 5px rgba(200,200,200,0.3)" }
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "absolute -top-3 left-1 text-yellow-200 text-xs animate-sparkle",
														style: { animationDelay: "0.3s" },
														children: "✨"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "absolute top-1 -right-3 text-yellow-200 text-xs animate-sparkle",
														style: { animationDelay: "0.7s" },
														children: "✨"
													})
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { size: 16 }),
									"Boîte à idées"
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 sm:gap-2 flex-shrink-0 lg:hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NavLink, {
								to: "/boite-a-idees",
								className: ({ isActive }) => `relative inline-flex items-center gap-1.5 px-2.5 py-2 sm:px-3.5 sm:py-2 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 shadow-sm ${isActive ? "bg-senegal-green text-white shadow-md ring-2 ring-senegal-green/30" : "bg-senegal-green text-white hover:bg-senegal-green/90"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute -top-6 -right-1 z-10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-1 left-1 w-0.5 h-0.5 bg-white rounded-full animate-snow opacity-70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative w-7 h-7",
											style: { animation: "bounceSlow 3s ease-in-out infinite, swing 4s ease-in-out infinite" },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "absolute w-6 h-6 bg-gradient-to-br from-red-400 via-red-600 to-red-800 shadow-lg",
													style: {
														clipPath: "polygon(50% 0%, 10% 90%, 90% 90%)",
														transform: "rotate(-15deg)",
														animation: "wiggle 2.5s ease-in-out infinite"
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1.5 left-1.5 w-1.5 h-1.5 bg-white/60 rounded-full blur-sm animate-sparkle" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "absolute bottom-1 left-0.5 right-0.5 h-1 bg-white rounded-full shadow",
													style: { transform: "rotate(-15deg)" }
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "absolute -top-0.5 right-0 w-2 h-2 bg-white rounded-full animate-pulse-glow",
													style: { boxShadow: "0 0 10px rgba(255,255,255,0.7)" }
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "absolute -top-2 left-0 text-yellow-200 text-[8px] animate-sparkle",
													children: "✨"
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, {
										size: 15,
										className: "flex-shrink-0"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Boîte à idées" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 transition-colors",
								onClick: () => setIsOpen(!isOpen),
								"aria-label": "Menu",
								children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 24 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 24 })
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "tricolor-bar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-green" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-yellow" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-red" })
				]
			}),
			isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:hidden bg-white border-t border-neutral-200 animate-fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-mairie py-4 space-y-1",
					children: [navItems.map((item) => item.submenu ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setOpenSubmenu(openSubmenu === item.path ? null : item.path),
						className: "w-full flex items-center justify-between px-4 py-3 rounded-lg font-medium text-neutral-700 hover:bg-neutral-100 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
							className: `w-4 h-4 transition-transform ${openSubmenu === item.path ? "rotate-180" : ""}`,
							fill: "none",
							stroke: "currentColor",
							viewBox: "0 0 24 24",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								strokeLinecap: "round",
								strokeLinejoin: "round",
								strokeWidth: 2,
								d: "M19 9l-7 7-7-7"
							})
						})]
					}), openSubmenu === item.path && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pl-4 space-y-1 animate-fade-in",
						children: item.submenu.map((subitem) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
							to: subitem.path,
							className: ({ isActive }) => `block px-4 py-2.5 rounded-lg text-sm transition-colors ${isActive ? "text-senegal-green bg-senegal-green/10 font-medium" : "text-neutral-600 hover:bg-neutral-100"}`,
							children: subitem.label
						}, subitem.path))
					})] }, item.path) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
						to: item.path,
						className: ({ isActive }) => `block px-4 py-3 rounded-lg font-medium transition-colors ${isActive ? "text-senegal-green bg-senegal-green/10" : "text-neutral-700 hover:bg-neutral-100"}`,
						children: item.label
					}, item.path)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-4 border-t border-neutral-200 space-y-2 text-sm text-neutral-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 px-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 14 }),
								" ",
								commune.telephone
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 px-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 14 }),
								" ",
								commune.adresse
							]
						})]
					})]
				})
			})
		]
	})] });
}
//#endregion
//#region src/components/Footer.jsx
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "bg-neutral-800 text-neutral-300 mt-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "tricolor-bar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-green" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-yellow" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-red" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie py-12 md:py-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-20 h-20 rounded-full overflow-hidden flex-shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: asset("/images/logo-tanaff.jpg"),
										alt: "Logo Commune de Tanaff",
										className: "w-full h-full object-contain"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-white font-serif font-bold text-base",
									children: commune.nomComplet
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-neutral-400",
									children: "Hôtel de Ville, Sénégal"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm leading-relaxed text-neutral-400",
								children: "Site officiel de la mairie de Tanaff. Carrefour de la Moyenne-Casamance, l'administration communale au service du citoyen, pour une commune tournée vers le développement et les échanges transfrontaliers."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SenegalFlag, { className: "h-5 w-8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-senegal-yellow font-medium",
									children: "République du Sénégal"
								})]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-white font-semibold mb-4 text-sm uppercase tracking-wider",
							children: "Navigation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/",
									className: "flex items-center gap-2 hover:text-senegal-yellow transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " Accueil"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/commune",
									className: "flex items-center gap-2 hover:text-senegal-yellow transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " La Commune"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/services",
									className: "flex items-center gap-2 hover:text-senegal-yellow transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " Services Administratifs"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/actualites",
									className: "flex items-center gap-2 hover:text-senegal-yellow transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " Actualités"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/agenda",
									className: "flex items-center gap-2 hover:text-senegal-yellow transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " Agenda des événements"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/documents",
									className: "flex items-center gap-2 hover:text-senegal-yellow transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " Documents Officiels"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/contact",
									className: "flex items-center gap-2 hover:text-senegal-yellow transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " Contact"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/boite-a-idees",
									className: "flex items-center gap-2 text-senegal-yellow hover:text-white transition-colors font-medium",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { size: 12 }), " Boîte à Idées"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/demande-document",
									className: "flex items-center gap-2 text-senegal-yellow hover:text-white transition-colors font-medium",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " Demande en ligne"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/suivre-demande",
									className: "flex items-center gap-2 hover:text-senegal-yellow transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " Suivre ma demande"]
								}) })
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-white font-semibold mb-4 text-sm uppercase tracking-wider",
							children: "Services"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/services",
									className: "flex items-center gap-2 hover:text-senegal-yellow transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " État Civil"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/services",
									className: "flex items-center gap-2 hover:text-senegal-yellow transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " Urbanisme & Permis"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/services",
									className: "flex items-center gap-2 hover:text-senegal-yellow transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " Légalisation de documents"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/services",
									className: "flex items-center gap-2 hover:text-senegal-yellow transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " Certificat d'indigence"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/services",
									className: "flex items-center gap-2 hover:text-senegal-yellow transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 }), " Attestation de vie"]
								}) })
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-white font-semibold mb-4 text-sm uppercase tracking-wider",
							children: "Contact"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
										size: 16,
										className: "text-senegal-green mt-0.5 flex-shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: commune.adresse })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
										size: 16,
										className: "text-senegal-green mt-0.5 flex-shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: commune.telephone }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: commune.telephone2 })] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
										size: 16,
										className: "text-senegal-green mt-0.5 flex-shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "break-all",
										children: commune.email
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
										size: 16,
										className: "text-senegal-green mt-0.5 flex-shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-1",
										children: commune.horaires.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: h.heure.startsWith("Fermé") ? "text-neutral-500 italic" : "",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-neutral-300 font-medium",
													children: [h.jour, " :"]
												}),
												" ",
												h.heure
											]
										}, i))
									})]
								})
							]
						})] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-neutral-700",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-mairie py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-neutral-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" ",
						commune.nomComplet,
						". Tous droits réservés."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "République du Sénégal — Ministère de la Gouvernance Territoriale" })]
				})
			})
		]
	});
}
//#endregion
//#region src/components/Layout.jsx
function Layout({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-grow",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
//#region src/config/api.js
var API_URL = "http://localhost:5000";
async function apiRequest(endpoint, options = {}) {
	const url = `${API_URL}${endpoint}`;
	const config = {
		...options,
		headers: { ...options.headers }
	};
	if (!(options.body instanceof FormData)) config.headers["Content-Type"] = "application/json";
	try {
		console.log("🌐 Requête:", options.method || "GET", url);
		const response = await fetch(url, config);
		const contentType = response.headers.get("content-type");
		if (!contentType || !contentType.includes("application/json")) throw new Error(`Réponse non-JSON reçue: ${response.status} ${response.statusText}`);
		const data = await response.json();
		console.log("📥 Réponse:", data);
		if (!response.ok) throw new Error(data.error || `Erreur ${response.status}`);
		return data;
	} catch (error) {
		console.error("❌ Erreur API:", error.message);
		throw error;
	}
}
/**
* Créer une demande de document
*/
async function creerDemande(formData) {
	const url = `${API_URL}/api/demandes`;
	try {
		console.log("📤 Envoi vers:", url);
		const response = await fetch(url, {
			method: "POST",
			body: formData
		});
		const data = await response.json();
		console.log("📥 Réponse API:", data);
		if (!response.ok) throw new Error(data.error || `Erreur ${response.status}`);
		return data;
	} catch (error) {
		console.error("❌ Erreur création demande:", error);
		throw error;
	}
}
/**
* Récupérer une demande par numéro de suivi
*/
async function getDemandeParNumero(numero_suivi) {
	return apiRequest(`/api/demandes/${numero_suivi}`);
}
/**
* API helper avec méthodes HTTP et JWT token
*/
var api = {
	get: (endpoint) => {
		const token = localStorage.getItem("authToken");
		return apiRequest(endpoint, {
			method: "GET",
			headers: token ? { "Authorization": `Bearer ${token}` } : {}
		});
	},
	post: (endpoint, data) => {
		const token = localStorage.getItem("authToken");
		return apiRequest(endpoint, {
			method: "POST",
			body: JSON.stringify(data),
			headers: token ? { "Authorization": `Bearer ${token}` } : {}
		});
	},
	put: (endpoint, data) => {
		const token = localStorage.getItem("authToken");
		return apiRequest(endpoint, {
			method: "PUT",
			body: JSON.stringify(data),
			headers: token ? { "Authorization": `Bearer ${token}` } : {}
		});
	},
	delete: (endpoint) => {
		const token = localStorage.getItem("authToken");
		return apiRequest(endpoint, {
			method: "DELETE",
			headers: token ? { "Authorization": `Bearer ${token}` } : {}
		});
	}
};
//#endregion
//#region src/lib/supabase.js
var supabaseUrl = "https://xjrnodkztaggdetcfhqs.supabase.co".trim();
var supabaseAnonKey = "sb_publishable_TjuQwtyQ9OWUNvE63gQVUQ_64NC06Sq".trim();
var isSupabaseConfigured = Boolean(supabaseAnonKey);
var supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null;
//#endregion
//#region src/contexts/AuthContext.jsx
var ADMIN_PERMISSIONS = {
	gerer_demandes: true,
	gerer_documents: true,
	gerer_agents: true
};
function agentFromSupabaseUser(user) {
	return {
		id: user.id,
		nom_complet: user.user_metadata?.nom_complet || user.email,
		nom: user.user_metadata?.nom || user.email,
		email: user.email,
		role: "administrateur"
	};
}
var AuthContext = (0, import_react.createContext)();
function AuthProvider({ children }) {
	const [agent, setAgent] = (0, import_react.useState)(null);
	const [permissions, setPermissions] = (0, import_react.useState)({});
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [token, setToken] = (0, import_react.useState)(localStorage.getItem("authToken"));
	(0, import_react.useEffect)(() => {
		if (isSupabaseConfigured) {
			supabase.auth.getSession().then(({ data }) => {
				const session = data?.session;
				if (session?.user) {
					setToken(session.access_token);
					setAgent(agentFromSupabaseUser(session.user));
					setPermissions(ADMIN_PERMISSIONS);
				} else {
					setToken(null);
					setAgent(null);
					setPermissions({});
				}
				setLoading(false);
			});
			const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
				if (session?.user) {
					setToken(session.access_token);
					setAgent(agentFromSupabaseUser(session.user));
					setPermissions(ADMIN_PERMISSIONS);
				} else {
					setToken(null);
					setAgent(null);
					setPermissions({});
				}
			});
			return () => listener.subscription.unsubscribe();
		}
		const storedToken = localStorage.getItem("authToken");
		if (storedToken) {
			setToken(storedToken);
			verifyToken(storedToken);
		} else setLoading(false);
	}, []);
	const verifyToken = async (storedToken) => {
		if (storedToken?.startsWith("test-token-")) {
			setAgent({
				id: 1,
				nom_complet: "Administrateur Test",
				nom: "Admin Test",
				email: "admin@tanaff.sn",
				role: "administrateur"
			});
			setPermissions({
				gerer_demandes: true,
				gerer_documents: true,
				gerer_agents: true
			});
			setLoading(false);
			return;
		}
		try {
			const [verifyRes, permRes] = await Promise.all([api.get("/api/auth/verify"), api.get("/api/auth/permissions").catch(() => null)]);
			if (verifyRes) {
				setAgent(verifyRes.agent);
				if (permRes?.success) setPermissions(permRes.permissions);
			} else logout();
		} catch (err) {
			console.error("Erreur vérification token:", err);
			logout();
		} finally {
			setLoading(false);
		}
	};
	const loadPermissions = async () => {
		try {
			const response = await api.get("/api/auth/permissions");
			if (response.success) setPermissions(response.permissions);
		} catch (err) {
			console.error("Erreur chargement permissions:", err);
		}
	};
	const login = async (email, password) => {
		try {
			if (isSupabaseConfigured) {
				const { data, error } = await supabase.auth.signInWithPassword({
					email,
					password
				});
				if (error) throw new Error(error.message || "Identifiants incorrects");
				setToken(data.session.access_token);
				setAgent(agentFromSupabaseUser(data.user));
				setPermissions(ADMIN_PERMISSIONS);
				return { success: true };
			}
			if (email === "admin@tanaff.sn" && password === "admin123") {
				const fakeAgent = {
					id: 1,
					nom_complet: "Administrateur Test",
					nom: "Admin Test",
					email: "admin@tanaff.sn",
					role: "administrateur"
				};
				const fakeToken = "test-token-" + Date.now();
				localStorage.setItem("authToken", fakeToken);
				setToken(fakeToken);
				setAgent(fakeAgent);
				setPermissions({
					gerer_demandes: true,
					gerer_documents: true,
					gerer_agents: true
				});
				return { success: true };
			}
			const response = await fetch(`${API_URL}/api/auth/login`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					email,
					password
				})
			});
			if (!response.ok) {
				const data = await response.json();
				throw new Error(data.error || "Identifiants incorrects");
			}
			const data = await response.json();
			localStorage.setItem("authToken", data.token);
			setToken(data.token);
			setAgent(data.agent);
			await loadPermissions();
			return { success: true };
		} catch (error) {
			return {
				success: false,
				error: error.message
			};
		}
	};
	const logout = () => {
		if (isSupabaseConfigured) supabase.auth.signOut();
		localStorage.removeItem("authToken");
		setToken(null);
		setAgent(null);
		setPermissions({});
	};
	const hasPermission = (permission) => {
		return permissions[permission] === true;
	};
	const isAuthenticated = !!token && !!agent;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value: {
			agent,
			token,
			permissions,
			loading,
			isAuthenticated,
			hasPermission,
			login,
			logout
		},
		children
	});
}
function useAuth() {
	const context = (0, import_react.useContext)(AuthContext);
	if (!context) throw new Error("useAuth doit être utilisé dans AuthProvider");
	return context;
}
//#endregion
//#region src/components/ProtectedRoute.jsx
function ProtectedRoute({ children }) {
	const { isAuthenticated, loading } = useAuth();
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-gray-50 flex items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-senegal-green mx-auto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-gray-600",
				children: "Chargement..."
			})]
		})
	});
	if (!isAuthenticated) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		to: "/agent/login",
		replace: true
	});
	return children;
}
//#endregion
//#region src/components/Hero.jsx
var satelliteSlides = [
	{
		src: "/images/tanaff-sat-1.jpg",
		titre: "Commune de Tanaff — Vue 1"
	},
	{
		src: "/images/tanaff-sat-2.jpg",
		titre: "Commune de Tanaff — Vue 2"
	},
	{
		src: "/images/tanaff-sat-3.jpg",
		titre: "Commune de Tanaff — Vue 3"
	}
];
function Hero() {
	const [currentSlide, setCurrentSlide] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const timer = setInterval(() => {
			setCurrentSlide((prev) => (prev + 1) % satelliteSlides.length);
		}, 5e3);
		return () => clearInterval(timer);
	}, []);
	const prevSlide = () => {
		setCurrentSlide((prev) => (prev - 1 + satelliteSlides.length) % satelliteSlides.length);
	};
	const nextSlide = () => {
		setCurrentSlide((prev) => (prev + 1) % satelliteSlides.length);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative min-h-[560px] lg:min-h-[640px] flex items-center overflow-hidden bg-neutral-900",
		"aria-label": "Section principale - Bienvenue à Tanaff",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
						rel: "preload",
						as: "image",
						href: asset(satelliteSlides[0].src)
					}),
					satelliteSlides.map((slide, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: asset(slide.src),
						alt: slide.titre,
						loading: index === 0 ? "eager" : "lazy",
						decoding: index === 0 ? "sync" : "async",
						fetchPriority: index === 0 ? "high" : "low",
						className: `absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${index === currentSlide ? "opacity-100" : "opacity-0"}`,
						style: index !== 0 ? { willChange: "auto" } : {}
					}, slide.src)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 bg-gradient-to-r from-neutral-900/85 via-neutral-900/60 to-neutral-900/35",
						"aria-hidden": "true"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: prevSlide,
				"aria-label": "Image satellite précédente",
				className: "hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 text-white border border-white/20 items-center justify-center backdrop-blur-sm transition-colors",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 22 })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: nextSlide,
				"aria-label": "Image satellite suivante",
				className: "hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 text-white border border-white/20 items-center justify-center backdrop-blur-sm transition-colors",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 22 })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie relative z-10 py-20 md:py-28 sm:px-14 lg:px-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SenegalFlag, {
								className: "h-4 w-7",
								rounded: "rounded-sm"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white text-lg md:text-xl font-bold",
								children: "Bienvenue à Tanaff"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-white/85 text-base md:text-lg leading-relaxed mb-8 max-w-xl",
							children: "L'administration communale au service du citoyen. Accédez aux services administratifs, consultez les actualités et restez informé de la vie de votre commune."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/services",
								className: "btn-primary focus:outline-none focus:ring-2 focus:ring-senegal-yellow focus:ring-offset-2",
								"aria-label": "Découvrir les offres de services administratifs de la mairie",
								children: ["Offres de services", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									size: 18,
									"aria-hidden": "true"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/commune",
								className: "btn-secondary bg-white/10 text-white border-white/30 backdrop-blur-sm hover:bg-white hover:text-neutral-800 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2",
								"aria-label": "Découvrir l'histoire et les quartiers de la commune",
								children: "Découvrir la commune"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute bottom-5 left-0 right-0 z-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "container-mairie flex items-center justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 bg-black/45 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/15",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: prevSlide,
								"aria-label": "Vue précédente",
								className: "sm:hidden text-white/80 hover:text-white p-0.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 16 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1.5",
								children: satelliteSlides.map((slide, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setCurrentSlide(index);
									},
									"aria-label": `Afficher ${slide.titre}`,
									className: `h-2 rounded-full transition-all duration-300 ${index === currentSlide ? "w-6 bg-senegal-yellow" : "w-2 bg-white/50 hover:bg-white/80"}`
								}, slide.src))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: nextSlide,
								"aria-label": "Vue suivante",
								className: "sm:hidden text-white/80 hover:text-white p-0.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 16 })
							})
						]
					})
				})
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
	});
}
//#endregion
//#region src/components/QuickAccess.jsx
var quickAccessItems = [
	{
		icon: FileText,
		label: "État Civil",
		description: "Actes de naissance, mariage, décès, certificat de résidence",
		color: "senegal-green",
		to: "/services",
		cta: "Consulter"
	},
	{
		icon: BuildingComplex,
		label: "Urbanisme & Permis",
		description: "Permis de construire, lotissement, conformité",
		color: "senegal-red",
		to: "/services",
		cta: "Consulter"
	},
	{
		icon: Send,
		label: "Demande en ligne",
		description: "Légalisation, attestations, recensement, indigence — demandez vos documents administratifs directement en ligne",
		color: "senegal-yellow",
		to: "/demande-document",
		highlight: true,
		cta: "Faire une demande"
	},
	{
		icon: CalendarDays,
		label: "Agenda des événements",
		description: "Conseil municipal, cérémonies, campagnes citoyennes et rendez-vous de la commune",
		color: "neutral-600",
		to: "/agenda",
		cta: "Voir l'agenda"
	}
];
var colorClasses = {
	"senegal-green": "bg-senegal-green/10 text-senegal-green group-hover:bg-senegal-green group-hover:text-white",
	"senegal-red": "bg-senegal-red/10 text-senegal-red group-hover:bg-senegal-red group-hover:text-white",
	"senegal-yellow": "bg-senegal-yellow/10 text-amber-600 group-hover:bg-amber-500 group-hover:text-white",
	"neutral-600": "bg-neutral-600/10 text-neutral-600 group-hover:bg-neutral-600 group-hover:text-white"
};
var borderClasses = {
	"senegal-green": "border-senegal-green/30 hover:border-senegal-green",
	"senegal-red": "border-senegal-red/30 hover:border-senegal-red",
	"senegal-yellow": "border-amber-400/40 hover:border-amber-400",
	"neutral-600": "border-neutral-300 hover:border-neutral-600"
};
function QuickAccess() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section-padding bg-neutral-50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-mairie",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center mb-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title",
					children: "Accès rapide aux services"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "section-subtitle",
					children: "Retrouvez rapidement le service administratif dont vous avez besoin à la Mairie de Tanaff"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
				children: quickAccessItems.map((item, index) => {
					const Icon = item.icon;
					const cc = colorClasses[item.color];
					const bc = borderClasses[item.color];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: item.to,
						className: `group card p-8 border-2 hover:-translate-y-1 transition-all duration-300 ${bc} ${item.highlight ? "ring-2 ring-amber-400/60" : ""}`,
						children: [
							item.highlight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block px-3 py-1 bg-amber-400 text-neutral-900 text-xs font-bold rounded-full mb-3",
								children: "NOUVEAU"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 ${cc}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 28 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-serif font-bold text-neutral-800 mb-2",
								children: item.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-neutral-500 text-sm mb-4",
								children: item.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 text-sm font-medium text-senegal-green group-hover:gap-2 transition-all",
								children: [
									item.cta,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })
								]
							})
						]
					}, index);
				})
			})]
		})
	});
}
//#endregion
//#region src/components/LazyImage.jsx
function LazyImage({ src, alt, className = "", containerClassName = "", placeholderColor = "bg-neutral-200", priority = false }) {
	const imgRef = (0, import_react.useRef)(null);
	const [isLoaded, setIsLoaded] = (0, import_react.useState)(priority);
	const [hasError, setHasError] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setIsLoaded(true);
	}, [src]);
	const handleLoad = () => {
		setIsLoaded(true);
	};
	const handleError = () => {
		setHasError(true);
		setIsLoaded(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative overflow-hidden ${containerClassName}`,
		children: [!isLoaded && !priority && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 ${placeholderColor} animate-pulse` }), !hasError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			ref: imgRef,
			src: asset(src),
			alt,
			loading: priority ? "eager" : "lazy",
			decoding: priority ? "sync" : "async",
			fetchPriority: priority ? "high" : void 0,
			onLoad: handleLoad,
			onError: handleError,
			className: `${className} ${isLoaded || priority ? "opacity-100" : "opacity-0"} transition-opacity duration-200`
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `absolute inset-0 ${placeholderColor} flex items-center justify-center`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				className: "w-12 h-12 text-neutral-400",
				fill: "none",
				stroke: "currentColor",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					strokeLinecap: "round",
					strokeLinejoin: "round",
					strokeWidth: 2,
					d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
				})
			})
		})]
	});
}
//#endregion
//#region src/components/NewsCard.jsx
function NewsCard({ article, variant = "default" }) {
	if (variant === "featured") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: `/actualites/${article.id}`,
		className: "group block card overflow-hidden lg:flex hover:shadow-2xl transition-all duration-300 hover:-translate-y-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "lg:w-1/2 h-64 lg:h-auto overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyImage, {
				src: article.image,
				alt: article.titre,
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
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { size: 10 }), article.categorie]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-neutral-400 flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 10 }), article.date]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xl md:text-2xl font-serif font-bold text-neutral-800 mb-3 group-hover:text-senegal-green transition-colors",
					children: article.titre
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-neutral-600 leading-relaxed mb-4 line-clamp-3",
					children: article.extrait
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1 text-sm font-medium text-senegal-green group-hover:gap-2 transition-all",
					children: ["Lire la suite ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })]
				})
			]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: `/actualites/${article.id}`,
		className: "group card overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-48 overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyImage, {
				src: article.image,
				alt: article.titre,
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
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { size: 10 }), article.categorie]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-neutral-400 mb-2 flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 10 }), article.date]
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
					children: ["Lire la suite ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })]
				})
			]
		})]
	});
}
//#endregion
//#region src/data/agenda.js
var agendaEvents = [
	{
		id: 1,
		titre: "Session ordinaire du Conseil Municipal",
		date: "18 Décembre 2026",
		jour: "18",
		mois: "Déc",
		horaire: "09h30 - 13h00",
		lieu: "Hôtel de Ville, Quartier Mansacounda",
		categorie: "Gouvernance",
		description: "Examen du budget prévisionnel 2027, bilan des projets du Plan de Développement Communal (PDC) et questions citoyennes."
	},
	{
		id: 2,
		titre: "Journée citoyenne de salubrité et d'assainissement",
		date: "26 Décembre 2026",
		jour: "26",
		mois: "Déc",
		horaire: "08h00 - 12h30",
		lieu: "Quartiers Escale, Néma & Marché hebdomadaire",
		categorie: "Environnement",
		description: "Mobilisation générale des associations, GIE, ASC et habitants pour le nettoiement des artères principales et des caniveaux."
	},
	{
		id: 3,
		titre: "Campagne communale de recensement et d'état civil",
		date: "08 Janvier 2027",
		jour: "08",
		mois: "Jan",
		horaire: "08h30 - 16h30",
		lieu: "Mairie de Tanaff & Quartier Bading",
		categorie: "Services citoyens",
		description: "Permanence spéciale pour l'inscription au recensement des jeunes de 15 ans et plus, la délivrance d'extraits de naissance et les certificats de résidence."
	},
	{
		id: 4,
		titre: "Forum économique du Grand Lumo & filière anacarde",
		date: "17 Janvier 2027",
		jour: "17",
		mois: "Jan",
		horaire: "10h00 - 17h00",
		lieu: "Place du Grand Marché, Quartier Escale",
		categorie: "Économie & Commerce",
		description: "Rencontre entre producteurs, commerçants transfrontaliers et partenaires techniques autour de la commercialisation de l'anacarde et des produits locaux."
	},
	{
		id: 5,
		titre: "Tournoi inter-quartiers et journée culturelle de la jeunesse",
		date: "24 Janvier 2027",
		jour: "24",
		mois: "Jan",
		horaire: "15h00 - 19h00",
		lieu: "Stade municipal, Quartier Néma",
		categorie: "Jeunesse & Culture",
		description: "Compétitions sportives entre les ASC des cinq quartiers suivies d'animations culturelles mettant à l'honneur la diversité de Tanaff."
	},
	{
		id: 6,
		titre: "Comité local de santé et d'hygiène publique",
		date: "04 Février 2027",
		jour: "04",
		mois: "Fév",
		horaire: "09h00 - 12h30",
		lieu: "Poste de santé de Moricounda",
		categorie: "Santé",
		description: "Point d'étape sur les actions de prévention sanitaire, l'accès à l'eau potable et le projet de relèvement du poste de santé."
	}
];
//#endregion
//#region src/utils/publicContent.js
function readStorageArray(key) {
	try {
		const raw = localStorage.getItem(key);
		const parsed = raw ? JSON.parse(raw) : [];
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function getPublicNews() {
	return readStorageArray("actualites_publiques").filter((item) => item && item.visible !== false).map((item) => ({
		...item,
		image: item.image || "/images/tanaff-hero.jpg"
	}));
}
function normalizeEvent(evt) {
	let jour = evt.jour;
	let mois = evt.mois;
	let dateLabel = evt.date;
	if ((!jour || !mois) && evt.date) {
		const parsed = new Date(evt.date);
		if (!Number.isNaN(parsed.getTime())) {
			jour = jour || String(parsed.getDate()).padStart(2, "0");
			mois = mois || parsed.toLocaleDateString("fr-FR", { month: "short" }).replace(".", "").replace(/^./, (c) => c.toUpperCase());
			if (/^\d{4}-\d{2}-\d{2}$/.test(evt.date)) dateLabel = parsed.toLocaleDateString("fr-FR", {
				day: "2-digit",
				month: "long",
				year: "numeric"
			});
		}
	}
	return {
		...evt,
		jour: jour || "--",
		mois: mois || "",
		date: dateLabel || "",
		horaire: evt.horaire || evt.heure || "À confirmer",
		categorie: evt.categorie || evt.type || "Événement"
	};
}
function getPublicAgenda() {
	return [...readStorageArray("agenda_public").filter((item) => item && item.visible !== false).map(normalizeEvent), ...agendaEvents];
}
function getPublicDocuments() {
	return readStorageArray("documents_publics").filter((item) => item && item.visible !== false);
}
//#endregion
//#region src/services/supabaseContent.js
var STORAGE_BUCKET = "mairie-public";
function readLocal(key) {
	try {
		const raw = localStorage.getItem(key);
		const parsed = raw ? JSON.parse(raw) : [];
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function writeLocal(key, items) {
	localStorage.setItem(key, JSON.stringify(items));
}
function readFileAsDataUrl(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onloadend = () => resolve(reader.result);
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Erreur de lecture du fichier"));
		reader.readAsDataURL(file);
	});
}
/**
* Téléverse un fichier (image ou PDF) vers Supabase Storage si configuré,
* sinon le convertit en Data URL pour stockage local.
*/
async function uploadPublicFile(file, folder = "uploads") {
	if (!isSupabaseConfigured) return readFileAsDataUrl(file);
	const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
	const filePath = `${folder}/${Date.now()}-${safeName}`;
	const { error: uploadError } = await supabase.storage.from(STORAGE_BUCKET).upload(filePath, file, { upsert: false });
	if (uploadError) throw new Error(uploadError.message || "Erreur lors de l'upload du fichier");
	const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
	return data.publicUrl;
}
async function fetchPublicNews() {
	if (!isSupabaseConfigured) return getPublicNews();
	const { data, error } = await supabase.from("actualites").select("*").eq("visible", true).order("created_at", { ascending: false });
	if (error) {
		console.error("Erreur chargement actualités Supabase:", error);
		return getPublicNews();
	}
	return (data || []).map((item) => ({
		...item,
		image: item.image || "/images/tanaff-hero.jpg"
	}));
}
async function fetchAdminActualites() {
	if (!isSupabaseConfigured) return readLocal("actualites_publiques");
	const { data: { session } } = await supabase.auth.getSession();
	if (!session) throw new Error("Non authentifié. Veuillez vous connecter.");
	const { data, error } = await supabase.from("actualites").select("*").order("created_at", { ascending: false });
	if (error) throw new Error(error.message);
	return data || [];
}
async function saveActualite(payload, editingId = null) {
	const date = payload.date || (/* @__PURE__ */ new Date()).toLocaleDateString("fr-FR", {
		day: "2-digit",
		month: "long",
		year: "numeric"
	});
	if (!isSupabaseConfigured) {
		const current = readLocal("actualites_publiques");
		const entry = {
			...payload,
			id: editingId ?? Date.now(),
			date
		};
		const next = editingId ? current.map((a) => a.id === editingId ? entry : a) : [entry, ...current];
		writeLocal("actualites_publiques", next);
		return next;
	}
	const { data: { session } } = await supabase.auth.getSession();
	if (!session) throw new Error("Non authentifié. Veuillez vous connecter.");
	const record = {
		titre: payload.titre,
		extrait: payload.extrait,
		contenu: payload.contenu,
		categorie: payload.categorie,
		image: payload.image || "",
		date,
		visible: payload.visible !== false
	};
	if (editingId) {
		const { error } = await supabase.from("actualites").update(record).eq("id", editingId);
		if (error) throw new Error(error.message);
	} else {
		const { error } = await supabase.from("actualites").insert(record);
		if (error) throw new Error(error.message);
	}
	return fetchAdminActualites();
}
async function deleteActualite(id) {
	if (!isSupabaseConfigured) {
		const next = readLocal("actualites_publiques").filter((a) => a.id !== id);
		writeLocal("actualites_publiques", next);
		return next;
	}
	const { data: { session } } = await supabase.auth.getSession();
	if (!session) throw new Error("Non authentifié. Veuillez vous connecter.");
	const { error } = await supabase.from("actualites").delete().eq("id", id);
	if (error) throw new Error(error.message);
	return fetchAdminActualites();
}
async function toggleActualiteVisible(id, currentVisible) {
	if (!isSupabaseConfigured) {
		const next = readLocal("actualites_publiques").map((a) => a.id === id ? {
			...a,
			visible: !a.visible
		} : a);
		writeLocal("actualites_publiques", next);
		return next;
	}
	const { data: { session } } = await supabase.auth.getSession();
	if (!session) throw new Error("Non authentifié. Veuillez vous connecter.");
	const { error } = await supabase.from("actualites").update({ visible: !currentVisible }).eq("id", id);
	if (error) throw new Error(error.message);
	return fetchAdminActualites();
}
async function fetchPublicAgenda() {
	if (!isSupabaseConfigured) return getPublicAgenda();
	const { data, error } = await supabase.from("agenda").select("*").eq("visible", true).order("date", { ascending: true });
	if (error) {
		console.error("Erreur chargement agenda Supabase:", error);
		return getPublicAgenda();
	}
	const remoteEvents = (data || []).map(normalizeEvent);
	return [...remoteEvents, ...getPublicAgenda().filter((e) => !remoteEvents.some((r) => r.id === e.id))];
}
async function fetchAdminAgenda() {
	if (!isSupabaseConfigured) return readLocal("agenda_public");
	const { data: { session } } = await supabase.auth.getSession();
	if (!session) throw new Error("Non authentifié. Veuillez vous connecter.");
	const { data, error } = await supabase.from("agenda").select("*").order("created_at", { ascending: false });
	if (error) throw new Error(error.message);
	return data || [];
}
async function saveAgendaEvent(payload, editingId = null) {
	if (!isSupabaseConfigured) {
		const current = readLocal("agenda_public");
		const entry = {
			...payload,
			id: editingId ?? Date.now()
		};
		const next = editingId ? current.map((e) => e.id === editingId ? entry : e) : [entry, ...current];
		writeLocal("agenda_public", next);
		return next;
	}
	const { data: { session } } = await supabase.auth.getSession();
	if (!session) throw new Error("Non authentifié. Veuillez vous connecter.");
	const record = {
		titre: payload.titre,
		description: payload.description || "",
		date: payload.date,
		heure: payload.heure || "",
		lieu: payload.lieu,
		type: payload.type || "Événement",
		image: payload.image || "",
		visible: payload.visible !== false
	};
	if (editingId) {
		const { error } = await supabase.from("agenda").update(record).eq("id", editingId);
		if (error) throw new Error(error.message);
	} else {
		const { error } = await supabase.from("agenda").insert(record);
		if (error) throw new Error(error.message);
	}
	return fetchAdminAgenda();
}
async function deleteAgendaEvent(id) {
	if (!isSupabaseConfigured) {
		const next = readLocal("agenda_public").filter((e) => e.id !== id);
		writeLocal("agenda_public", next);
		return next;
	}
	const { data: { session } } = await supabase.auth.getSession();
	if (!session) throw new Error("Non authentifié. Veuillez vous connecter.");
	const { error } = await supabase.from("agenda").delete().eq("id", id);
	if (error) throw new Error(error.message);
	return fetchAdminAgenda();
}
async function toggleAgendaVisible(id, currentVisible) {
	if (!isSupabaseConfigured) {
		const next = readLocal("agenda_public").map((e) => e.id === id ? {
			...e,
			visible: !e.visible
		} : e);
		writeLocal("agenda_public", next);
		return next;
	}
	const { data: { session } } = await supabase.auth.getSession();
	if (!session) throw new Error("Non authentifié. Veuillez vous connecter.");
	const { error } = await supabase.from("agenda").update({ visible: !currentVisible }).eq("id", id);
	if (error) throw new Error(error.message);
	return fetchAdminAgenda();
}
async function fetchPublicDocuments() {
	if (!isSupabaseConfigured) return getPublicDocuments();
	const { data, error } = await supabase.from("documents").select("*").eq("visible", true).order("created_at", { ascending: false });
	if (error) {
		console.error("Erreur chargement documents Supabase:", error);
		return getPublicDocuments();
	}
	return (data || []).map((doc) => ({
		...doc,
		fichierNom: doc.fichier_nom || doc.fichierNom || "",
		dateAjout: doc.date_ajout || doc.dateAjout || ""
	}));
}
async function fetchAdminDocuments() {
	if (!isSupabaseConfigured) return readLocal("documents_publics");
	const { data: { session } } = await supabase.auth.getSession();
	if (!session) throw new Error("Non authentifié. Veuillez vous connecter.");
	const { data, error } = await supabase.from("documents").select("*").order("created_at", { ascending: false });
	if (error) throw new Error(error.message);
	return (data || []).map((doc) => ({
		...doc,
		fichierNom: doc.fichier_nom || "",
		dateAjout: doc.date_ajout || ""
	}));
}
async function saveDocument(payload, editingId = null) {
	const dateAjout = payload.dateAjout || (/* @__PURE__ */ new Date()).toLocaleDateString("fr-FR");
	if (!isSupabaseConfigured) {
		const current = readLocal("documents_publics");
		const entry = {
			...payload,
			id: editingId ?? Date.now(),
			dateAjout
		};
		const next = editingId ? current.map((d) => d.id === editingId ? entry : d) : [entry, ...current];
		writeLocal("documents_publics", next);
		return next;
	}
	const { data: { session } } = await supabase.auth.getSession();
	if (!session) throw new Error("Non authentifié. Veuillez vous connecter.");
	const record = {
		titre: payload.titre,
		description: payload.description || "",
		categorie: payload.categorie,
		fichier: payload.fichier,
		fichier_nom: payload.fichierNom || "",
		date_ajout: dateAjout,
		visible: payload.visible !== false
	};
	if (editingId) {
		const { error } = await supabase.from("documents").update(record).eq("id", editingId);
		if (error) throw new Error(error.message);
	} else {
		const { error } = await supabase.from("documents").insert(record);
		if (error) throw new Error(error.message);
	}
	return fetchAdminDocuments();
}
async function deleteDocument(id) {
	if (!isSupabaseConfigured) {
		const next = readLocal("documents_publics").filter((d) => d.id !== id);
		writeLocal("documents_publics", next);
		return next;
	}
	const { data: { session } } = await supabase.auth.getSession();
	if (!session) throw new Error("Non authentifié. Veuillez vous connecter.");
	const { error } = await supabase.from("documents").delete().eq("id", id);
	if (error) throw new Error(error.message);
	return fetchAdminDocuments();
}
async function toggleDocumentVisible(id, currentVisible) {
	if (!isSupabaseConfigured) {
		const next = readLocal("documents_publics").map((d) => d.id === id ? {
			...d,
			visible: !d.visible
		} : d);
		writeLocal("documents_publics", next);
		return next;
	}
	const { data: { session } } = await supabase.auth.getSession();
	if (!session) throw new Error("Non authentifié. Veuillez vous connecter.");
	const { error } = await supabase.from("documents").update({ visible: !currentVisible }).eq("id", id);
	if (error) throw new Error(error.message);
	return fetchAdminDocuments();
}
async function fetchPublicRealisations() {
	return [
		{
			id: 1,
			titre: "Bitumage de la Route Principale",
			description: "Réhabilitation et bitumage de 5 km de route reliant Tanaff au centre urbain, facilitant le transport des personnes et des marchandises.",
			categorie: "infrastructure",
			date: "Décembre 2023",
			lieu: "Axe Tanaff-Centre",
			beneficiaires: "Toute la population",
			statut: "termine",
			budget: 15e7,
			image: "/images/tanaff-sat-1.jpg"
		},
		{
			id: 2,
			titre: "Construction du Poste de Santé",
			description: "Mise en place d'un poste de santé moderne équipé avec personnel qualifié pour améliorer l'accès aux soins de santé primaires.",
			categorie: "sante",
			date: "Juin 2023",
			lieu: "Quartier Centre",
			beneficiaires: "15 000 habitants",
			statut: "termine",
			budget: 75e6,
			image: "/images/tanaff-sat-2.jpg"
		},
		{
			id: 3,
			titre: "Rénovation de l'École Primaire",
			description: "Réhabilitation complète de l'école primaire avec construction de nouvelles salles de classe, équipement en mobilier et fournitures scolaires.",
			categorie: "education",
			date: "Septembre 2023",
			lieu: "Tanaff Centre",
			beneficiaires: "800 élèves",
			statut: "termine",
			budget: 45e6,
			image: "/images/tanaff-sat-3.jpg"
		},
		{
			id: 4,
			titre: "Forage et Installation de Pompes",
			description: "Installation de 3 nouveaux forages équipés de pompes solaires pour améliorer l'accès à l'eau potable dans les quartiers périphériques.",
			categorie: "eau",
			date: "Mars 2024",
			lieu: "Quartiers Ouest et Sud",
			beneficiaires: "5 000 habitants",
			statut: "en_cours",
			budget: 3e7,
			image: "/images/tanaff-landscape.jpg"
		},
		{
			id: 5,
			titre: "Marché Municipal Moderne",
			description: "Construction d'un marché couvert moderne avec 150 étals, installations sanitaires et système de drainage pour dynamiser le commerce local.",
			categorie: "economie",
			date: "Prévu 2024",
			lieu: "Centre-ville",
			beneficiaires: "Commerçants et population",
			statut: "planifie",
			budget: 12e7,
			image: "/images/tanaff-market.jpg"
		}
	];
}
async function fetchPublicGalerie() {
	return [
		{
			id: 1,
			titre: "Cérémonies Officielles",
			description: "Moments forts des cérémonies et événements officiels de la commune",
			date: "2023-2024",
			photos: [
				{
					url: "/images/tanaff-mayor.jpg",
					legende: "Le Maire lors d'une cérémonie officielle"
				},
				{
					url: "/images/senegal-map-tanaff.jpg",
					legende: "Localisation de Tanaff"
				},
				{
					url: "/images/logo-tanaff.jpg",
					legende: "Logo de la commune"
				}
			]
		},
		{
			id: 2,
			titre: "Vues Aériennes",
			description: "Vue satellite et aérienne de la commune de Tanaff",
			date: "2024",
			photos: [
				{
					url: "/images/tanaff-sat-1.jpg",
					legende: "Vue aérienne - Zone Nord"
				},
				{
					url: "/images/tanaff-sat-2.jpg",
					legende: "Vue aérienne - Centre-ville"
				},
				{
					url: "/images/tanaff-sat-3.jpg",
					legende: "Vue aérienne - Zone Sud"
				}
			]
		},
		{
			id: 3,
			titre: "Patrimoine et Paysages",
			description: "Découvrez les beautés naturelles et le patrimoine de Tanaff",
			date: "2023-2024",
			photos: [
				{
					url: "/images/tanaff-landscape.jpg",
					legende: "Paysage de Tanaff"
				},
				{
					url: "/images/tanaff-market.jpg",
					legende: "Le marché traditionnel"
				},
				{
					url: "/images/culture.jpg",
					legende: "Événement culturel"
				}
			]
		}
	];
}
//#endregion
//#region src/pages/Accueil.jsx
var iconMap = {
	Users,
	Map,
	TreePalm,
	Home: House
};
function Accueil() {
	const [recentNews, setRecentNews] = (0, import_react.useState)(() => getPublicNews().slice(0, 3));
	const [upcomingEvents, setUpcomingEvents] = (0, import_react.useState)(() => getPublicAgenda().slice(0, 3));
	(0, import_react.useEffect)(() => {
		let active = true;
		Promise.all([fetchPublicNews(), fetchPublicAgenda()]).then(([newsList, eventsList]) => {
			if (!active) return;
			setRecentNews(newsList.slice(0, 3));
			setUpcomingEvents(eventsList.slice(0, 3));
		});
		return () => {
			active = false;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-senegal-green text-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie py-12 md:py-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8",
					children: commune.chiffres.map((chiffre, i) => {
						const Icon = iconMap[chiffre.icon] || Users;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center group cursor-default",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-16 h-16 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-3 group-hover:bg-white/20 transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										size: 28,
										className: "text-senegal-yellow"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-3xl md:text-4xl font-serif font-bold text-white mb-1",
									children: chiffre.value
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-white/70 uppercase tracking-wide",
									children: chiffre.label
								})
							]
						}, i);
					})
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickAccess, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-padding bg-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12 items-center",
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
									className: "text-senegal-yellow",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium text-senegal-green uppercase tracking-wider",
									children: "Mot du Maire"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "section-title",
								children: "Bienvenue sur le site officiel de notre commune"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "prose prose-neutral max-w-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-neutral-600 leading-relaxed mb-4",
									children: commune.maire.message.split("\n\n")[0]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-neutral-600 leading-relaxed mb-4",
									children: commune.maire.message.split("\n\n")[1]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/commune",
								className: "btn-secondary mt-4 focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2",
								"aria-label": "Lire le message complet du maire",
								children: ["Lire le message complet", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									size: 16,
									"aria-hidden": "true"
								})]
							})
						]
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-padding bg-neutral-50",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-mairie",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between mb-10 flex-wrap gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "section-title",
						children: "Actualités récentes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-subtitle mb-0",
						children: "Restez informé de la vie de la commune"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/actualites",
						className: "btn-secondary focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2",
						"aria-label": "Voir toutes les actualités de la commune",
						children: ["Toutes les actualités", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							size: 16,
							"aria-hidden": "true"
						})]
					})]
				}), recentNews.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
					role: "list",
					children: recentNews.map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "listitem",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsCard, { article })
					}, article.id))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-white rounded-2xl border border-neutral-200 p-10 text-center text-neutral-500",
					children: "Aucune actualité publiée pour le moment."
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-padding bg-white border-t border-neutral-100",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-mairie",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between mb-10 flex-wrap gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "section-title",
						children: "Agenda des événements"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-subtitle mb-0",
						children: "Les prochains rendez-vous de la commune de Tanaff"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/agenda",
						className: "btn-secondary focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2",
						"aria-label": "Voir tout l'agenda des événements",
						children: ["Tout l'agenda", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							size: 16,
							"aria-hidden": "true"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-3 gap-6",
					children: upcomingEvents.map((evt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/agenda",
						className: "card p-6 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-12 h-12 rounded-xl bg-senegal-green text-white flex flex-col items-center justify-center flex-shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-base font-bold leading-none",
										children: evt.jour
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] uppercase text-senegal-yellow",
										children: evt.mois
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2.5 py-1 rounded-full bg-senegal-green/10 text-senegal-green text-xs font-medium",
									children: evt.categorie
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-serif font-bold text-neutral-800 mb-2 group-hover:text-senegal-green transition-colors",
								children: evt.titre
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-neutral-500 line-clamp-2 mb-4",
								children: evt.description
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 border-t border-neutral-100 space-y-1.5 text-xs text-neutral-500",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
											size: 13,
											className: "text-senegal-green"
										}),
										" ",
										evt.date
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
											size: 13,
											className: "text-senegal-green"
										}),
										" ",
										evt.horaire
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
											size: 13,
											className: "text-senegal-green"
										}),
										" ",
										evt.lieu
									]
								})
							]
						})]
					}, evt.id))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-padding bg-neutral-50",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-3xl bg-gradient-to-br from-senegal-green via-senegal-green/90 to-emerald-800 p-8 flex flex-col gap-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute top-0 right-0 w-48 h-48 opacity-10",
							style: { background: "radial-gradient(circle, #FFD700 0%, transparent 70%)" }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-14 h-14 rounded-2xl bg-senegal-yellow/20 border border-senegal-yellow/30 flex items-center justify-center mb-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, {
										size: 30,
										className: "text-senegal-yellow"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-senegal-yellow text-xs font-semibold uppercase tracking-wider",
									children: "Démocratie participative"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl md:text-2xl font-serif font-bold text-white mt-1 mb-2",
									children: "Votre idée peut changer Tanaff !"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-white/70 text-sm mb-5",
									children: "Proposez vos idées pour améliorer la vie dans votre commune. Chaque suggestion est examinée par le conseil municipal."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/boite-a-idees",
									className: "inline-flex items-center gap-2 px-6 py-3 bg-senegal-yellow text-neutral-900 font-bold rounded-xl hover:bg-yellow-400 transition-all duration-200 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { size: 16 }), "Soumettre une idée"]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-800 to-neutral-900 p-8 flex flex-col gap-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute top-0 right-0 w-48 h-48 opacity-5",
							style: { background: "radial-gradient(circle, #ffffff 0%, transparent 70%)" }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
										size: 30,
										className: "text-white"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-neutral-400 text-xs font-semibold uppercase tracking-wider",
									children: "Transparence & Gouvernance"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl md:text-2xl font-serif font-bold text-white mt-1 mb-2",
									children: "Documents Officiels"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-neutral-400 text-sm mb-5",
									children: "Consultez les comptes-rendus du conseil municipal, les bulletins et le Plan de Développement Communal 2022-2026."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/documents",
									className: "inline-flex items-center gap-2 px-6 py-3 bg-white text-neutral-900 font-bold rounded-xl hover:bg-neutral-100 transition-all duration-200 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 16 }), "Accéder aux documents"]
								})
							]
						})]
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyImage, {
					src: "/images/tanaff-landscape.jpg",
					alt: "Village sénégalais de Tanaff - Casamance",
					className: "w-full h-full object-cover",
					containerClassName: "h-full"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 bg-senegal-green/85",
					"aria-hidden": "true"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-mairie relative z-10 py-16 md:py-20 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl md:text-4xl font-serif font-bold text-white mb-4",
						children: "Une question ? Besoin d'un service administratif ?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-white/80 text-lg mb-8 max-w-2xl mx-auto",
						children: "Les services de la mairie de Tanaff sont à votre disposition pour vous accompagner dans vos démarches administratives et commerciales."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row gap-4 justify-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/contact",
							className: "btn-primary bg-white text-senegal-green hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-senegal-green",
							"aria-label": "Contacter la mairie de Tanaff",
							children: ["Nous contacter", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								size: 18,
								"aria-hidden": "true"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/services",
							className: "btn-secondary bg-transparent text-white border-white/40 hover:bg-white hover:text-neutral-800 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-senegal-green",
							"aria-label": "Consulter les services administratifs disponibles",
							children: "Voir les services"
						})]
					})
				]
			})]
		})
	] });
}
//#endregion
//#region src/App.jsx
var LaCommune = (0, import_react.lazy)(() => __vitePreload(() => import("./LaCommune-Cxp-0z0G.js"), __vite__mapDeps([0,1,2,3])));
var Realisations = (0, import_react.lazy)(() => __vitePreload(() => import("./Realisations-ClQVX2vz.js"), __vite__mapDeps([4,2,1,3])));
var Galerie = (0, import_react.lazy)(() => __vitePreload(() => import("./Galerie-DW8h7sv9.js"), __vite__mapDeps([5,2,1,3])));
var Services = (0, import_react.lazy)(() => __vitePreload(() => import("./Services-X0Cy1WTY.js"), __vite__mapDeps([6,2,1,3])));
var Actualites = (0, import_react.lazy)(() => __vitePreload(() => import("./Actualites-B9uf8dpe.js"), __vite__mapDeps([7,2,1,3])));
var Agenda = (0, import_react.lazy)(() => __vitePreload(() => import("./Agenda-CxhgS44Q.js"), __vite__mapDeps([8,2,1,3])));
var Contact = (0, import_react.lazy)(() => __vitePreload(() => import("./Contact-t54Uyuqx.js"), __vite__mapDeps([9,2,1,3])));
var BoiteAIdees = (0, import_react.lazy)(() => __vitePreload(() => import("./BoiteAIdees-B9HSGhDM.js"), __vite__mapDeps([10,2,1,3])));
var Documents = (0, import_react.lazy)(() => __vitePreload(() => import("./Documents-BDG-LAZM.js"), __vite__mapDeps([11,2,1,3])));
var DemandeDocument = (0, import_react.lazy)(() => __vitePreload(() => import("./DemandeDocument-M85E3D32.js"), __vite__mapDeps([12,2,1,3])));
var SuivreDemande = (0, import_react.lazy)(() => __vitePreload(() => import("./SuivreDemande-DDdoMCHS.js"), __vite__mapDeps([13,2,1,3])));
var LoginAgent = (0, import_react.lazy)(() => __vitePreload(() => import("./LoginAgent-Bzw6H9Bv.js"), __vite__mapDeps([14,2,1,3])));
var AdminPanel = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminPanel-D6iwmYWL.js"), __vite__mapDeps([15,2,1,3,16])));
var AdminDashboard = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminDashboard-B9TrjLFS.js"), __vite__mapDeps([17,2,1,3,16])));
var AdminDocuments = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminDocuments-CyR_leed.js"), __vite__mapDeps([18,2,1,3,16])));
var AdminActualites = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminActualites-C9zpiWtl.js"), __vite__mapDeps([19,2,1,3,16])));
var AdminAgenda = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminAgenda-EapE2Ihn.js"), __vite__mapDeps([20,2,1,3,16])));
function PageLoader() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-[60vh] flex items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 border-2 border-senegal-green border-t-transparent rounded-full animate-spin" })
	});
}
function App() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollToTop, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
		fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageLoader, {}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Routes, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/agent/login",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginAgent, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/admin",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProtectedRoute, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminPanel, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/admin/dashboard",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProtectedRoute, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDashboard, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/admin/documents",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProtectedRoute, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDocuments, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/admin/actualites",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProtectedRoute, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminActualites, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/admin/agenda",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProtectedRoute, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminAgenda, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accueil, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/commune",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LaCommune, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/commune/realisations",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Realisations, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/commune/galerie",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Galerie, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/services",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Services, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/actualites",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Actualites, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/actualites/:id",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Actualites, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/agenda",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Agenda, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/contact",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/boite-a-idees",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoiteAIdees, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/documents",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Documents, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/demande-document",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemandeDocument, {}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {
				path: "/suivre-demande",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SuivreDemande, {}) })
			})
		] })
	})] });
}
//#endregion
//#region src/main.jsx
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.StrictMode, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrowserRouter, {
	basename: "/mairie/",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {})
}) }));
//#endregion
export { conseilMunicipal as A, useAuth as C, getDemandeParNumero as D, creerDemande as E, asset as O, LazyImage as S, api as T, toggleDocumentVisible as _, fetchAdminAgenda as a, getPublicDocuments as b, fetchPublicDocuments as c, fetchPublicRealisations as d, saveActualite as f, toggleAgendaVisible as g, toggleActualiteVisible as h, fetchAdminActualites as i, quartiers as j, commune as k, fetchPublicGalerie as l, saveDocument as m, deleteAgendaEvent as n, fetchAdminDocuments as o, saveAgendaEvent as p, deleteDocument as r, fetchPublicAgenda as s, deleteActualite as t, fetchPublicNews as u, uploadPublicFile as v, isSupabaseConfigured as w, getPublicNews as x, getPublicAgenda as y };
