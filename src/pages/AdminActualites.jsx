import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, X, AlertCircle, Image as ImageIcon, Calendar } from 'lucide-react';
import AdminNavbar from '../components/AdminNavbar';
import { commune } from '../data/commune';
import { news } from '../data/news';

export default function AdminActualites() {
  const [actualites, setActualites] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingActu, setEditingActu] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    titre: '',
    contenu: '',
    categorie: '',
    image: null,
    imagePreview: ''
  });

  const categories = ['Conseil Municipal', 'Événement', 'Infrastructure', 'Education', 'Santé', 'Culture', 'Sport', 'Autre'];

  useEffect(() => {
    chargerActualites();
  }, []);

  const chargerActualites = () => {
    // Charger depuis localStorage ou utiliser les données par défaut
    const stored = localStorage.getItem('admin_actualites');
    if (stored) {
      setActualites(JSON.parse(stored));
    } else {
      // Initialiser avec les données existantes
      const initData = news.map((item, index) => ({
        ...item,
        id: index + 1
      }));
      setActualites(initData);
      localStorage.setItem('admin_actualites', JSON.stringify(initData));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('L\'image est trop volumineuse (max 5 MB)');
        return;
      }
      
      // Créer une preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          image: file,
          imagePreview: reader.result
        }));
      };
      reader.readAsDataURL(file);
      setError('');
    }
  };

  const ouvrirModal = (actu = null) => {
    if (actu) {
      setEditingActu(actu);
      setFormData({
        titre: actu.titre,
        contenu: actu.contenu,
        categorie: actu.categorie,
        image: null,
        imagePreview: actu.image
      });
    } else {
      setEditingActu(null);
      setFormData({
        titre: '',
        contenu: '',
        categorie: '',
        image: null,
        imagePreview: ''
      });
    }
    setShowModal(true);
    setError('');
    setSuccess('');
  };

  const fermerModal = () => {
    setShowModal(false);
    setEditingActu(null);
    setFormData({
      titre: '',
      contenu: '',
      categorie: '',
      image: null,
      imagePreview: ''
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.titre || !formData.contenu || !formData.categorie) {
      setError('Veuillez remplir tous les champs obligatoires');
      setLoading(false);
      return;
    }

    try {
      let updatedActualites;
      const now = new Date().toISOString();

      if (editingActu) {
        // Modification
        updatedActualites = actualites.map(actu => 
          actu.id === editingActu.id 
            ? {
                ...actu,
                titre: formData.titre,
                contenu: formData.contenu,
                categorie: formData.categorie,
                image: formData.imagePreview || actu.image,
                dateModification: now
              }
            : actu
        );
        setSuccess('Actualité modifiée avec succès !');
      } else {
        // Création
        const newActu = {
          id: actualites.length > 0 ? Math.max(...actualites.map(a => a.id)) + 1 : 1,
          titre: formData.titre,
          contenu: formData.contenu,
          categorie: formData.categorie,
          image: formData.imagePreview || '/images/tanaff-hero.jpg',
          date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }),
          dateISO: now,
          extrait: formData.contenu.substring(0, 150) + '...'
        };
        updatedActualites = [newActu, ...actualites];
        setSuccess('Actualité créée avec succès !');
      }

      setActualites(updatedActualites);
      localStorage.setItem('admin_actualites', JSON.stringify(updatedActualites));

      setTimeout(() => {
        fermerModal();
      }, 1500);
    } catch (err) {
      setError('Erreur lors de l\'enregistrement');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const supprimerActualite = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette actualité ?')) {
      const updated = actualites.filter(a => a.id !== id);
      setActualites(updated);
      localStorage.setItem('admin_actualites', JSON.stringify(updated));
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AdminNavbar />

      <div className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* En-tête */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Gestion des Actualités</h1>
              <p className="mt-2 text-gray-600">Créez et gérez les actualités de la commune</p>
            </div>
            <button
              onClick={() => ouvrirModal()}
              className="flex items-center gap-2 px-6 py-3 bg-senegal-green text-white rounded-lg hover:bg-senegal-green/90 transition-colors font-medium"
            >
              <Plus size={20} />
              Nouvelle actualité
            </button>
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-sm text-gray-500 mb-1">Total</div>
              <div className="text-3xl font-bold text-gray-900">{actualites.length}</div>
            </div>
            {categories.slice(0, 3).map(cat => {
              const count = actualites.filter(a => a.categorie === cat).length;
              return (
                <div key={cat} className="bg-white rounded-lg shadow p-6">
                  <div className="text-sm text-gray-500 mb-1">{cat}</div>
                  <div className="text-3xl font-bold text-senegal-green">{count}</div>
                </div>
              );
            })}
          </div>

          {/* Liste des actualités */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                Toutes les actualités ({actualites.length})
              </h2>
            </div>

            {actualites.length === 0 ? (
              <div className="p-12 text-center">
                <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500">Aucune actualité pour le moment</p>
                <button
                  onClick={() => ouvrirModal()}
                  className="mt-4 text-senegal-green hover:underline font-medium"
                >
                  Créer la première actualité
                </button>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {actualites.map(actu => (
                  <div key={actu.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-4">
                      {/* Image */}
                      <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                        {actu.image ? (
                          <img 
                            src={actu.image} 
                            alt={actu.titre}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ImageIcon size={32} className="text-gray-400" />
                          </div>
                        )}
                      </div>

                      {/* Contenu */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <span className="inline-block px-2 py-1 bg-senegal-green/10 text-senegal-green text-xs font-medium rounded mb-2">
                              {actu.categorie}
                            </span>
                            <h3 className="font-semibold text-gray-900 text-lg mb-1">{actu.titre}</h3>
                            <p className="text-sm text-gray-600 line-clamp-2">{actu.extrait || actu.contenu}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {actu.date}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => ouvrirModal(actu)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Modifier"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => supprimerActualite(actu.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal Création/Edition */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingActu ? 'Modifier l\'actualité' : 'Nouvelle actualité'}
                </h2>
                <button onClick={fermerModal} className="text-gray-400 hover:text-gray-600">
                  <X size={24} />
                </button>
              </div>

              {success && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                  <div className="text-green-600">✓</div>
                  <p className="text-green-700">{success}</p>
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                  <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Catégorie */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Catégorie <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="categorie"
                    value={formData.categorie}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-senegal-green"
                  >
                    <option value="">Sélectionnez une catégorie</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Titre */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Titre <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="titre"
                    value={formData.titre}
                    onChange={handleInputChange}
                    placeholder="Ex: Inauguration du nouveau forage de Bading"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-senegal-green"
                  />
                </div>

                {/* Contenu */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contenu <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="contenu"
                    value={formData.contenu}
                    onChange={handleInputChange}
                    placeholder="Rédigez le contenu de l'actualité..."
                    rows="8"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-senegal-green resize-none"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {formData.contenu.length} caractères
                  </p>
                </div>

                {/* Image */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Image (optionnelle)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-senegal-green transition-colors cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      {formData.imagePreview ? (
                        <div>
                          <img 
                            src={formData.imagePreview} 
                            alt="Preview" 
                            className="max-h-48 mx-auto rounded mb-3"
                          />
                          <p className="text-sm text-gray-600">Cliquez pour changer l'image</p>
                        </div>
                      ) : (
                        <>
                          <ImageIcon size={40} className="mx-auto text-gray-400 mb-3" />
                          <p className="text-gray-700 font-medium mb-1">
                            Cliquez pour sélectionner une image
                          </p>
                          <p className="text-sm text-gray-500">
                            JPG, PNG • Max 5 MB
                          </p>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                {/* Boutons */}
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={fermerModal}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-6 py-3 bg-senegal-green text-white rounded-lg hover:bg-senegal-green/90 transition-colors font-medium disabled:opacity-50"
                  >
                    {loading ? 'Enregistrement...' : (editingActu ? 'Modifier' : 'Créer')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            © 2024 {commune.nomComplet} • Gestion des actualités
          </p>
        </div>
      </footer>
    </div>
  );
}
