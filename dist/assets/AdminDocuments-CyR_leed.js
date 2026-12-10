import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { $ as CircleAlert, G as Eye, K as EyeOff, U as File, W as FileText, l as Trash, n as X, o as Upload, pt as require_react, q as Download, x as Plus, y as Save } from "./icons-gf4kY_jd.js";
import { t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { _ as toggleDocumentVisible, m as saveDocument, o as fetchAdminDocuments, r as deleteDocument, v as uploadPublicFile } from "./index-VzPJvmtb.js";
import { t as AdminNavbar } from "./AdminNavbar-BNXO-zko.js";
//#region src/pages/AdminDocuments.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function AdminDocuments() {
	const [documents, setDocuments] = (0, import_react.useState)([]);
	const [showModal, setShowModal] = (0, import_react.useState)(false);
	const [editingDoc, setEditingDoc] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [success, setSuccess] = (0, import_react.useState)("");
	const [formData, setFormData] = (0, import_react.useState)({
		titre: "",
		description: "",
		categorie: "Documents Officiels",
		fichier: "",
		fichierNom: "",
		visible: true
	});
	const categories = [
		"Documents Officiels",
		"Comptes-rendus",
		"Bulletins Municipaux",
		"Règlements",
		"Délibérations",
		"Budget",
		"Marchés publics",
		"Urbanisme"
	];
	(0, import_react.useEffect)(() => {
		chargerDocuments();
	}, []);
	const chargerDocuments = async () => {
		try {
			const items = await fetchAdminDocuments();
			setDocuments(items);
		} catch (err) {
			setError(err.message || "Erreur lors du chargement des documents");
		}
	};
	const handleInputChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value
		}));
	};
	const handleFileUpload = async (e) => {
		const file = e.target.files[0];
		if (file) {
			if (file.size > 10485760) {
				setError("Le fichier est trop volumineux (max 10 MB)");
				return;
			}
			try {
				const url = await uploadPublicFile(file, "documents");
				setFormData((prev) => ({
					...prev,
					fichier: url,
					fichierNom: file.name
				}));
				setError("");
			} catch (err) {
				setError(err.message || "Erreur lors de l'upload du fichier");
			}
		}
	};
	const ouvrirModal = (doc = null) => {
		if (doc) {
			setEditingDoc(doc);
			setFormData({
				titre: doc.titre,
				description: doc.description,
				categorie: doc.categorie,
				fichier: doc.fichier,
				fichierNom: doc.fichierNom,
				visible: doc.visible !== false
			});
		} else {
			setEditingDoc(null);
			setFormData({
				titre: "",
				description: "",
				categorie: "Documents Officiels",
				fichier: "",
				fichierNom: "",
				visible: true
			});
		}
		setShowModal(true);
		setError("");
		setSuccess("");
	};
	const fermerModal = () => {
		setShowModal(false);
		setEditingDoc(null);
		setError("");
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!formData.titre || !formData.categorie) {
			setError("Veuillez remplir tous les champs obligatoires");
			return;
		}
		if (!editingDoc && !formData.fichier) {
			setError("Veuillez choisir un fichier");
			return;
		}
		try {
			const payload = {
				...formData,
				dateAjout: editingDoc ? editingDoc.dateAjout : (/* @__PURE__ */ new Date()).toLocaleDateString("fr-FR")
			};
			const updated = await saveDocument(payload, editingDoc?.id ?? null);
			setDocuments(updated);
			setSuccess(editingDoc ? "Document modifié avec succès !" : "Document ajouté avec succès !");
			setTimeout(() => {
				fermerModal();
				setSuccess("");
			}, 1e3);
		} catch (err) {
			setError(err.message || "Erreur lors de l'enregistrement");
		}
	};
	const supprimerDocument = async (id) => {
		if (confirm("Êtes-vous sûr de vouloir supprimer ce document ?")) try {
			const updated = await deleteDocument(id);
			setDocuments(updated);
			setSuccess("Document supprimé");
			setTimeout(() => setSuccess(""), 3e3);
		} catch (err) {
			setError(err.message || "Erreur lors de la suppression");
		}
	};
	const toggleVisible = async (id) => {
		const item = documents.find((d) => d.id === id);
		if (!item) return;
		try {
			const updated = await toggleDocumentVisible(id, item.visible !== false);
			setDocuments(updated);
		} catch (err) {
			setError(err.message || "Erreur lors de la mise à jour");
		}
	};
	const telechargerDocument = (doc) => {
		if (doc.fichier) {
			const link = document.createElement("a");
			link.href = doc.fichier;
			link.download = doc.fichierNom;
			link.click();
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-gray-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminNavbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between items-center mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl font-bold text-gray-900",
							children: "Gestion des Documents"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-gray-600",
							children: "Ajoutez et gérez les documents officiels visibles sur le site public"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => ouvrirModal(),
							className: "flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 20 }), "Nouveau document"]
						})]
					}),
					success && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded-r-lg",
						children: success
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white rounded-lg shadow-md overflow-hidden",
						children: documents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-12 text-center text-gray-500",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
									size: 48,
									className: "mx-auto mb-4 text-gray-300"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg font-medium mb-2",
									children: "Aucun document"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm",
									children: "Cliquez sur \"Nouveau document\" pour commencer"
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-gray-200",
							children: documents.map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-6 hover:bg-gray-50 transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-4 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, {
												size: 24,
												className: "text-blue-600"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3 mb-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
															className: "text-lg font-bold text-gray-900 truncate",
															children: doc.titre
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800",
															children: doc.categorie
														}),
														!doc.visible && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {
																size: 12,
																className: "mr-1"
															}), "Masqué"]
														})
													]
												}),
												doc.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-gray-600 mb-2",
													children: doc.description
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-4 text-xs text-gray-500",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: doc.fichierNom }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Ajouté le ", doc.dateAjout] })]
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [
											doc.fichier && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => telechargerDocument(doc),
												className: "p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors",
												title: "Télécharger",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 18 })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => toggleVisible(doc.id),
												className: `p-2 rounded-lg transition-colors ${doc.visible ? "text-green-600 hover:bg-green-50" : "text-gray-400 hover:bg-gray-100"}`,
												title: doc.visible ? "Masquer" : "Afficher",
												children: doc.visible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 18 })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => ouvrirModal(doc),
												className: "p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors",
												title: "Modifier",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 18 })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => supprimerDocument(doc.id),
												className: "p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors",
												title: "Supprimer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash, { size: 18 })
											})
										]
									})]
								})
							}, doc.id))
						})
					})
				]
			}),
			showModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl max-w-2xl w-full my-8 shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-6 border-b border-gray-200",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between items-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-bold text-gray-900",
								children: editingDoc ? "Modifier le document" : "Nouveau document"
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
						className: "p-6 space-y-6",
						children: [
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
									size: 20,
									className: "flex-shrink-0 mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-sm font-semibold text-gray-700 mb-2",
								children: "Titre du document *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								name: "titre",
								value: formData.titre,
								onChange: handleInputChange,
								placeholder: "Ex: Budget 2024",
								required: true,
								className: "w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-sm font-semibold text-gray-700 mb-2",
								children: "Catégorie *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								name: "categorie",
								value: formData.categorie,
								onChange: handleInputChange,
								required: true,
								className: "w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all",
								children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: cat,
									children: cat
								}, cat))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-sm font-semibold text-gray-700 mb-2",
								children: "Description"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								name: "description",
								value: formData.description,
								onChange: handleInputChange,
								rows: 3,
								placeholder: "Description du document...",
								className: "w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm font-semibold text-gray-700 mb-2",
									children: ["Fichier ", !editingDoc && "*"]
								}),
								formData.fichierNom && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-3 p-3 bg-blue-50 rounded-lg flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, {
										size: 18,
										className: "text-blue-600"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-blue-900",
										children: formData.fichierNom
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
											size: 32,
											className: "mx-auto mb-2 text-gray-400"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm text-gray-600",
											children: "Cliquez pour choisir un fichier (PDF, Word, Excel - max 10 MB)"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: ".pdf,.doc,.docx,.xls,.xlsx",
										onChange: handleFileUpload,
										className: "hidden"
									})]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									id: "visible",
									name: "visible",
									checked: formData.visible,
									onChange: handleInputChange,
									className: "w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "visible",
									className: "text-sm font-medium text-gray-700",
									children: "Publier ce document (visible sur le site public)"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-4 pt-4 border-t border-gray-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 20 }), editingDoc ? "Mettre à jour" : "Publier"]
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
export { AdminDocuments as default };
