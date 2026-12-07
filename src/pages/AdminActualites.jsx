import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, EyeOff, X, AlertCircle, Image as ImageIcon, Calendar, Save } from 'lucide-react';
import AdminNavbar from '../components/AdminNavbar';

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

  const chargerActualites = () => {
    const stored = localStorage.getItem('actualites_publiques');
    if (stored) {
      setActualites(JSON.parse(stored));
    } else {
      setActualites([]);
    }
  };

  const sauvegarderActualites = (nouvelles) => {
    localStorage.setItem('actualites_publiques', JSON.stringify(nouvelles));
    setActualites(nouvelles);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('L\'image est trop volumineuse (max 5 MB)');
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          image: reader.result
        }));
        setError('');
      };
      reader.readAsDataURL(file);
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

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.titre || !formData.extrait || !formData.contenu) {
      setError('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const nouvelleActu = {
      ...formData,
      id: editingActu ? editingActu.id : Date.now(),
      date: editingActu ? editingActu.date : new Date().toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
    };

    let nouvellesActus;
    if (editingActu) {
      nouvellesActus = actualites.map(a => a.id === editingActu.id ? nouvelleActu : a);
      setSuccess('Actualité modifiée avec succès !');
    } else {
      nouvellesActus = [nouvelleActu, ...actualites];
      setSuccess('Actualité ajoutée avec succès !');
    }

    sauvegarderActualites(nouvellesActus);
    
    setTimeout(() => {
      fermerModal();
      setSuccess('');
    }, 1500);
  };

  const supprimerActualite = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette actualité ?')) {
      const nouvelles = actualites.filter(a => a.id !== id);
      sauvegarderActualites(nouvelles);
      setSuccess('Actualité supprimée');
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  const toggleVisible = (id) => {
    const nouvelles = actualites.map(a => 
      a.id === id ? { ...a, visible: !a.visible } : a
    );
    sauvegarderActualites(nouvelles);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* En-tête */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestion des Actualités</h1>
            <p className="mt-2 text-gray-600">
              Publiez et gérez les actualités visibles sur le site public
            </p>
          </div>
          <button
            onClick={() => ouvrirModal()}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl"
          >
            <Plus size={20} />
            Nouvelle actualité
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
                <div key={actu.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex gap-6">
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
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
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
                          <p className="text-sm text-gray-600 mb-2 line-clamp-2">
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
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleVisible(actu.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              actu.visible 
                                ? 'text-green-600 hover:bg-green-50' 
                                : 'text-gray-400 hover:bg-gray-100'
                            }`}
                            title={actu.visible ? 'Masquer' : 'Afficher'}
                          >
                            {actu.visible ? <Eye size={18} /> : <EyeOff size={18} />}
                          </button>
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
