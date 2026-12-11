import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, Image as ImageIcon, FolderPlus, Upload } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import Toast from '../components/Toast';
import { fetchAdminGalerie, saveAlbum, deleteAlbum, addPhotoToAlbum, deletePhoto } from '../services/supabaseContent';

export default function AdminGalerie() {
  const [albums, setAlbums] = useState([]);
  const [isEditingAlbum, setIsEditingAlbum] = useState(false);
  const [editingAlbumId, setEditingAlbumId] = useState(null);
  const [isEditingPhoto, setIsEditingPhoto] = useState(false);
  const [currentAlbumId, setCurrentAlbumId] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [toast, setToast] = useState(null);
  
  const [albumForm, setAlbumForm] = useState({
    titre: '',
    description: '',
    date: ''
  });

  const [photoForm, setPhotoForm] = useState({
    url: '',
    legende: ''
  });

  useEffect(() => {
    chargerGalerie();
  }, []);

  const chargerGalerie = async () => {
    try {
      const data = await fetchAdminGalerie();
      setAlbums(data);
    } catch (err) {
      console.error('Erreur chargement galerie:', err);
      setToast({
        message: 'Une erreur est survenue lors du chargement de la galerie.',
        type: 'error'
      });
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    
    if (files.length === 0) return;

    // Vérifier chaque fichier
    const validFiles = [];
    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        alert(`${file.name} n'est pas une image`);
        continue;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name} dépasse 5MB`);
        continue;
      }

      validFiles.push(file);
    }

    if (validFiles.length === 0) return;

    // Convertir tous les fichiers en Base64
    const promises = validFiles.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve({
            url: reader.result,
            name: file.name
          });
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(promises).then(results => {
      setSelectedFiles(results);
      setImagePreview(results[0]?.url); // Aperçu de la première image
    });
  };

  // ===== GESTION DES ALBUMS =====
  const handleSubmitAlbum = async (e) => {
    e.preventDefault();

    try {
      await saveAlbum(albumForm, editingAlbumId);
      setToast({
        message: editingAlbumId ? 'Album modifié avec succès !' : 'Album créé avec succès !',
        type: 'success'
      });
      await chargerGalerie();
      resetAlbumForm();
    } catch (error) {
      console.error('Erreur sauvegarde album:', error);
      setToast({
        message: 'Une erreur est survenue lors de l\'enregistrement de l\'album.',
        type: 'error'
      });
    }
  };

  const handleEditAlbum = (album) => {
    setAlbumForm({
      titre: album.titre,
      description: album.description || '',
      date: album.date || ''
    });
    setEditingAlbumId(album.id);
    setIsEditingAlbum(true);
  };

  const handleDeleteAlbum = async (id) => {
    if (window.confirm('Supprimer cet album et toutes ses photos ?')) {
      try {
        await deleteAlbum(id);
        await chargerGalerie();
        setToast({
          message: 'Album supprimé avec succès !',
          type: 'success'
        });
      } catch (error) {
        console.error('Erreur suppression album:', error);
        setToast({
          message: 'Une erreur est survenue lors de la suppression de l\'album.',
          type: 'error'
        });
      }
    }
  };

  const resetAlbumForm = () => {
    setAlbumForm({ titre: '', description: '', date: '' });
    setIsEditingAlbum(false);
    setEditingAlbumId(null);
  };

  // ===== GESTION DES PHOTOS =====
  const handleSubmitPhoto = async (e) => {
    e.preventDefault();

    if (!currentAlbumId) return;
    if (selectedFiles.length === 0) {
      setToast({
        message: 'Veuillez sélectionner au moins une photo',
        type: 'info'
      });
      return;
    }

    try {
      // Ajouter toutes les photos sélectionnées
      for (const file of selectedFiles) {
        await addPhotoToAlbum(currentAlbumId, {
          url: file.url,
          legende: photoForm.legende || file.name
        });
      }
      
      setToast({
        message: `${selectedFiles.length} photo(s) ajoutée(s) avec succès !`,
        type: 'success'
      });
      await chargerGalerie();
      resetPhotoForm();
    } catch (error) {
      console.error('Erreur ajout photo:', error);
      setToast({
        message: 'Une erreur est survenue lors de l\'ajout de la photo.',
        type: 'error'
      });
    }
  };

  const handleDeletePhoto = async (albumId, photoId) => {
    if (window.confirm('Supprimer cette photo ?')) {
      try {
        await deletePhoto(photoId);
        await chargerGalerie();
        setToast({
          message: 'Photo supprimée avec succès !',
          type: 'success'
        });
      } catch (error) {
        console.error('Erreur suppression photo:', error);
        setToast({
          message: 'Une erreur est survenue lors de la suppression de la photo.',
          type: 'error'
        });
      }
    }
  };

  const resetPhotoForm = () => {
    setPhotoForm({ url: '', legende: '' });
    setSelectedFiles([]);
    setIsEditingPhoto(false);
    setCurrentAlbumId(null);
    setImagePreview(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="container-mairie py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestion de la Galerie</h1>
            <p className="text-gray-600 mt-1">Organisez vos photos par albums thématiques</p>
          </div>
          <button
            onClick={() => setIsEditingAlbum(true)}
            className="flex items-center gap-2 px-4 py-2 bg-senegal-green text-white rounded-lg hover:bg-senegal-green/90 transition-colors"
          >
            <FolderPlus size={20} />
            Nouvel album
          </button>
        </div>

        {/* Formulaire Album */}
        {isEditingAlbum && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {editingAlbumId ? 'Modifier l\'album' : 'Nouvel album'}
              </h2>
              <button
                onClick={resetAlbumForm}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmitAlbum} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Titre de l'album *
                </label>
                <input
                  type="text"
                  required
                  value={albumForm.titre}
                  onChange={(e) => setAlbumForm({...albumForm, titre: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green"
                  placeholder="Ex: Événements 2024"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={albumForm.description}
                  onChange={(e) => setAlbumForm({...albumForm, description: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green"
                  placeholder="Description de l'album..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="text"
                  value={albumForm.date}
                  onChange={(e) => setAlbumForm({...albumForm, date: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green"
                  placeholder="Ex: 2024"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-senegal-green text-white rounded-lg hover:bg-senegal-green/90"
                >
                  <Save size={20} />
                  {editingAlbumId ? 'Mettre à jour' : 'Créer l\'album'}
                </button>
                <button
                  type="button"
                  onClick={resetAlbumForm}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Formulaire Photo */}
        {isEditingPhoto && currentAlbumId && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Ajouter une photo à "{albums.find(a => a.id === currentAlbumId)?.titre}"
              </h2>
              <button
                onClick={resetPhotoForm}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmitPhoto} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image de la photo *
                </label>
                <label className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-senegal-green hover:bg-gray-50 transition-colors">
                  <Upload size={20} className="text-gray-400" />
                  <span className="text-sm text-gray-600">
                    {imagePreview ? 'Changer l\'image' : 'Choisir une image'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    required={!imagePreview}
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
                <p className="text-xs text-gray-500 mt-1">
                  Format accepté : JPG, PNG, GIF (max 5MB par image) - **Sélection multiple possible**
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Légende (optionnelle, même pour toutes les photos)
                </label>
                <input
                  type="text"
                  value={photoForm.legende}
                  onChange={(e) => setPhotoForm({...photoForm, legende: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green"
                  placeholder="Description des photos..."
                />
              </div>

              {selectedFiles.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Aperçu ({selectedFiles.length} photo{selectedFiles.length > 1 ? 's' : ''} sélectionnée{selectedFiles.length > 1 ? 's' : ''})
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {selectedFiles.map((file, index) => (
                      <div key={index} className="relative">
                        <img
                          src={file.url}
                          alt={file.name}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const newFiles = selectedFiles.filter((_, i) => i !== index);
                            setSelectedFiles(newFiles);
                            if (newFiles.length === 0) setImagePreview(null);
                            else setImagePreview(newFiles[0].url);
                          }}
                          className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full hover:bg-red-700"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {imagePreview && false && (
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Aperçu</label>
                  <img
                    src={imagePreview}
                    alt="Aperçu"
                    className="w-full max-w-md h-48 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setImagePreview(null);
                      setPhotoForm({...photoForm, url: ''});
                    }}
                    className="absolute top-8 right-2 p-1 bg-red-600 text-white rounded-full hover:bg-red-700"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-senegal-green text-white rounded-lg hover:bg-senegal-green/90"
                >
                  <Save size={20} />
                  Ajouter {selectedFiles.length > 1 ? `${selectedFiles.length} photos` : 'la photo'}
                </button>
                <button
                  type="button"
                  onClick={resetPhotoForm}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Liste des albums - Desktop */}
        <div className="hidden lg:block space-y-6">
          {albums.map((album) => (
            <div key={album.id} className="bg-white rounded-xl shadow-md overflow-hidden">
              {/* En-tête album */}
              <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-b">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">{album.titre}</h3>
                  {album.description && (
                    <p className="text-sm text-gray-600 mt-1">{album.description}</p>
                  )}
                  {album.date && (
                    <p className="text-xs text-gray-500 mt-1">📅 {album.date}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setCurrentAlbumId(album.id);
                      setIsEditingPhoto(true);
                    }}
                    className="flex items-center gap-2 px-3 py-2 bg-senegal-yellow text-gray-900 rounded-lg hover:bg-senegal-yellow/90 transition-colors text-sm"
                  >
                    <Plus size={16} />
                    Ajouter photo
                  </button>
                  <button
                    onClick={() => handleEditAlbum(album)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    title="Modifier l'album"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDeleteAlbum(album.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    title="Supprimer l'album"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {/* Grille photos */}
              <div className="p-6">
                {album.photos && album.photos.length > 0 ? (
                  <div className="grid grid-cols-4 gap-4">
                    {album.photos.map((photo) => (
                      <div key={photo.id} className="relative group">
                        <img
                          src={photo.url}
                          alt={photo.legende || 'Photo'}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity rounded-lg flex items-center justify-center">
                          <button
                            onClick={() => handleDeletePhoto(album.id, photo.id)}
                            className="opacity-0 group-hover:opacity-100 p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        {photo.legende && (
                          <p className="text-xs text-gray-600 mt-1 truncate">{photo.legende}</p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-400">
                    <ImageIcon size={48} className="mx-auto mb-2 opacity-50" />
                    <p>Aucune photo dans cet album</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Liste des albums - Mobile */}
        <div className="lg:hidden space-y-4">
          {albums.map((album) => (
            <div key={album.id} className="bg-white rounded-lg shadow-md p-4">
              {/* En-tête */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{album.titre}</h3>
                  {album.description && (
                    <p className="text-sm text-gray-600 mt-1">{album.description}</p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditAlbum(album)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDeleteAlbum(album.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {/* Bouton ajouter photo */}
              <button
                onClick={() => {
                  setCurrentAlbumId(album.id);
                  setIsEditingPhoto(true);
                }}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-senegal-yellow text-gray-900 rounded-lg hover:bg-senegal-yellow/90 mb-3 text-sm"
              >
                <Plus size={16} />
                Ajouter une photo
              </button>

              {/* Miniatures photos */}
              {album.photos && album.photos.length > 0 ? (
                <div className="grid grid-cols-3 gap-2">
                  {album.photos.map((photo) => (
                    <div key={photo.id} className="relative">
                      <img
                        src={photo.url}
                        alt={photo.legende || 'Photo'}
                        className="w-full h-24 object-cover rounded-lg"
                      />
                      <button
                        onClick={() => handleDeletePhoto(album.id, photo.id)}
                        className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full hover:bg-red-700"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-sm text-gray-400 py-4">Aucune photo</p>
              )}
            </div>
          ))}
        </div>

        {albums.length === 0 && !isEditingAlbum && (
          <div className="text-center py-16 bg-white rounded-xl">
            <ImageIcon size={64} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg mb-4">Aucun album créé</p>
            <button
              onClick={() => setIsEditingAlbum(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-senegal-green text-white rounded-lg hover:bg-senegal-green/90"
            >
              <FolderPlus size={20} />
              Créer le premier album
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
