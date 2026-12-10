import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { $ as CircleAlert, G as Eye, K as EyeOff, R as Image, Y as Clock, k as MapPin, l as Trash, n as X, ot as Calendar, p as SquarePen, pt as require_react, x as Plus, y as Save } from "./icons-gf4kY_jd.js";
import { t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { a as fetchAdminAgenda, g as toggleAgendaVisible, n as deleteAgendaEvent, p as saveAgendaEvent, v as uploadPublicFile } from "./index-VzPJvmtb.js";
import { t as AdminNavbar } from "./AdminNavbar-BNXO-zko.js";
//#region src/pages/AdminAgenda.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function AdminAgenda() {
	const [evenements, setEvenements] = (0, import_react.useState)([]);
	const [showModal, setShowModal] = (0, import_react.useState)(false);
	const [editingEvent, setEditingEvent] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [success, setSuccess] = (0, import_react.useState)("");
	const [formData, setFormData] = (0, import_react.useState)({
		titre: "",
		description: "",
		date: "",
		heure: "",
		lieu: "",
		type: "Événement",
		image: "",
		visible: true
	});
	const typesEvenement = [
		"Événement",
		"Réunion",
		"Conseil Municipal",
		"Cérémonie",
		"Fête",
		"Marché",
		"Formation",
		"Consultation publique"
	];
	(0, import_react.useEffect)(() => {
		chargerEvenements();
	}, []);
	const chargerEvenements = async () => {
		try {
			const items = await fetchAdminAgenda();
			setEvenements(items);
		} catch (err) {
			setError(err.message || "Erreur lors du chargement de l'agenda");
		}
	};
	const handleInputChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value
		}));
	};
	const handleImageUpload = async (e) => {
		const file = e.target.files[0];
		if (file) {
			if (file.size > 5242880) {
				setError("L'image est trop volumineuse (max 5 MB)");
				return;
			}
			try {
				const url = await uploadPublicFile(file, "agenda");
				setFormData((prev) => ({
					...prev,
					image: url
				}));
				setError("");
			} catch (err) {
				setError(err.message || "Erreur lors de l'upload de l'image");
			}
		}
	};
	const ouvrirModal = (event = null) => {
		if (event) {
			setEditingEvent(event);
			setFormData({
				titre: event.titre,
				description: event.description,
				date: event.date,
				heure: event.heure || "",
				lieu: event.lieu,
				type: event.type,
				image: event.image || "",
				visible: event.visible !== false
			});
		} else {
			setEditingEvent(null);
			setFormData({
				titre: "",
				description: "",
				date: "",
				heure: "",
				lieu: "",
				type: "Événement",
				image: "",
				visible: true
			});
		}
		setShowModal(true);
		setError("");
		setSuccess("");
	};
	const fermerModal = () => {
		setShowModal(false);
		setEditingEvent(null);
		setError("");
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!formData.titre || !formData.date || !formData.lieu) {
			setError("Veuillez remplir tous les champs obligatoires");
			return;
		}
		try {
			const updated = await saveAgendaEvent(formData, editingEvent?.id ?? null);
			setEvenements(updated);
			setSuccess(editingEvent ? "Événement modifié avec succès !" : "Événement ajouté avec succès !");
			setTimeout(() => {
				fermerModal();
				setSuccess("");
			}, 1e3);
		} catch (err) {
			setError(err.message || "Erreur lors de l'enregistrement");
		}
	};
	const supprimerEvenement = async (id) => {
		if (confirm("Êtes-vous sûr de vouloir supprimer cet événement ?")) try {
			const updated = await deleteAgendaEvent(id);
			setEvenements(updated);
			setSuccess("Événement supprimé");
			setTimeout(() => setSuccess(""), 3e3);
		} catch (err) {
			setError(err.message || "Erreur lors de la suppression");
		}
	};
	const toggleVisible = async (id) => {
		const item = evenements.find((e) => e.id === id);
		if (!item) return;
		try {
			const updated = await toggleAgendaVisible(id, item.visible !== false);
			setEvenements(updated);
		} catch (err) {
			setError(err.message || "Erreur lors de la mise à jour");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-gray-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminNavbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 sm:mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl sm:text-3xl font-bold text-gray-900",
							children: "Gestion de l'Agenda"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 sm:mt-2 text-sm sm:text-base text-gray-600",
							children: "Ajoutez et gérez les événements visibles sur le site public"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => ouvrirModal(),
							className: "flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors shadow-lg hover:shadow-xl whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 20 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm sm:text-base",
								children: "Nouvel événement"
							})]
						})]
					}),
					success && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded-r-lg",
						children: success
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white rounded-lg shadow-md overflow-hidden",
						children: evenements.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-12 text-center text-gray-500",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
									size: 48,
									className: "mx-auto mb-4 text-gray-300"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg font-medium mb-2",
									children: "Aucun événement"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm",
									children: "Cliquez sur \"Nouvel événement\" pour commencer"
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-gray-200",
							children: evenements.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 sm:p-6 hover:bg-gray-50 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "lg:hidden",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-3 mb-3",
											children: [event.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex-shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: event.image,
													alt: event.titre,
													className: "w-20 h-20 object-cover rounded-lg shadow-sm"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "text-base font-bold text-gray-900 mb-1 line-clamp-2",
													children: event.titre
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2 mb-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800",
														children: event.type
													}), !event.visible && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {
															size: 10,
															className: "mr-1"
														}), "Masqué"]
													})]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-gray-600 mb-2 line-clamp-2",
											children: event.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 12 }), event.date]
												}),
												event.heure && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 12 }), event.heure]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 12 }), event.lieu]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => toggleVisible(event.id),
													className: `flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all shadow-sm ${event.visible ? "bg-green-600 text-white hover:bg-green-700" : "bg-gray-400 text-white hover:bg-gray-500"}`,
													children: [event.visible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm",
														children: event.visible ? "Masquer" : "Afficher"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => ouvrirModal(event),
													className: "flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all shadow-sm",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm",
														children: "Modifier"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => supprimerEvenement(event.id),
													className: "flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-all shadow-sm",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm",
														children: "Supprimer"
													})]
												})
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "hidden lg:flex gap-6",
									children: [
										event.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex-shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: event.image,
												alt: event.titre,
												className: "w-32 h-24 object-cover rounded-lg shadow-sm"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3 mb-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
															className: "text-lg font-bold text-gray-900 truncate",
															children: event.titre
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800",
															children: event.type
														}),
														!event.visible && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {
																size: 12,
																className: "mr-1"
															}), "Masqué"]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-gray-600 mb-2",
													children: event.description
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-4 text-xs text-gray-500",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "flex items-center gap-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 14 }), event.date]
														}),
														event.heure && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "flex items-center gap-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 14 }), event.heure]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "flex items-center gap-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 14 }), event.lieu]
														})
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col gap-2 ml-4 flex-shrink-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => toggleVisible(event.id),
													className: `flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all shadow-sm ${event.visible ? "bg-green-600 text-white hover:bg-green-700" : "bg-gray-400 text-white hover:bg-gray-500"}`,
													children: [event.visible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm whitespace-nowrap",
														children: event.visible ? "Masquer" : "Afficher"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => ouvrirModal(event),
													className: "flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all shadow-sm",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm whitespace-nowrap",
														children: "Modifier"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => supprimerEvenement(event.id),
													className: "flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-all shadow-sm",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm whitespace-nowrap",
														children: "Supprimer"
													})]
												})
											]
										})
									]
								})]
							}, event.id))
						})
					})
				]
			}),
			showModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl max-w-3xl w-full my-8 shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-6 border-b border-gray-200",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between items-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-bold text-gray-900",
								children: editingEvent ? "Modifier l'événement" : "Nouvel événement"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-gray-600 mt-1",
								children: "Les champs marqués d'un * sont obligatoires"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: fermerModal,
								className: "text-gray-400 hover:text-gray-600 transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 24 })
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmit,
						className: "p-6 space-y-6 max-h-[70vh] overflow-y-auto",
						children: [
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
									size: 20,
									className: "flex-shrink-0 mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "md:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-sm font-semibold text-gray-700 mb-2",
											children: "Titre de l'événement *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											name: "titre",
											value: formData.titre,
											onChange: handleInputChange,
											placeholder: "Ex: Réunion du Conseil Municipal",
											required: true,
											className: "w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-sm font-semibold text-gray-700 mb-2",
										children: "Date *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										name: "date",
										value: formData.date,
										onChange: handleInputChange,
										required: true,
										className: "w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-sm font-semibold text-gray-700 mb-2",
										children: "Heure"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "time",
										name: "heure",
										value: formData.heure,
										onChange: handleInputChange,
										className: "w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-sm font-semibold text-gray-700 mb-2",
										children: "Lieu *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										name: "lieu",
										value: formData.lieu,
										onChange: handleInputChange,
										placeholder: "Ex: Mairie de Tanaff",
										required: true,
										className: "w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-sm font-semibold text-gray-700 mb-2",
										children: "Type d'événement *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										name: "type",
										value: formData.type,
										onChange: handleInputChange,
										required: true,
										className: "w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all",
										children: typesEvenement.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: type,
											children: type
										}, type))
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-sm font-semibold text-gray-700 mb-2",
								children: "Image (optionnelle)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2",
								children: [formData.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: formData.image,
										alt: "Aperçu",
										className: "w-full h-48 object-cover rounded-lg shadow-md"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
											size: 32,
											className: "mx-auto mb-2 text-gray-400"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm text-gray-600",
											children: "Cliquez pour choisir une image (max 5 MB)"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*",
										onChange: handleImageUpload,
										className: "hidden"
									})]
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-sm font-semibold text-gray-700 mb-2",
								children: "Description"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								name: "description",
								value: formData.description,
								onChange: handleInputChange,
								rows: 5,
								placeholder: "Décrivez l'événement...",
								className: "w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all resize-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									id: "visible",
									name: "visible",
									checked: formData.visible,
									onChange: handleInputChange,
									className: "w-5 h-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "visible",
									className: "text-sm font-medium text-gray-700",
									children: "Publier cet événement (visible sur le site public)"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-4 pt-4 border-t border-gray-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors shadow-lg hover:shadow-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 20 }), editingEvent ? "Mettre à jour" : "Publier"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: fermerModal,
									className: "px-6 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition-colors",
									children: "Annuler"
								})]
							})
						]
					})]
				})
			})
		]
	});
}
//#endregion
export { AdminAgenda as default };
