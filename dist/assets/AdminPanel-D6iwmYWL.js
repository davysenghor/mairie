import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { H as FolderOpen, W as FileText, ot as Calendar, pt as require_react, w as Newspaper } from "./icons-gf4kY_jd.js";
import { r as Link, t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { C as useAuth, a as fetchAdminAgenda, i as fetchAdminActualites, o as fetchAdminDocuments } from "./index-VzPJvmtb.js";
import { t as AdminNavbar } from "./AdminNavbar-BNXO-zko.js";
//#region src/pages/AdminPanel.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function AdminPanel() {
	const { agent } = useAuth();
	const [activeTab, setActiveTab] = (0, import_react.useState)("demandes");
	const [demandes, setDemandes] = (0, import_react.useState)([]);
	const [actualites, setActualites] = (0, import_react.useState)([]);
	const [agenda, setAgenda] = (0, import_react.useState)([]);
	const [documents, setDocuments] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		chargerDonnees();
	}, []);
	const chargerDonnees = async () => {
		const demandesStockees = JSON.parse(localStorage.getItem("demandes") || "[]");
		setDemandes(demandesStockees);
		const [actuRes, agendaRes, docsRes] = await Promise.allSettled([
			fetchAdminActualites(),
			fetchAdminAgenda(),
			fetchAdminDocuments()
		]);
		if (actuRes.status === "fulfilled") setActualites(actuRes.value);
		if (agendaRes.status === "fulfilled") setAgenda(agendaRes.value);
		if (docsRes.status === "fulfilled") setDocuments(docsRes.value);
	};
	const tabs = [
		{
			id: "demandes",
			label: "Demandes",
			icon: FileText,
			count: demandes.length
		},
		{
			id: "actualites",
			label: "Actualités",
			icon: Newspaper,
			count: actualites.length
		},
		{
			id: "agenda",
			label: "Agenda",
			icon: Calendar,
			count: agenda.length
		},
		{
			id: "documents",
			label: "Documents",
			icon: FolderOpen,
			count: documents.length
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-gray-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminNavbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-white border-b border-gray-200",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex overflow-x-auto gap-1",
						children: tabs.map((tab) => {
							const Icon = tab.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab(tab.id),
								className: `flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-4 font-medium transition-colors relative whitespace-nowrap text-sm sm:text-base ${activeTab === tab.id ? "text-green-600 border-b-2 border-green-600" : "text-gray-600 hover:text-gray-900"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 18 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: tab.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `ml-1 px-2 py-0.5 text-xs rounded-full ${activeTab === tab.id ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`,
										children: tab.count
									})
								]
							}, tab.id);
						})
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
				children: [
					activeTab === "demandes" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemandesSection, {
						demandes,
						onReload: chargerDonnees
					}),
					activeTab === "actualites" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActualitesSection, {
						actualites,
						onReload: chargerDonnees
					}),
					activeTab === "agenda" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgendaSection, {
						agenda,
						onReload: chargerDonnees
					}),
					activeTab === "documents" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentsSection, {
						documents,
						onReload: chargerDonnees
					})
				]
			})
		]
	});
}
function DemandesSection({ demandes, onReload }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex items-center justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-2xl font-bold text-gray-900",
			children: "Demandes de documents"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/admin/dashboard",
			className: "px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700",
			children: "Voir le tableau de bord complet"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-white rounded-lg shadow p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-gray-600",
			children: [
				"Pour gérer les demandes en détail, utilisez le",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/admin/dashboard",
					className: "text-green-600 hover:underline font-medium",
					children: "tableau de bord des demandes"
				}),
				"."
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid grid-cols-1 md:grid-cols-3 gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-yellow-50 p-4 rounded-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-gray-600",
						children: "En attente"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold text-yellow-600",
						children: demandes.filter((d) => d.statut === "en_attente").length
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-blue-50 p-4 rounded-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-gray-600",
						children: "En traitement"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold text-blue-600",
						children: demandes.filter((d) => d.statut === "en_traitement").length
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-green-50 p-4 rounded-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-gray-600",
						children: "Prêtes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold text-green-600",
						children: demandes.filter((d) => d.statut === "pret").length
					})]
				})
			]
		})]
	})] });
}
function ActualitesSection({ actualites, onReload }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex items-center justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-2xl font-bold text-gray-900",
			children: "Gestion des Actualités"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/admin/actualites",
			className: "px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700",
			children: "Gérer les actualités"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-white rounded-lg shadow p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-gray-600 mb-4",
			children: [
				"Utilisez la page",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/admin/actualites",
					className: "text-green-600 hover:underline font-medium",
					children: "Gestion des actualités"
				}),
				" ",
				"pour ajouter, modifier ou supprimer des actualités."
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-gray-500",
			children: ["Total d'actualités : ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-bold",
				children: actualites.length
			})]
		})]
	})] });
}
function AgendaSection({ agenda, onReload }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex items-center justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-2xl font-bold text-gray-900",
			children: "Gestion de l'Agenda"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/admin/agenda",
			className: "px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700",
			children: "Gérer l'agenda"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-white rounded-lg shadow p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-gray-600 mb-4",
			children: [
				"Utilisez la page",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/admin/agenda",
					className: "text-green-600 hover:underline font-medium",
					children: "Gestion de l'agenda"
				}),
				" ",
				"pour ajouter, modifier ou supprimer des événements."
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-gray-500",
			children: ["Total d'événements : ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-bold",
				children: agenda.length
			})]
		})]
	})] });
}
function DocumentsSection({ documents, onReload }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex items-center justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-2xl font-bold text-gray-900",
			children: "Gestion des Documents"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/admin/documents",
			className: "px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700",
			children: "Gérer les documents"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-white rounded-lg shadow p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-gray-600 mb-4",
			children: [
				"Utilisez la page",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/admin/documents",
					className: "text-green-600 hover:underline font-medium",
					children: "Gestion des documents"
				}),
				" ",
				"pour ajouter, modifier ou supprimer des documents officiels."
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-gray-500",
			children: ["Total de documents : ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-bold",
				children: documents.length
			})]
		})]
	})] });
}
//#endregion
export { AdminPanel as default };
