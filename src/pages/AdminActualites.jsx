import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, EyeOff, X, AlertCircle, Image as ImageIcon, Calendar, Save } from 'lucide-react';
import AdminNavbar from '../components/AdminNavbar';
import {
  fetchAdminActualites,
  saveActualite,
  deleteActualite,
  toggleActualiteVisible,
  uploadPublicFile,
} from '../services/supabaseContent';

export default function AdminActualites() {
  const [actualites, setActualites] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingActu, setEditingActu] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    titre: '',
    extrait: '',
    contenu: '',
    categorie: 'Actualité',
    image: '',
    visible: true
  });

  const categories = [
    'Actualité',
    'Infrastructure', 
    'Commerce',
    'Gouvernance',
    'Appel d\'offres',
    'Développement rural',
    'Éducation',
    'Santé',
    'Culture',
    'Sport'
  ];

  useEffect(() => {
    chargerActualites();
  }, []);

  const chargerActualites = async () => {
    try {
      const items = await fetchAdminActualites();
      setActualites(items);
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des actualités');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('L\'image est trop volumineuse (max 5 MB)');
        return;
      }

      try {
        const url = await uploadPublicFile(file, 'actualites');
        setFormData(prev => ({
          ...prev,
          image: url
        }));
        setError('');
      } catch (err) {
        setError(err.message || 'Erreur lors de l\'upload de l\'image');
      }
    }
  };

  const ouvrirModal = (actu = null) => {
    if (actu) {
      setEditingActu(actu);
      setFormData({
        titre: actu.titre,
        extrait: actu.extrait,
        contenu: actu.contenu,
        categorie: actu.categorie,
        image: actu.image,
        visible: actu.visible !== false
      });
    } else {
      setEditingActu(null);
      setFormData({
        titre: '',
        extrait: '',
        contenu: '',
        categorie: 'Actualité',
        image: '',
        visible: true
      });
    }
    setShowModal(true);
    setError('');
    setSuccess('');
  };

  const fermerModal = () => {
    setShowModal(false);
    setEditingActu(null);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.titre || !formData.extrait || !formData.contenu) {
      setError('Veuillez remplir tous les champs obligatoires');
      return;
    }

    try {
      const payload = {
        ...formData,
        date: editingActu
          ? editingActu.date
          : new Date().toLocaleDateString('fr-FR', {
              day: '2-digit',
              month: 'long',
              year: 'numeric',
            }),
      };

      const updated = await saveActualite(payload, editingActu?.id ?? null);
      setActualites(updated);
      setSuccess(editingActu ? 'Actualité modifiée avec succès !' : 'Actualité ajoutée avec succès !');

      setTimeout(() => {
        fermerModal();
        setSuccess('');
      }, 1000);
    } catch (err) {
      setError(err.message || 'Erreur lors de l\'enregistrement');
    }
  };

  const supprimerActualite = async (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette actualité ?')) {
      try {
        const updated = await deleteActualite(id);
        setActualites(updated);
        setSuccess('Actualité supprimée');
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError(err.message || 'Erreur lors de la suppression');
      }
    }
  };

  const toggleVisible = async (id) => {
    const item = actualites.find(a => a.id === id);
    if (!item) return;
    try {
      const updated = await toggleActualiteVisible(id, item.visible !== false);
      setActualites(updated);
    } catch (err) {
      setError(err.message || 'Erreur lors de la mise à jour');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* En-tête */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 sm:mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Gestion des Actualités</h1>
            <p className="mt-1 sm:mt-2 text-sm sm:text-base text-gray-600">
              Publiez et gérez les actualités visibles sur le site public
            </p>
          </div>
          <button
            onClick={() => ouvrirModal()}
            className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl whitespace-nowrap"
          >
            <Plus size={20} />
            <span className="text-sm sm:text-base">Nouvelle actualité</span>
          </button>
        </div>

        {/* Message de succès */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded-r-lg">
            {success}
          </div>
        )}

        {/* Liste des actualités */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {actualites.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <ImageIcon size={48} className="mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium mb-2">Aucune actualité</p>
              <p className="text-sm">Cliquez sur "Nouvelle actualité" pour commencer</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {actualites.map((actu) => (
                <div key={actu.id} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors">
                  {/* Version Mobile */}
                  <div className="lg:hidden">
                    <div className="flex gap-3 mb-3">
                      {/* Image miniature mobile */}
                      {actu.image && (
                        <div className="flex-shrink-0">
                          <img 
                            src={actu.image} 
                            alt={actu.titre}
                            className="w-20 h-20 object-cover rounded-lg shadow-sm"
                          />
                        </div>
                      )}
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold text-gray-900 mb-1 line-clamp-2">
                          {actu.titre}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {actu.categorie}
                          </span>
                          {!actu.visible && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              <EyeOff size={10} className="mr-1" />
                              Masqué
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Calendar size={12} />
                          <span>{actu.date}</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                      {actu.extrait}
                    </p>
                    
                    {/* Actions mobile - 3 boutons empilés */}
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => toggleVisible(actu.id)}
                        className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all shadow-sm ${
                          actu.visible 
                            ? 'bg-green-600 text-white hover:bg-green-700' 
                            : 'bg-gray-400 text-white hover:bg-gray-500'
                        }`}
                      >
                        {actu.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                        <span className="text-sm">
                          {actu.visible ? 'Masquer' : 'Afficher'}
                        </span>
                      </button>
                      <button
                        onClick={() => ouvrirModal(actu)}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all shadow-sm"
                      >
                        <Edit size={16} />
                        <span className="text-sm">Modifier</span>
                      </button>
                      <button
                        onClick={() => supprimerActualite(actu.id)}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-all shadow-sm"
                      >
                        <Trash2 size={16} />
                        <span className="text-sm">Supprimer</span>
                      </button>
                    </div>
                  </div>

                  {/* Version Desktop */}
                  <div className="hidden lg:flex gap-6">
                    {/* Image miniature */}
                    {actu.image && (
                      <div className="flex-shrink-0">
                        <img 
                          src={actu.image} 
                          alt={actu.titre}
                          className="w-32 h-24 object-cover rounded-lg shadow-sm"
                        />
                      </div>
                    )}

                    {/* Contenu */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900 truncate">
                          {actu.titre}
                        </h3>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {actu.categorie}
                        </span>
                        {!actu.visible && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            <EyeOff size={12} className="mr-1" />
                            Masqué
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {actu.extrait}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {actu.date}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 ml-4 flex-shrink-0">
                      <button
                        onClick={() => toggleVisible(actu.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all shadow-sm ${
                          actu.visible 
                            ? 'bg-green-600 text-white hover:bg-green-700' 
                            : 'bg-gray-400 text-white hover:bg-gray-500'
                        }`}
                      >
                        {actu.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                        <span className="text-sm whitespace-nowrap">
                          {actu.visible ? 'Masquer' : 'Afficher'}
                        </span>
                      </button>
                      <button
                        onClick={() => ouvrirModal(actu)}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all shadow-sm"
                      >
                        <Edit size={16} />
                        <span className="text-sm whitespace-nowrap">Modifier</span>
                      </button>
                      <button
                        onClick={() => supprimerActualite(actu.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-all shadow-sm"
                      >
                        <Trash2 size={16} />
                        <span className="text-sm whitespace-nowrap">Supprimer</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal d'ajout/édition */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full my-8 shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingActu ? 'Modifier l\'actualité' : 'Nouvelle actualité'}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Les champs marqués d'un * sont obligatoires
                  </p>
                </div>
                <button
                  onClick={fermerModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Erreur */}
              {error && (
                <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-start gap-3">
                  <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {/* Titre */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Titre de l'actualité *
                </label>
                <input
                  type="text"
                  name="titre"
                  value={formData.titre}
                  onChange={handleInputChange}
                  placeholder="Ex: Lancement des travaux de bitumage..."
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                />
              </div>

              {/* Catégorie */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Catégorie *
                </label>
                <select
                  name="categorie"
                  value={formData.categorie}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Image */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Image de couverture
                </label>
                <div className="mt-2">
                  {formData.image && (
                    <div className="mb-4">
                      <img 
                        src={formData.image} 
                        alt="Aperçu" 
                        className="w-full h-64 object-cover rounded-lg shadow-md"
                      />
                    </div>
                  )}
                  <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-green-500 hover:bg-green-50 transition-all">
                    <div className="text-center">
                      <ImageIcon size={32} className="mx-auto mb-2 text-gray-400" />
                      <span className="text-sm text-gray-600">
                        Cliquez pour choisir une image (max 5 MB)
                      </span>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Extrait */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Extrait (résumé court) *
                </label>
                <textarea
                  name="extrait"
                  value={formData.extrait}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Un court résumé qui apparaîtra dans la liste des actualités..."
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all resize-none"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.extrait.length} caractères
                </p>
              </div>

              {/* Contenu */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Contenu complet *
                </label>
                <textarea
                  name="contenu"
                  value={formData.contenu}
                  onChange={handleInputChange}
                  rows={12}
                  placeholder="Le contenu détaillé de l'actualité..."
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all resize-none font-mono text-sm"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.contenu.length} caractères
                </p>
              </div>

              {/* Visible */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="visible"
                  name="visible"
                  checked={formData.visible}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
                />
                <label htmlFor="visible" className="text-sm font-medium text-gray-700">
                  Publier cette actualité (visible sur le site public)
                </label>
              </div>

              {/* Boutons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl"
                >
                  <Save size={20} />
                  {editingActu ? 'Mettre à jour' : 'Publier'}
                </button>
                <button
                  type="button"
                  onClick={fermerModal}
                  className="px-6 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
