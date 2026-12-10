import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { $ as CircleAlert, A as Mail, M as LogIn, N as Lock, ft as ArrowLeft, h as Shield, pt as require_react } from "./icons-gf4kY_jd.js";
import { l as useNavigate, r as Link, t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { C as useAuth, O as asset, k as commune, w as isSupabaseConfigured } from "./index-VzPJvmtb.js";
//#region src/pages/LoginAgent.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function LoginAgent() {
	const navigate = useNavigate();
	const { login } = useAuth();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
		setLoading(true);
		try {
			const result = await login(email, password);
			if (result.success) navigate("/admin");
			else setError(result.error || "Identifiants incorrects");
		} catch (err) {
			setError("Erreur lors de la connexion");
			console.error(err);
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-gradient-to-br from-green-600 via-green-700 to-green-800 relative overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-0 opacity-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative min-h-screen flex items-center justify-center p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "inline-flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-colors font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 20 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Retour à l'accueil" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-3xl shadow-2xl overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-gradient-to-br from-green-600 to-green-700 px-8 py-10 text-white text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "inline-flex items-center justify-center mb-6",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-white/20 rounded-full blur-xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: asset("/images/logo-tanaff.jpg"),
												alt: "Logo Tanaff",
												className: "relative w-28 h-28 rounded-full border-4 border-white shadow-xl object-cover"
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-2xl font-bold mb-2",
										children: "Espace Administration"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-green-50 text-sm font-medium",
										children: commune.nomComplet
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 flex items-center justify-center gap-2 text-green-100 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Connexion sécurisée" })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSubmit,
									className: "space-y-5",
									children: [
										error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
												size: 20,
												className: "text-red-600 flex-shrink-0 mt-0.5"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-red-800 text-sm font-medium",
												children: "Erreur de connexion"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-red-600 text-xs mt-1",
												children: error
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-sm font-semibold text-gray-700 mb-2",
											children: "Adresse email"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute left-4 top-1/2 -translate-y-1/2 text-gray-400",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 20 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "email",
												value: email,
												onChange: (e) => setEmail(e.target.value),
												placeholder: "votre.email@tanaff.sn",
												required: true,
												disabled: loading,
												className: "w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all disabled:bg-gray-50 disabled:cursor-not-allowed text-gray-800 placeholder:text-gray-400"
											})]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-sm font-semibold text-gray-700 mb-2",
											children: "Mot de passe"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute left-4 top-1/2 -translate-y-1/2 text-gray-400",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 20 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "password",
												value: password,
												onChange: (e) => setPassword(e.target.value),
												placeholder: "••••••••••",
												required: true,
												disabled: loading,
												className: "w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all disabled:bg-gray-50 disabled:cursor-not-allowed text-gray-800"
											})]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: loading,
											className: "w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-6",
											children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Connexion en cours..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { size: 20 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Se connecter" })] })
										})
									]
								}), !isSupabaseConfigured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-bold text-blue-800 mb-2 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block w-2 h-2 bg-blue-500 rounded-full" }), "Accès de test"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-blue-700",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium",
													children: "Email:"
												}),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
													className: "bg-white px-2 py-0.5 rounded text-blue-900 font-mono",
													children: "admin@tanaff.sn"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-blue-700",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium",
													children: "Mot de passe:"
												}),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
													className: "bg-white px-2 py-0.5 rounded text-blue-900 font-mono",
													children: "admin123"
												})
											]
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-gray-50 px-8 py-5 border-t border-gray-200 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-gray-600",
									children: "Besoin d'aide ? Contactez le service technique"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-gray-500 mt-1",
									children: "📞 +221 33 994 10 15 • 📧 contact@mairie-tanaff.sn"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-white/80 text-sm flex items-center justify-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Connexion cryptée SSL/TLS • Vos données sont protégées" })]
						})
					})
				]
			})
		})]
	});
}
//#endregion
export { LoginAgent as default };
