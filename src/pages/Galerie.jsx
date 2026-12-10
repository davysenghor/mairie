import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LazyImage from '../components/LazyImage';
import { fetchPublicGalerie } from '../services/supabaseContent';

export default function Galerie() {
  const [albums, setAlbums] = useState([]);
  const [albumActif, setAlbumActif] = useState('tous');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photoActive, setPhotoActive] = useState(0);
  const [photosLightbox, setPhotosLightbox] = useState([]);

  useEffect(() => {
    chargerGalerie();
  }, []);

  const chargerGalerie = async () => {
    try {
      const data = await fetchPublicGalerie();
      setAlbums(data);
    } catch (err) {
      console.error('Erreur chargement galerie:', err);
    }
  };

  const albumsFiltres = albumActif === 'tous' 
    ? albums 
    : albums.filter(a => a.id === albumActif);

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

  // Fermer lightbox avec Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    if (lightboxOpen) {
      window.addEventListener('keydown', handleEscape);
      return () => window.removeEventListener('keydown', handleEscape);
    }
  }, [lightboxOpen]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-senegal-yellow to-yellow-600 text-gray-900 py-16 md:py-24">
        <div className="container-mairie">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <ImageIcon size={48} className="text-white" />
              <h1 className="text-4xl md:text-5xl font-serif font-bold">
                Galerie Photos
              </h1>
            </div>
            <p className="text-xl text-gray-800 leading-relaxed">
              Explorez en images la vie de notre commune : événements, cérémonies, 
              patrimoine et moments marquants de Tanaff.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <div className="tricolor-bar">
            <div className="w-1/3 bg-senegal-green" />
            <div className="w-1/3 bg-senegal-yellow" />
            <div className="w-1/3 bg-senegal-red" />
          </div>
        </div>
      </section>

      {/* Filtres Albums */}
      <section className="bg-gray-50 border-b border-gray-200 sticky top-16 z-40">
        <div className="container-mairie py-4">
          <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
            <button
              onClick={() => setAlbumActif('tous')}
              className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                albumActif === 'tous'
                  ? 'bg-senegal-yellow text-gray-900 shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              Tous les albums ({albums.reduce((acc, a) => acc + (a.photos?.length || 0), 0)} photos)
            </button>
            {albums.map(album => (
              <button
                key={album.id}
                onClick={() => setAlbumActif(album.id)}
                className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                  albumActif === album.id
                    ? 'bg-senegal-yellow text-gray-900 shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {album.titre} ({album.photos?.length || 0})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Albums */}
      <section className="section-padding flex-1 bg-gray-50">
        <div className="container-mairie">
          {albumsFiltres.length === 0 ? (
            <div className="text-center py-16">
              <ImageIcon size={64} className="mx-auto text-gray-300 mb-4" />
              <p className="text-xl text-gray-500">Aucune photo disponible</p>
            </div>
          ) : (
            <div className="space-y-12">
              {albumsFiltres.map((album) => (
                <AlbumSection 
                  key={album.id} 
                  album={album} 
                  onPhotoClick={(index) => ouvrirLightbox(album.photos, index)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && photosLightbox.length > 0 && (
        <div className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center">
          {/* Bouton fermer */}
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10"
            aria-label="Fermer"
          >
            <X size={24} />
          </button>

          {/* Bouton précédent */}
          {photosLightbox.length > 1 && (
            <button
              onClick={photoPrecedente}
              className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
              aria-label="Photo précédente"
            >
              <ChevronLeft size={32} />
            </button>
          )}

          {/* Image */}
          <div className="max-w-6xl max-h-[90vh] w-full h-full flex items-center justify-center p-4">
            <img
              src={photosLightbox[photoActive].url}
              alt={photosLightbox[photoActive].legende || 'Photo'}
              className="max-w-full max-h-full object-contain"
            />
          </div>

          {/* Bouton suivant */}
          {photosLightbox.length > 1 && (
            <button
              onClick={photoSuivante}
              className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
              aria-label="Photo suivante"
            >
              <ChevronRight size={32} />
            </button>
          )}

          {/* Légende */}
          {photosLightbox[photoActive].legende && (
            <div className="absolute bottom-8 left-0 right-0 text-center">
              <p className="text-white text-lg bg-black/50 backdrop-blur-sm inline-block px-6 py-3 rounded-full">
                {photosLightbox[photoActive].legende}
              </p>
            </div>
          )}

          {/* Compteur */}
          <div className="absolute top-4 left-4 text-white text-sm bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full">
            {photoActive + 1} / {photosLightbox.length}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

function AlbumSection({ album, onPhotoClick }) {
  if (!album.photos || album.photos.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden p-6 md:p-8">
      {/* En-tête album */}
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          {album.titre}
        </h2>
        {album.description && (
          <p className="text-gray-600">{album.description}</p>
        )}
        {album.date && (
          <p className="text-sm text-gray-500 mt-2">📅 {album.date}</p>
        )}
      </div>

      {/* Grille photos */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {album.photos.map((photo, index) => (
          <button
            key={index}
            onClick={() => onPhotoClick(index)}
            className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer"
          >
            <LazyImage
              src={photo.url}
              alt={photo.legende || `Photo ${index + 1}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity flex items-center justify-center">
              <ImageIcon className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={32} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
