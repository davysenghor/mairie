import { n as __toESM } from "./rolldown-runtime-CuZPuSbt.js";
import { R as Image, et as ChevronRight, n as X, nt as ChevronLeft, pt as require_react } from "./icons-gf4kY_jd.js";
import { t as require_jsx_runtime } from "./react-vendor-Bzbs0sx_.js";
import { S as LazyImage, l as fetchPublicGalerie } from "./index-VzPJvmtb.js";
//#region src/pages/Galerie.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function Galerie() {
	const [albums, setAlbums] = (0, import_react.useState)([]);
	const [albumActif, setAlbumActif] = (0, import_react.useState)("tous");
	const [lightboxOpen, setLightboxOpen] = (0, import_react.useState)(false);
	const [photoActive, setPhotoActive] = (0, import_react.useState)(0);
	const [photosLightbox, setPhotosLightbox] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		chargerGalerie();
	}, []);
	const chargerGalerie = async () => {
		try {
			const data = await fetchPublicGalerie();
			setAlbums(data);
		} catch (err) {
			console.error("Erreur chargement galerie:", err);
		}
	};
	const albumsFiltres = albumActif === "tous" ? albums : albums.filter((a) => a.id === albumActif);
	const ouvrirLightbox = (photos, index) => {
		setPhotosLightbox(photos);
		setPhotoActive(index);
		setLightboxOpen(true);
	};
	const photoSuivante = () => {
		setPhotoActive((prev) => (prev + 1) % photosLightbox.length);
	};
	const photoPrecedente = () => {
		setPhotoActive((prev) => (prev - 1 + photosLightbox.length) % photosLightbox.length);
	};
	(0, import_react.useEffect)(() => {
		const handleEscape = (e) => {
			if (e.key === "Escape") setLightboxOpen(false);
		};
		if (lightboxOpen) {
			window.addEventListener("keydown", handleEscape);
			return () => window.removeEventListener("keydown", handleEscape);
		}
	}, [lightboxOpen]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative bg-gradient-to-br from-senegal-yellow to-yellow-600 text-gray-900 py-16 md:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
							size: 48,
							className: "text-white"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-4xl md:text-5xl font-serif font-bold",
							children: "Galerie Photos"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xl text-gray-800 leading-relaxed",
						children: "Explorez en images la vie de notre commune : événements, cérémonies, patrimoine et moments marquants de Tanaff."
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute bottom-0 left-0 right-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tricolor-bar",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-green" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-yellow" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1/3 bg-senegal-red" })
					]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-gray-50 border-b border-gray-200 sticky top-16 z-40",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex overflow-x-auto gap-2 pb-2 scrollbar-hide",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setAlbumActif("tous"),
						className: `px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${albumActif === "tous" ? "bg-senegal-yellow text-gray-900 shadow-md" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"}`,
						children: [
							"Tous les albums (",
							albums.reduce((acc, a) => acc + (a.photos?.length || 0), 0),
							" photos)"
						]
					}), albums.map((album) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setAlbumActif(album.id),
						className: `px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${albumActif === album.id ? "bg-senegal-yellow text-gray-900 shadow-md" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"}`,
						children: [
							album.titre,
							" (",
							album.photos?.length || 0,
							")"
						]
					}, album.id))]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-padding flex-1 bg-gray-50",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-mairie",
				children: albumsFiltres.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center py-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
						size: 64,
						className: "mx-auto text-gray-300 mb-4"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xl text-gray-500",
						children: "Aucune photo disponible"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-12",
					children: albumsFiltres.map((album) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlbumSection, {
						album,
						onPhotoClick: (index) => ouvrirLightbox(album.photos, index)
					}, album.id))
				})
			})
		}),
		lightboxOpen && photosLightbox.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setLightboxOpen(false),
					className: "absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10",
					"aria-label": "Fermer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 24 })
				}),
				photosLightbox.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: photoPrecedente,
					className: "absolute left-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors",
					"aria-label": "Photo précédente",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 32 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-6xl max-h-[90vh] w-full h-full flex items-center justify-center p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: photosLightbox[photoActive].url,
						alt: photosLightbox[photoActive].legende || "Photo",
						className: "max-w-full max-h-full object-contain"
					})
				}),
				photosLightbox.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: photoSuivante,
					className: "absolute right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors",
					"aria-label": "Photo suivante",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 32 })
				}),
				photosLightbox[photoActive].legende && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute bottom-8 left-0 right-0 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-white text-lg bg-black/50 backdrop-blur-sm inline-block px-6 py-3 rounded-full",
						children: photosLightbox[photoActive].legende
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute top-4 left-4 text-white text-sm bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full",
					children: [
						photoActive + 1,
						" / ",
						photosLightbox.length
					]
				})
			]
		})
	] });
}
function AlbumSection({ album, onPhotoClick }) {
	if (!album.photos || album.photos.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-white rounded-xl shadow-md overflow-hidden p-6 md:p-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl md:text-3xl font-bold text-gray-900 mb-2",
					children: album.titre
				}),
				album.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-gray-600",
					children: album.description
				}),
				album.date && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-gray-500 mt-2",
					children: ["📅 ", album.date]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4",
			children: album.photos.map((photo, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => onPhotoClick(index),
				className: "relative aspect-square overflow-hidden rounded-lg group cursor-pointer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyImage, {
					src: photo.url,
					alt: photo.legende || `Photo ${index + 1}`,
					className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
						className: "text-white opacity-0 group-hover:opacity-100 transition-opacity",
						size: 32
					})
				})]
			}, index))
		})]
	});
}
//#endregion
export { Galerie as default };
