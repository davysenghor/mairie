import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { A as Mail, E as MessageSquare, S as Phone, T as Navigation, Y as Clock, Z as CircleCheck, _ as Send, a as User, k as MapPin, pt as require_react } from "./icons-gf4kY_jd.js";
import { t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { O as asset, k as commune } from "./index-VzPJvmtb.js";
//#region src/components/ContactForm.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function ContactForm() {
	const [formData, setFormData] = (0, import_react.useState)({
		nom: "",
		email: "",
		telephone: "",
		sujet: "",
		message: ""
	});
	const [submitted, setSubmitted] = (0, import_react.useState)(false);
	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		});
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		setSubmitted(true);
		setTimeout(() => {
			setSubmitted(false);
			setFormData({
				nom: "",
				email: "",
				telephone: "",
				sujet: "",
				message: ""
			});
		}, 4e3);
	};
	if (submitted) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "card p-8 text-center animate-fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-16 h-16 rounded-full bg-senegal-green/10 flex items-center justify-center mx-auto mb-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
					size: 32,
					className: "text-senegal-green"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-xl font-serif font-bold text-neutral-800 mb-2",
				children: "Message envoyé !"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-neutral-500 text-sm",
				children: "Votre message a bien été reçu. Les services de la mairie vous répondront dans les meilleurs délais."
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: handleSubmit,
		className: "card p-6 md:p-8 space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-sm font-medium text-neutral-700 mb-1.5",
					children: "Nom complet *"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
						size: 18,
						className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						name: "nom",
						required: true,
						value: formData.nom,
						onChange: handleChange,
						className: "w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-300 focus:border-senegal-green focus:ring-2 focus:ring-senegal-green/20 outline-none transition-all text-sm",
						placeholder: "Votre nom et prénom"
					})]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-sm font-medium text-neutral-700 mb-1.5",
					children: "Téléphone"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
						size: 18,
						className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "tel",
						name: "telephone",
						value: formData.telephone,
						onChange: handleChange,
						className: "w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-300 focus:border-senegal-green focus:ring-2 focus:ring-senegal-green/20 outline-none transition-all text-sm",
						placeholder: "+221 ..."
					})]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-sm font-medium text-neutral-700 mb-1.5",
					children: "Email *"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
						size: 18,
						className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "email",
						name: "email",
						required: true,
						value: formData.email,
						onChange: handleChange,
						className: "w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-300 focus:border-senegal-green focus:ring-2 focus:ring-senegal-green/20 outline-none transition-all text-sm",
						placeholder: "votre.email@exemple.sn"
					})]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-sm font-medium text-neutral-700 mb-1.5",
					children: "Sujet *"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					name: "sujet",
					required: true,
					value: formData.sujet,
					onChange: handleChange,
					className: "w-full px-4 py-2.5 rounded-lg border border-neutral-300 focus:border-senegal-green focus:ring-2 focus:ring-senegal-green/20 outline-none transition-all text-sm",
					placeholder: "Objet de votre demande"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "block text-sm font-medium text-neutral-700 mb-1.5",
				children: "Message *"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
					size: 18,
					className: "absolute left-3 top-3.5 text-neutral-400"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					name: "message",
					required: true,
					rows: 5,
					value: formData.message,
					onChange: handleChange,
					className: "w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-300 focus:border-senegal-green focus:ring-2 focus:ring-senegal-green/20 outline-none transition-all text-sm resize-none",
					placeholder: "Décrivez votre demande..."
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "submit",
				className: "btn-primary w-full sm:w-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 18 }), "Envoyer le message"]
			})
		]
	});
}
//#endregion
//#region src/pages/Contact.jsx
function Contact() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-neutral-50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative h-56 md:h-64 flex items-center overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 z-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: asset("/images/tanaff-landscape.jpg"),
						alt: "Contact Mairie de Tanaff",
						className: "w-full h-full object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-900/50" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-mairie relative z-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl md:text-5xl font-serif font-bold text-white",
						children: "Contact & Localisation"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-white/80 mt-2 text-lg",
						children: "Entrez en relation avec la mairie de Tanaff"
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
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "section-title",
							children: "Coordonnées de la mairie"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-subtitle",
							children: "N'hésitez pas à nous contacter pour toute demande"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "card p-6 flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-xl bg-senegal-green/10 flex items-center justify-center flex-shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
											size: 24,
											className: "text-senegal-green"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-serif font-bold text-neutral-800 mb-1",
											children: "Adresse"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-neutral-600",
											children: commune.adresse
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm text-neutral-600",
											children: [
												commune.codePostal,
												", ",
												commune.region
											]
										})
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "card p-6 flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-xl bg-senegal-green/10 flex items-center justify-center flex-shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
											size: 24,
											className: "text-senegal-green"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-serif font-bold text-neutral-800 mb-1",
											children: "Téléphone"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-neutral-600",
											children: commune.telephone
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-neutral-600",
											children: commune.telephone2
										})
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "card p-6 flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-xl bg-senegal-green/10 flex items-center justify-center flex-shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
											size: 24,
											className: "text-senegal-green"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-serif font-bold text-neutral-800 mb-1",
										children: "Email"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-neutral-600 break-all",
										children: commune.email
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "card p-6 flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-xl bg-senegal-green/10 flex items-center justify-center flex-shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
											size: 24,
											className: "text-senegal-green"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-grow",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-serif font-bold text-neutral-800 mb-2",
											children: "Horaires d'ouverture"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-2",
											children: commune.horaires.map((horaire, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-sm border-b border-neutral-100 pb-2 last:border-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-neutral-600 font-medium",
													children: horaire.jour
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `${horaire.heure.startsWith("Fermé") ? "text-senegal-red font-medium" : "text-neutral-500"}`,
													children: horaire.heure
												})]
											}, i))
										})]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 card overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-senegal-green/5 p-8 flex flex-col items-center justify-center text-center min-h-[260px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, {
										size: 48,
										className: "text-senegal-green/40 mb-3"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-serif font-bold text-neutral-700 mb-1",
										children: "Carte de localisation"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-neutral-400 max-w-xs",
										children: [
											commune.adresse,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											commune.region,
											", Sénégal"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://www.google.com/maps/search/Tanaff+S%C3%A9n%C3%A9gal",
										target: "_blank",
										rel: "noopener noreferrer",
										className: "btn-secondary mt-4 text-sm",
										children: "Ouvrir dans Google Maps"
									})
								]
							})
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "section-title",
							children: "Envoyez-nous un message"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-subtitle",
							children: "Remplissez le formulaire ci-dessous, nous vous répondrons rapidement"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactForm, {})
					] })]
				})
			})
		})]
	});
}
//#endregion
export { Contact as default };
