import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { pt as require_react } from "./icons-gf4kY_jd.js";
import { t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { C as useAuth, T as api, k as commune } from "./index-VzPJvmtb.js";
import { t as AdminNavbar } from "./AdminNavbar-BNXO-zko.js";
//#region src/pages/AdminDashboard.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function AdminDashboard() {
	const { agent, hasPermission } = useAuth();
	const [demandes, setDemandes] = (0, import_react.useState)([]);
	const [filtreStatut, setFiltreStatut] = (0, import_react.useState)("tous");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [selectedDemande, setSelectedDemande] = (0, import_react.useState)(null);
	const [showDetails, setShowDetails] = (0, import_react.useState)(false);
	const statuts = [
		{
			value: "tous",
			label: "Toutes",
			color: "bg-gray-100"
		},
		{
			value: "en_attente",
			label: "En attente",
			color: "bg-yellow-100 text-yellow-800"
		},
		{
			value: "en_traitement",
			label: "En cours",
			color: "bg-blue-100 text-blue-800"
		},
		{
			value: "pret",
			label: "Prêt",
			color: "bg-green-100 text-green-800"
		},
		{
			value: "livre",
			label: "Récupéré",
			color: "bg-purple-100 text-purple-800"
		},
		{
			value: "annule",
			label: "Annulé",
			color: "bg-red-100 text-red-800"
		}
	];
	(0, import_react.useEffect)(() => {
		chargerDemandes();
	}, []);
	const chargerDemandes = async () => {
		try {
			setLoading(true);
			console.log("🔄 Chargement des demandes...");
			console.log("🔑 Token présent:", !!localStorage.getItem("authToken"));
			const response = await api.get("/api/demandes/admin/all");
			console.log("📊 Réponse complète:", response);
			const demandesData = response.data || [];
			console.log("📈 Demandes extraites:", demandesData);
			console.log("📈 Nombre:", demandesData.length);
			setDemandes(demandesData);
			setError("");
		} catch (err) {
			console.error("❌ Erreur:", err);
			setError("Erreur lors du chargement: " + err.message);
		} finally {
			setLoading(false);
		}
	};
	const changerStatut = async (demandeId, nouveauStatut) => {
		try {
			await api.put(`/api/demandes/${demandeId}/statut`, { statut: nouveauStatut });
			await chargerDemandes();
			if (selectedDemande?.id === demandeId) setSelectedDemande({
				...selectedDemande,
				statut: nouveauStatut
			});
		} catch (err) {
			console.error("Erreur changement statut:", err);
			alert("Erreur lors du changement de statut");
		}
	};
	const demandesFiltrees = demandes.filter((d) => filtreStatut === "tous" || d.statut === filtreStatut);
	const getStatutColor = (statut) => {
		return statuts.find((s) => s.value === statut)?.color || "bg-gray-100";
	};
	const formaterDate = (date) => {
		return new Date(date).toLocaleDateString("fr-FR", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit"
		});
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-gray-50 flex items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-gray-600",
				children: "Chargement des demandes..."
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-gray-50 flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminNavbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 py-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-6 sm:mb-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-2xl sm:text-3xl font-bold text-gray-900",
								children: "Tableau de bord - Demandes"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm sm:text-base text-gray-600",
								children: [
									"Connecté: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: agent?.nom
									}),
									agent?.role && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full",
										children: agent.role
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-8",
							children: statuts.filter((s) => s.value !== "tous").map((statut) => {
								const count = demandes.filter((d) => d.statut === statut.value).length;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white rounded-lg shadow p-4 sm:p-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `inline-block px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${statut.color} mb-2`,
										children: statut.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-2xl sm:text-3xl font-bold text-gray-900",
										children: count
									})]
								}, statut.value);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-white rounded-lg shadow mb-4 sm:mb-6 p-3 sm:p-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-gray-700 text-sm sm:text-base",
									children: "Filtrer par statut:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: statuts.map((statut) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => setFiltreStatut(statut.value),
										className: `px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-sm font-medium transition-colors ${filtreStatut === statut.value ? "bg-green-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`,
										children: [
											statut.label,
											" (",
											demandes.filter((d) => statut.value === "tous" || d.statut === statut.value).length,
											")"
										]
									}, statut.value))
								})]
							})
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6",
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden lg:block bg-white rounded-lg shadow overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "min-w-full divide-y divide-gray-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "bg-gray-50",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase",
											children: "N° Suivi"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase",
											children: "Demandeur"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase",
											children: "Type"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase",
											children: "Date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase",
											children: "Statut"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase",
											children: "Montant"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase",
											children: "Actions"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "bg-white divide-y divide-gray-200",
									children: demandesFiltrees.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										colSpan: "7",
										className: "px-6 py-8 text-center text-gray-500",
										children: "Aucune demande trouvée"
									}) }) : demandesFiltrees.map((demande) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-gray-50",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-6 py-4 whitespace-nowrap",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono text-sm font-medium text-gray-900",
													children: demande.numero_suivi
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "px-6 py-4 whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm font-medium text-gray-900",
													children: demande.nom_complet
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm text-gray-500",
													children: demande.telephone
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-6 py-4 whitespace-nowrap text-sm",
												children: demande.type_document
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-6 py-4 whitespace-nowrap text-sm text-gray-500",
												children: formaterDate(demande.date_demande)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-6 py-4 whitespace-nowrap",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													value: demande.statut,
													onChange: (e) => changerStatut(demande.id, e.target.value),
													className: `px-3 py-1 rounded-full text-xs font-medium ${getStatutColor(demande.statut)} border-0 cursor-pointer`,
													children: statuts.filter((s) => s.value !== "tous").map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: s.value,
														children: s.label
													}, s.value))
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900",
												children: [demande.montant, " FCFA"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-6 py-4 whitespace-nowrap text-sm",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													onClick: () => {
														setSelectedDemande(demande);
														setShowDetails(true);
													},
													className: "text-green-600 hover:text-green-900 font-medium",
													children: "Voir détails"
												})
											})
										]
									}, demande.id))
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:hidden space-y-4",
							children: demandesFiltrees.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-white rounded-lg shadow p-6 text-center text-gray-500",
								children: "Aucune demande trouvée"
							}) : demandesFiltrees.map((demande) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-lg shadow p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between items-start mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-mono text-sm font-semibold text-gray-900 mb-1",
													children: demande.numero_suivi
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-medium text-gray-900 truncate",
													children: demande.nom_complet
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-gray-500",
													children: demande.telephone
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: demande.statut,
											onChange: (e) => changerStatut(demande.id, e.target.value),
											className: `px-2 py-1 rounded-full text-xs font-medium ${getStatutColor(demande.statut)} border-0 cursor-pointer ml-2 flex-shrink-0`,
											children: statuts.filter((s) => s.value !== "tous").map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: s.value,
												children: s.label
											}, s.value))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2 mb-3 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-gray-500",
													children: "Type:"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium text-gray-900",
													children: demande.type_document
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-gray-500",
													children: "Montant:"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold text-green-600",
													children: [demande.montant, " FCFA"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-gray-500",
													children: "Date:"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-gray-700 text-xs",
													children: formaterDate(demande.date_demande)
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => {
											setSelectedDemande(demande);
											setShowDetails(true);
										},
										className: "w-full py-2 px-4 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors",
										children: "Voir les détails"
									})
								]
							}, demande.id))
						})
					]
				})
			}),
			showDetails && selectedDemande && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between items-start mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-bold text-gray-900",
								children: "Détails de la demande"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowDetails(false),
								className: "text-gray-400 hover:text-gray-600",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									className: "w-6 h-6",
									fill: "none",
									stroke: "currentColor",
									viewBox: "0 0 24 24",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										strokeLinecap: "round",
										strokeLinejoin: "round",
										strokeWidth: 2,
										d: "M6 18L18 6M6 6l12 12"
									})
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-medium text-gray-700 mb-2",
									children: "Informations générales"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-gray-50 rounded p-4 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "N° Suivi:"
											}),
											" ",
											selectedDemande.numero_suivi
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "Type:"
											}),
											" ",
											selectedDemande.type_document
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "Date:"
											}),
											" ",
											formaterDate(selectedDemande.date_demande)
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: "Statut:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `ml-2 px-2 py-1 rounded text-sm ${getStatutColor(selectedDemande.statut)}`,
											children: statuts.find((s) => s.value === selectedDemande.statut)?.label
										})] })
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-medium text-gray-700 mb-2",
									children: "Demandeur"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-gray-50 rounded p-4 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "Nom complet:"
											}),
											" ",
											selectedDemande.nom_complet
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "Téléphone:"
											}),
											" ",
											selectedDemande.telephone
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "Email:"
											}),
											" ",
											selectedDemande.email
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "Adresse:"
											}),
											" ",
											selectedDemande.adresse || "Non renseigné"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "Quartier:"
											}),
											" ",
											selectedDemande.quartier
										] })
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-medium text-gray-700 mb-2",
									children: "Paiement"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-gray-50 rounded p-4 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "Montant:"
											}),
											" ",
											selectedDemande.montant,
											" FCFA"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: "Mode:"
										}), " Espèces (au retrait)"] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "Statut:"
											}),
											" ",
											selectedDemande.paiement_statut === "paye" ? "✓ Payé" : "En attente"
										] })
									]
								})] }),
								selectedDemande.motif && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-medium text-gray-700 mb-2",
									children: "Motif"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-gray-50 rounded p-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: selectedDemande.motif })
								})] }),
								(() => {
									if (!selectedDemande.pieces_jointes) {
										console.log("📄 Pas de pieces_jointes");
										return null;
									}
									let fichiers = [];
									try {
										if (Array.isArray(selectedDemande.pieces_jointes)) fichiers = selectedDemande.pieces_jointes;
										else if (typeof selectedDemande.pieces_jointes === "string") fichiers = JSON.parse(selectedDemande.pieces_jointes);
										else if (typeof selectedDemande.pieces_jointes === "object") fichiers = selectedDemande.pieces_jointes;
										console.log("📄 Fichiers trouvés:", fichiers.length);
										if (!Array.isArray(fichiers) || fichiers.length === 0) return null;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "font-medium text-gray-700 mb-2 flex items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
													className: "w-5 h-5 text-green-600",
													fill: "none",
													stroke: "currentColor",
													viewBox: "0 0 24 24",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
														strokeLinecap: "round",
														strokeLinejoin: "round",
														strokeWidth: 2,
														d: "M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
													})
												}),
												"Documents fournis (",
												fichiers.length,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "bg-gray-50 rounded p-4 space-y-2",
											children: fichiers.map((fichier, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between p-3 bg-white rounded border border-gray-200 hover:border-green-300 hover:shadow-sm transition-all",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3 flex-1 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-10 h-10 bg-green-100 rounded flex items-center justify-center flex-shrink-0",
														children: fichier.type?.includes("pdf") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
															className: "w-6 h-6 text-red-600",
															fill: "currentColor",
															viewBox: "0 0 20 20",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" })
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
															className: "w-6 h-6 text-blue-600",
															fill: "currentColor",
															viewBox: "0 0 20 20",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
																fillRule: "evenodd",
																d: "M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z",
																clipRule: "evenodd"
															})
														})
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex-1 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-sm font-medium text-gray-900 truncate",
															title: fichier.nom,
															children: fichier.nom
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-xs text-gray-500",
															children: [((fichier.taille || 0) / 1024).toFixed(1), " KB"]
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: `http://localhost:5000${fichier.chemin}`,
													target: "_blank",
													rel: "noopener noreferrer",
													className: "ml-3 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded hover:bg-green-700 flex items-center gap-2 transition-colors flex-shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
														className: "w-4 h-4",
														fill: "none",
														stroke: "currentColor",
														viewBox: "0 0 24 24",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
															strokeLinecap: "round",
															strokeLinejoin: "round",
															strokeWidth: 2,
															d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
														})
													}), "Télécharger"]
												})]
											}, index))
										})] });
									} catch (e) {
										console.error("❌ Erreur parsing pieces_jointes:", e);
										return null;
									}
								})()
							]
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "bg-white border-t border-gray-200 py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-center text-sm text-gray-500",
						children: [
							"© 2024 ",
							commune.nomComplet,
							" • Dashboard Admin"
						]
					})
				})
			})
		]
	});
}
//#endregion
export { AdminDashboard as default };
