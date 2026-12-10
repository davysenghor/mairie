import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { D as Menu, H as FolderOpen, W as FileText, a as User, i as Users, j as LogOut, n as X, ot as Calendar, pt as require_react, w as Newspaper } from "./icons-gf4kY_jd.js";
import { i as NavLink, t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { C as useAuth, O as asset, k as commune } from "./index-VzPJvmtb.js";
//#region src/components/AdminNavbar.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function AdminNavbar() {
	const { agent, logout } = useAuth();
	const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react.useState)(false);
	const menuItems = [
		{
			to: "/admin",
			icon: Users,
			label: "Accueil",
			end: true
		},
		{
			to: "/admin/dashboard",
			icon: FileText,
			label: "Demandes"
		},
		{
			to: "/admin/actualites",
			icon: Newspaper,
			label: "Actualités"
		},
		{
			to: "/admin/agenda",
			icon: Calendar,
			label: "Agenda"
		},
		{
			to: "/admin/documents",
			icon: FolderOpen,
			label: "Documents"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "bg-white shadow-md border-b border-gray-200 sticky top-0 z-50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex lg:hidden items-center justify-between h-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: asset("/images/logo-tanaff.jpg"),
						alt: "Logo",
						className: "w-10 h-10 rounded-full flex-shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-sm font-bold text-gray-900 truncate",
							children: "Commune de Tanaff"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-gray-500",
							children: "Admin"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: logout,
						className: "flex items-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm",
						title: "Déconnexion",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 16 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setMobileMenuOpen(!mobileMenuOpen),
						className: "flex items-center justify-center w-10 h-10 bg-senegal-green text-white rounded-lg hover:bg-green-700 transition-colors",
						"aria-label": "Menu",
						children: mobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 20 })
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hidden lg:flex items-center justify-between h-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: asset("/images/logo-tanaff.jpg"),
							alt: "Logo",
							className: "w-14 h-14 rounded-full"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-lg font-bold text-gray-900",
							children: commune.nomComplet
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-gray-500",
							children: "Espace Administration"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2",
						children: menuItems.map((item) => {
							const Icon = item.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NavLink, {
								to: item.to,
								end: item.end,
								className: ({ isActive }) => `flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isActive ? "bg-senegal-green text-white" : "text-gray-700 hover:bg-gray-100"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
							}, item.to);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
								size: 18,
								className: "text-gray-600"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-gray-900",
								children: agent?.nom_complet || "Agent"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-gray-500 capitalize",
								children: agent?.role?.replace("_", " ") || "Administrateur"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: logout,
							className: "flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Déconnexion" })]
						})]
					})
				]
			})]
		})
	}), mobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "lg:hidden bg-white border-b border-gray-200 shadow-lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 py-3 space-y-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 p-3 bg-gray-50 rounded-lg mb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
					size: 20,
					className: "text-gray-600"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-gray-900",
					children: agent?.nom_complet || "Agent"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-gray-500 capitalize",
					children: agent?.role?.replace("_", " ") || "Administrateur"
				})] })]
			}), menuItems.map((item) => {
				const Icon = item.icon;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NavLink, {
					to: item.to,
					end: item.end,
					onClick: () => setMobileMenuOpen(false),
					className: ({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? "bg-senegal-green text-white" : "text-gray-700 hover:bg-gray-100"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 20 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: item.label
					})]
				}, item.to);
			})]
		})
	})] });
}
//#endregion
export { AdminNavbar as t };
