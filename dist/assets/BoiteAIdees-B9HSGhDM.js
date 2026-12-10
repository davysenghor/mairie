import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { $ as CircleAlert, B as Heart, E as MessageSquare, F as Leaf, P as Lightbulb, Q as CircleCheckBig, _ as Send, c as TreePalm, i as Users, pt as require_react, r as Wrench, rt as ChevronDown, t as Zap, ut as BookOpen } from "./icons-gf4kY_jd.js";
import { t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
//#region src/pages/BoiteAIdees.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var categories = [
	{
		value: "",
		label: "-- Choisissez un thème --",
		icon: null
	},
	{
		value: "voirie",
		label: "Voirie & Infrastructures",
		icon: Wrench
	},
	{
		value: "education",
		label: "Éducation & Jeunesse",
		icon: BookOpen
	},
	{
		value: "environnement",
		label: "Environnement & Propreté",
		icon: Leaf
	},
	{
		value: "sante",
		label: "Santé & Hygiène",
		icon: Heart
	},
	{
		value: "social",
		label: "Action Sociale",
		icon: Users
	},
	{
		value: "sport",
		label: "Sports & Loisirs",
		icon: Zap
	},
	{
		value: "agriculture",
		label: "Agriculture & Économie locale",
		icon: TreePalm
	},
	{
		value: "autre",
		label: "Autre suggestion",
		icon: MessageSquare
	}
];
var ideeExemples = [
	{
		emoji: "💡",
		texte: "Installer des lampadaires solaires au quartier Bading"
	},
	{
		emoji: "🌳",
		texte: "Créer un espace vert et de détente au centre-ville"
	},
	{
		emoji: "📚",
		texte: "Organiser des cours du soir pour les adultes"
	},
	{
		emoji: "🚿",
		texte: "Améliorer l'accès à l'eau potable à Moricounda"
	},
	{
		emoji: "♻️",
		texte: "Mettre en place un programme de collecte des déchets"
	},
	{
		emoji: "⚽",
		texte: "Rénover le stade municipal de Néma"
	}
];
function BoiteAIdees() {
	const [form, setForm] = (0, import_react.useState)({
		prenom: "",
		nom: "",
		email: "",
		telephone: "",
		quartier: "",
		categorie: "",
		titre: "",
		message: "",
		anonyme: false
	});
	const [submitted, setSubmitted] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [loading, setLoading] = (0, import_react.useState)(false);
	const quartiers = [
		"Néma",
		"Moricounda",
		"Escale",
		"Mansacounda",
		"Bading",
		"Hors commune"
	];
	const validate = () => {
		const newErrors = {};
		if (!form.anonyme && !form.prenom.trim()) newErrors.prenom = "Le prénom est requis";
		if (!form.anonyme && !form.nom.trim()) newErrors.nom = "Le nom est requis";
		if (!form.anonyme && !form.email.trim()) newErrors.email = "L'email est requis";
		if (!form.anonyme && form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Email invalide";
		if (!form.categorie) newErrors.categorie = "Choisissez un thème";
		if (!form.message.trim()) newErrors.message = "Votre idée est requise";
		if (form.message.trim().length < 20) newErrors.message = "Décrivez votre idée en au moins 20 caractères";
		return newErrors;
	};
	const handleChange = (e) => {
		const { name, value, type, checked } = e.target;
		setForm((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value
		}));
		if (errors[name]) setErrors((prev) => ({
			...prev,
			[name]: ""
		}));
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		const newErrors = validate();
		if (Object.keys(newErrors).length > 0) {
			setErrors(newErrors);
			return;
		}
		setLoading(false);
		setSubmitted(true);
	};
	const handleReset = () => {
		setForm({
			prenom: "",
			nom: "",
			email: "",
			telephone: "",
			quartier: "",
			categorie: "",
			titre: "",
			message: "",
			anonyme: false
		});
		setErrors({});
		setSubmitted(false);
	};
	if (submitted) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-neutral-50 min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative h-64 md:h-72 flex items-center overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 z-0 bg-gradient-to-br from-senegal-green to-senegal-green/80" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 z-0 opacity-10",
					style: { backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-mairie relative z-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl md:text-5xl font-serif font-bold text-white",
						children: "Boîte à Idées"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-white/80 mt-2 text-lg",
						children: "Votre voix compte pour Tanaff"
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
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-mairie py-20 flex flex-col items-center text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-24 h-24 rounded-full bg-senegal-green/10 flex items-center justify-center mb-6 animate-bounce-slow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
						size: 48,
						className: "text-senegal-green"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-serif font-bold text-neutral-800 mb-4",
					children: "Merci pour votre contribution ! 🎉"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-neutral-500 text-lg max-w-xl mb-2",
					children: "Votre idée a bien été transmise à la mairie de Tanaff. Elle sera examinée lors de la prochaine réunion du conseil municipal."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-neutral-400 text-sm mb-8",
					children: [
						"Vous recevrez une réponse par email dans un délai de ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "15 jours ouvrables" }),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-senegal-green/5 border border-senegal-green/20 rounded-2xl p-6 max-w-md mb-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-neutral-600 leading-relaxed",
						children: [
							"📋 Votre suggestion sera traitée conformément aux procédures de la commune. Les meilleures idées peuvent être intégrées dans le ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Plan de Développement Communal" }),
							"."
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: handleReset,
					className: "btn-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { size: 18 }), "Soumettre une autre idée"]
				})
			]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-neutral-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative h-80 md:h-96 flex items-center overflow-visible pt-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 z-0 bg-gradient-to-br from-senegal-green to-senegal-green/80" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 z-0 opacity-10",
						style: { backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-4 left-1/2 transform -translate-x-1/2 z-30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-32 h-32",
								style: { animation: "bounceSlow 3s ease-in-out infinite" },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute w-28 h-28 bg-gradient-to-br from-red-500 via-red-600 to-red-800 shadow-2xl",
										style: {
											clipPath: "polygon(50% 0%, 10% 90%, 90% 90%)",
											transform: "rotate(-15deg)",
											transformOrigin: "center bottom",
											filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.5))",
											animation: "wiggle 2.5s ease-in-out infinite"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-6 left-6 w-8 h-8 bg-white/30 rounded-full blur-md" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute bottom-6 left-2 right-2 h-5 bg-white rounded-full shadow-xl",
										style: {
											transform: "rotate(-15deg)",
											boxShadow: "0 4px 10px rgba(0,0,0,0.3), inset 0 2px 4px rgba(0,0,0,0.1)"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute -top-2 right-4 w-10 h-10 bg-white rounded-full shadow-2xl",
										style: {
											animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
											boxShadow: "0 6px 20px rgba(0,0,0,0.4), 0 0 20px rgba(255,255,255,0.8)"
										}
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-white drop-shadow-lg",
									children: "🎄 Joyeuses Fêtes 🎄"
								})
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container-mairie relative z-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-full bg-white/20 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, {
										size: 22,
										className: "text-senegal-yellow"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-senegal-yellow text-sm font-medium uppercase tracking-wider",
									children: "Participation citoyenne"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-3xl md:text-5xl font-serif font-bold text-white",
								children: "Boîte à Idées"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-white/80 mt-2 text-lg",
								children: "Proposez vos idées pour améliorer la vie à Tanaff"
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
				className: "bg-senegal-yellow/10 border-b border-senegal-yellow/30",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-mairie py-3 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
						size: 18,
						className: "text-senegal-yellow flex-shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-neutral-700",
						children: "Chaque idée soumise est lue et étudiée par le conseil municipal. Les meilleures suggestions sont intégrées dans le Plan de Développement Communal."
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie py-12 md:py-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-3 gap-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-1 space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium text-senegal-green uppercase tracking-wider mb-2 block",
									children: "Inspirations"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-2xl font-serif font-bold text-neutral-800 mb-1",
									children: "Exemples d'idées"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-neutral-500 text-sm",
									children: "Voici des exemples de suggestions qui ont été soumises par des habitants :"
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: ideeExemples.map((idee, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setForm((prev) => ({
										...prev,
										message: idee.texte
									})),
									className: "w-full text-left p-4 rounded-xl bg-white border border-neutral-200 hover:border-senegal-green/40 hover:bg-senegal-green/5 transition-all duration-200 group",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-lg mr-2",
										children: idee.emoji
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-neutral-600 group-hover:text-senegal-green transition-colors",
										children: idee.texte
									})]
								}, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-2xl border border-neutral-200 p-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-serif font-bold text-neutral-800 mb-4 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-6 h-6 rounded-full bg-senegal-green text-white text-xs flex items-center justify-center font-bold",
										children: "?"
									}), "Comment ça marche ?"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "space-y-3 text-sm text-neutral-600",
									children: [
										"Remplissez le formulaire avec votre idée",
										"Votre suggestion est transmise à la mairie",
										"Le conseil municipal l'examine lors de sa séance",
										"Vous recevez une réponse dans 15 jours ouvrables"
									].map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-5 h-5 rounded-full bg-senegal-green/10 text-senegal-green text-xs flex items-center justify-center font-bold flex-shrink-0 mt-0.5",
											children: i + 1
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step })]
									}, i))
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white rounded-2xl shadow-sm border border-neutral-200 p-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-2xl font-serif font-bold text-neutral-800 mb-6 flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-senegal-green/10 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
										size: 20,
										className: "text-senegal-green"
									})
								}), "Soumettez votre idée"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSubmit,
								className: "space-y-6",
								noValidate: true,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 p-4 rounded-xl bg-neutral-50 border border-neutral-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											id: "anonyme",
											name: "anonyme",
											checked: form.anonyme,
											onChange: handleChange,
											className: "w-4 h-4 accent-senegal-green cursor-pointer"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											htmlFor: "anonyme",
											className: "text-sm text-neutral-600 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-neutral-800",
												children: "Soumettre anonymement"
											}), " — Vos coordonnées ne seront pas collectées"]
										})]
									}),
									!form.anonyme && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-semibold text-neutral-700 uppercase tracking-wide",
												children: "Vos coordonnées"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 md:grid-cols-2 gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "block text-sm font-medium text-neutral-700 mb-1",
														htmlFor: "prenom",
														children: ["Prénom ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-red-500",
															children: "*"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														id: "prenom",
														name: "prenom",
														type: "text",
														value: form.prenom,
														onChange: handleChange,
														placeholder: "Votre prénom",
														className: `w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-senegal-green/30 ${errors.prenom ? "border-red-400 bg-red-50" : "border-neutral-200 focus:border-senegal-green"}`
													}),
													errors.prenom && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-red-500 text-xs mt-1 flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 12 }), errors.prenom]
													})
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "block text-sm font-medium text-neutral-700 mb-1",
														htmlFor: "nom",
														children: ["Nom ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-red-500",
															children: "*"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														id: "nom",
														name: "nom",
														type: "text",
														value: form.nom,
														onChange: handleChange,
														placeholder: "Votre nom de famille",
														className: `w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-senegal-green/30 ${errors.nom ? "border-red-400 bg-red-50" : "border-neutral-200 focus:border-senegal-green"}`
													}),
													errors.nom && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-red-500 text-xs mt-1 flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 12 }), errors.nom]
													})
												] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 md:grid-cols-2 gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "block text-sm font-medium text-neutral-700 mb-1",
														htmlFor: "email",
														children: ["Email ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-red-500",
															children: "*"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														id: "email",
														name: "email",
														type: "email",
														value: form.email,
														onChange: handleChange,
														placeholder: "votre@email.com",
														className: `w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-senegal-green/30 ${errors.email ? "border-red-400 bg-red-50" : "border-neutral-200 focus:border-senegal-green"}`
													}),
													errors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-red-500 text-xs mt-1 flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 12 }), errors.email]
													})
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block text-sm font-medium text-neutral-700 mb-1",
													htmlFor: "telephone",
													children: ["Téléphone ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-neutral-400 font-normal",
														children: "(optionnel)"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													id: "telephone",
													name: "telephone",
													type: "tel",
													value: form.telephone,
													onChange: handleChange,
													placeholder: "+221 77 000 00 00",
													className: "w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-senegal-green/30 focus:border-senegal-green transition-colors"
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block text-sm font-medium text-neutral-700 mb-1",
												htmlFor: "quartier",
												children: ["Votre quartier ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-neutral-400 font-normal",
													children: "(optionnel)"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													id: "quartier",
													name: "quartier",
													value: form.quartier,
													onChange: handleChange,
													className: "w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-senegal-green/30 focus:border-senegal-green transition-colors appearance-none bg-white",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "",
														children: "-- Sélectionnez votre quartier --"
													}), quartiers.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: q,
														children: q
													}, q))]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
													size: 16,
													className: "absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
												})]
											})] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-semibold text-neutral-700 uppercase tracking-wide",
												children: "Votre idée"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block text-sm font-medium text-neutral-700 mb-1",
													htmlFor: "categorie",
													children: ["Thème concerné ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-red-500",
														children: "*"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
														id: "categorie",
														name: "categorie",
														value: form.categorie,
														onChange: handleChange,
														className: `w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-senegal-green/30 transition-colors appearance-none bg-white ${errors.categorie ? "border-red-400 bg-red-50" : "border-neutral-200 focus:border-senegal-green"}`,
														children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: c.value,
															children: c.label
														}, c.value))
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
														size: 16,
														className: "absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
													})]
												}),
												errors.categorie && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-red-500 text-xs mt-1 flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 12 }), errors.categorie]
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block text-sm font-medium text-neutral-700 mb-1",
												htmlFor: "titre",
												children: ["Titre de l'idée ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-neutral-400 font-normal",
													children: "(optionnel)"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "titre",
												name: "titre",
												type: "text",
												value: form.titre,
												onChange: handleChange,
												placeholder: "Résumez votre idée en quelques mots...",
												maxLength: 80,
												className: "w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-senegal-green/30 focus:border-senegal-green transition-colors"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block text-sm font-medium text-neutral-700 mb-1",
													htmlFor: "message",
													children: ["Décrivez votre idée ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-red-500",
														children: "*"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													id: "message",
													name: "message",
													value: form.message,
													onChange: handleChange,
													rows: 6,
													placeholder: "Décrivez votre idée en détail. Plus vous êtes précis, plus il sera facile de l'évaluer et de la mettre en œuvre...",
													className: `w-full px-4 py-3 rounded-xl border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-senegal-green/30 transition-colors ${errors.message ? "border-red-400 bg-red-50" : "border-neutral-200 focus:border-senegal-green"}`
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between mt-1",
													children: [errors.message ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-red-500 text-xs flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 12 }), errors.message]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `text-xs ml-auto ${form.message.length < 20 ? "text-neutral-400" : "text-senegal-green"}`,
														children: [form.message.length, " caractères"]
													})]
												})
											] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: loading,
										id: "submit-boite-idees",
										className: "btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed",
										children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" }), "Envoi en cours..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 18 }), "Soumettre mon idée"] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-400 text-center",
										children: "Vos données personnelles sont traitées conformément à la loi sénégalaise n°2008-12 sur la protection des données personnelles."
									})
								]
							})]
						})
					})]
				})
			})
		]
	});
}
//#endregion
export { BoiteAIdees as default };
