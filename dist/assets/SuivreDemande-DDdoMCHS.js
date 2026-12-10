import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { A as Mail, C as Package, L as Info, Q as CircleCheckBig, S as Phone, X as CircleX, Y as Clock, pt as require_react, v as Search } from "./icons-gf4kY_jd.js";
import { t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { D as getDemandeParNumero } from "./index-VzPJvmtb.js";
//#region src/pages/SuivreDemande.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var STATUTS = {
	en_attente: {
		label: "En attente",
		icon: Clock,
		color: "text-yellow-600",
		bg: "bg-yellow-50",
		border: "border-yellow-200"
	},
	en_traitement: {
		label: "En traitement",
		icon: Package,
		color: "text-blue-600",
		bg: "bg-blue-50",
		border: "border-blue-200"
	},
	pret: {
		label: "Prêt au retrait",
		icon: CircleCheckBig,
		color: "text-green-600",
		bg: "bg-green-50",
		border: "border-green-200"
	},
	livre: {
		label: "Livré",
		icon: CircleCheckBig,
		color: "text-green-700",
		bg: "bg-green-100",
		border: "border-green-300"
	},
	annule: {
		label: "Annulé",
		icon: CircleX,
		color: "text-red-600",
		bg: "bg-red-50",
		border: "border-red-200"
	}
};
function SuivreDemande() {
	const [numeroSuivi, setNumeroSuivi] = (0, import_react.useState)("");
	const [demande, setDemande] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [erreur, setErreur] = (0, import_react.useState)("");
	const rechercherDemande = async (e) => {
		e.preventDefault();
		if (!numeroSuivi.trim()) {
			setErreur("Veuillez entrer un numéro de suivi");
			return;
		}
		setLoading(true);
		setErreur("");
		setDemande(null);
		try {
			const data = await getDemandeParNumero(numeroSuivi.trim());
			if (data.success) setDemande(data.data);
			else setErreur(data.error || "Demande non trouvée");
		} catch (error) {
			console.error("Erreur recherche:", error);
			setErreur("Impossible de trouver cette demande. Vérifiez le numéro de suivi.");
		} finally {
			setLoading(false);
		}
	};
	const statutInfo = demande ? STATUTS[demande.statut] : null;
	const StatutIcon = statutInfo ? statutInfo.icon : Clock;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-neutral-50 min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "relative h-48 md:h-56 flex items-center overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 z-0 bg-gradient-to-r from-senegal-green to-senegal-green/80" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-mairie relative z-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl md:text-4xl font-serif font-bold text-white",
					children: "Suivre ma demande"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-white/90 mt-2 text-lg",
					children: "Entrez votre numéro de suivi pour consulter l'état de votre demande"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "section-padding",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-mairie max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
						onSubmit: rechercherDemande,
						className: "mb-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white rounded-2xl shadow-lg border border-neutral-200 p-6 md:p-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-sm font-medium text-neutral-700 mb-3",
									children: "Numéro de suivi"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
											size: 20,
											className: "absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: numeroSuivi,
											onChange: (e) => setNumeroSuivi(e.target.value),
											placeholder: "Ex: TNF-2026-1234",
											className: "w-full pl-12 pr-4 py-4 border-2 border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent text-lg"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: loading,
										className: "btn-primary px-8 disabled:opacity-50 disabled:cursor-not-allowed",
										children: loading ? "Recherche..." : "Rechercher"
									})]
								}),
								erreur && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-red-600 text-sm mt-3 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 16 }), erreur]
								})
							]
						})
					}),
					demande && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "animate-fade-in space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `${statutInfo.bg} border-2 ${statutInfo.border} rounded-2xl p-8 text-center`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-20 h-20 rounded-full ${statutInfo.bg} border-2 ${statutInfo.border} flex items-center justify-center mx-auto mb-4`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatutIcon, {
											size: 40,
											className: statutInfo.color
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: `text-2xl font-serif font-bold ${statutInfo.color} mb-2`,
										children: statutInfo.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-neutral-600",
										children: ["Demande n° ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono font-bold",
											children: demande.numero_suivi
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-2xl shadow-lg border border-neutral-200 p-6 md:p-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xl font-serif font-bold text-neutral-800 mb-6",
										children: "Détails de la demande"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between py-3 border-b border-neutral-100",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-neutral-600",
													children: "Document demandé"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-neutral-800",
													children: demande.type_document
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between py-3 border-b border-neutral-100",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-neutral-600",
													children: "Date de demande"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium text-neutral-800",
													children: new Date(demande.date_demande).toLocaleDateString("fr-FR", {
														year: "numeric",
														month: "long",
														day: "numeric"
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between py-3 border-b border-neutral-100",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-neutral-600",
													children: "Montant"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-senegal-green text-lg",
													children: demande.montant === 0 ? "Gratuit" : `${demande.montant} FCFA`
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between py-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-neutral-600",
													children: "Paiement"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `font-medium px-3 py-1 rounded-full text-sm ${demande.paiement_statut === "paye" ? "bg-green-100 text-green-700" : demande.paiement_statut === "gratuit" ? "bg-blue-100 text-blue-700" : "bg-yellow-100 text-yellow-700"}`,
													children: demande.paiement_statut === "paye" ? "Payé" : demande.paiement_statut === "gratuit" ? "Gratuit" : "En attente"
												})]
											})
										]
									}),
									demande.notes_agent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											className: "font-semibold text-neutral-800 mb-2 flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
												size: 16,
												className: "text-blue-600"
											}), "Note de la mairie"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-neutral-700",
											children: demande.notes_agent
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-2xl shadow-lg border border-neutral-200 p-6 md:p-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xl font-serif font-bold text-neutral-800 mb-6",
									children: "Suivi de traitement"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative space-y-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-4 top-6 bottom-6 w-0.5 bg-neutral-200" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative flex items-start gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-8 h-8 rounded-full bg-senegal-green flex items-center justify-center flex-shrink-0 relative z-10",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
													size: 16,
													className: "text-white"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold text-neutral-800",
												children: "Demande créée"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-neutral-500",
												children: new Date(demande.date_demande).toLocaleDateString("fr-FR")
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative flex items-start gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 relative z-10 ${demande.statut === "en_attente" ? "bg-neutral-200" : "bg-senegal-green"}`,
												children: demande.statut === "en_attente" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
													size: 16,
													className: "text-neutral-400"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
													size: 16,
													className: "text-white"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: `font-semibold ${demande.statut === "en_attente" ? "text-neutral-400" : "text-neutral-800"}`,
												children: "En traitement"
											}), demande.date_traitement && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-neutral-500",
												children: new Date(demande.date_traitement).toLocaleDateString("fr-FR")
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative flex items-start gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 relative z-10 ${["pret", "livre"].includes(demande.statut) ? "bg-senegal-green" : "bg-neutral-200"}`,
												children: ["pret", "livre"].includes(demande.statut) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
													size: 16,
													className: "text-white"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
													size: 16,
													className: "text-neutral-400"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: `font-semibold ${["pret", "livre"].includes(demande.statut) ? "text-neutral-800" : "text-neutral-400"}`,
												children: "Prêt au retrait"
											}), demande.statut === "pret" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-green-600 font-medium",
												children: "Vous pouvez venir retirer votre document"
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative flex items-start gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 relative z-10 ${demande.statut === "livre" ? "bg-senegal-green" : "bg-neutral-200"}`,
												children: demande.statut === "livre" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
													size: 16,
													className: "text-white"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
													size: 16,
													className: "text-neutral-400"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: `font-semibold ${demande.statut === "livre" ? "text-neutral-800" : "text-neutral-400"}`,
												children: "Document retiré"
											}), demande.date_livraison && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-neutral-500",
												children: new Date(demande.date_livraison).toLocaleDateString("fr-FR")
											})] })]
										})
									]
								})]
							}),
							demande.statut === "pret" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-gradient-to-r from-senegal-green to-emerald-600 rounded-2xl p-8 text-white text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
										size: 64,
										className: "mx-auto mb-4"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-2xl font-serif font-bold mb-3",
										children: "Votre document est prêt !"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-white/90 mb-6 max-w-lg mx-auto",
										children: "Vous pouvez venir le retirer à la mairie aux horaires d'ouverture. N'oubliez pas votre numéro de suivi et une pièce d'identité."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white/10 backdrop-blur-sm rounded-xl p-4 max-w-md mx-auto",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm mb-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Horaires :" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm",
												children: "Lundi - Vendredi : 08h00 - 13h00 / 15h00 - 17h00"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm",
												children: "Samedi : Fermé (jour non ouvrable)"
											})
										]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 p-6 bg-white border border-neutral-200 rounded-xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-semibold text-neutral-800 mb-3 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
									size: 18,
									className: "text-senegal-green"
								}), "Besoin d'aide ?"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-neutral-600 mb-3",
								children: "Si vous avez des questions sur votre demande, contactez-nous :"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row gap-4 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "tel:+221339941015",
									className: "flex items-center gap-2 text-senegal-green hover:underline",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 16 }), "+221 33 994 10 15"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "mailto:contact@mairie-tanaff.sn",
									className: "flex items-center gap-2 text-senegal-green hover:underline",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 16 }), "contact@mairie-tanaff.sn"]
								})]
							})
						]
					})
				]
			})
		})]
	});
}
//#endregion
export { SuivreDemande as default };
