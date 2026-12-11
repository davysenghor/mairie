import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, Calendar, MapPin, Users, DollarSign, Upload, Image as ImageIcon } from 'lucide-react';
import AdminNavbar from '../components/AdminNavbar';
import Toast from '../components/Toast';
import { fetchAdminRealisations, saveRealisation, deleteRealisation } from '../services/supabaseContent';

export default function AdminRealisations() {
  const [realisations, setRealisations] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    categorie: 'infrastructure',
    date: '',
    lieu: '',
    budget: '',
    beneficiaires: '',
    statut: 'planifie',
    image: ''
  });

  const categories = [
    { value: 'infrastructure', label: 'Infrastructure' },
    { value: 'education', label: 'Éducation' },
    { value: 'sante', label: 'Santé' },
    { value: 'eau', label: 'Eau & Assainissement' },
    { value: 'economie', label: 'Développement Économique' },
    { value: 'culture', label: 'Culture & Sport' },
  ];

  const statuts = [
    { value: 'planifie', label: 'Planifié' },
    { value: 'en_cours', label: 'En cours' },
    { value: 'termine', label: 'Terminé' }
  ];

  useEffect(() => {
    chargerRealisations();
  }, []);

  const chargerRealisations = async () => {
    try {
      const data = await fetchAdminRealisations();
      setRealisations(data);
    } catch (err) {
      console.error('Erreur chargement réalisations:', err);
      alert('Une erreur est survenue lors du chargement des réalisations.');
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Vérifier le type de fichier
      if (!file.type.startsWith('image/')) {
        alert('Veuillez sélectionner un fichier image');
        return;
      }
      
      // Vérifier la taille (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('L\'image ne doit pas dépasser 5MB');
        return;
      }

      // Créer un aperçu
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData({...formData, image: reader.result});
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await saveRealisation(formData, editingId);
      setToast({
        message: editingId ? 'Réalisation modifiée avec succès !' : 'Réalisation ajoutée avec succès !',
        type: 'success'
      });
      await chargerRealisations();
      resetForm();
    } catch (error) {
      console.error('Erreur sauvegarde:', error);
      setToast({
        message: 'Une erreur est survenue lors de l\'enregistrement.',
        type: 'error'
      });
    }
  };

  const handleEdit = (realisation) => {
    setFormData(realisation);
    setEditingId(realisation.id);
    setIsEditing(true);
    setImagePreview(realisation.image || null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Confirmer la suppression de cette réalisation ?')) {
      try {
        await deleteRealisation(id);
        await chargerRealisations();
        setToast({
          message: 'Réalisation supprimée avec succès !',
          type: 'success'
        });
      } catch (error) {
        console.error('Erreur suppression:', error);
        setToast({
          message: 'Une erreur est survenue lors de la suppression.',
          type: 'error'
        });
      }
    }
  };

  const resetForm = () => {
    setFormData({
      titre: '',
      description: '',
      categorie: 'infrastructure',
      date: '',
      lieu: '',
      budget: '',
      beneficiaires: '',
      statut: 'planifie',
      image: ''
    });
    setIsEditing(false);
    setEditingId(null);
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
            <h1 className="text-3xl font-bold text-gray-900">Gestion des Réalisations</h1>
            <p className="text-gray-600 mt-1">Ajoutez et gérez les projets réalisés par la commune</p>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 bg-senegal-green text-white rounded-lg hover:bg-senegal-green/90 transition-colors"
          >
            <Plus size={20} />
            Nouvelle réalisation
          </button>
        </div>

        {/* Formulaire d'édition/création */}
        {isEditing && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {editingId ? 'Modifier la réalisation' : 'Nouvelle réalisation'}
              </h2>
              <button
                onClick={resetForm}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Desktop: 2 colonnes */}
              <div className="hidden lg:grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Titre *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.titre}
                    onChange={(e) => setFormData({...formData, titre: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Catégorie *
                  </label>
                  <select
                    required
                    value={formData.categorie}
                    onChange={(e) => setFormData({...formData, categorie: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                  >
                    {categories.map(cat => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date de réalisation
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: 2024"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Lieu
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Centre-ville"
                    value={formData.lieu}
                    onChange={(e) => setFormData({...formData, lieu: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Budget (FCFA)
                  </label>
                  <input
                    type="number"
                    placeholder="Ex: 50000000"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bénéficiaires
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: 5000 habitants"
                    value={formData.beneficiaires}
                    onChange={(e) => setFormData({...formData, beneficiaires: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Statut *
                  </label>
                  <select
                    required
                    value={formData.statut}
                    onChange={(e) => setFormData({...formData, statut: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                  >
                    {statuts.map(st => (
                      <option key={st.value} value={st.value}>{st.label}</option>
                    ))}
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Image du projet
                  </label>
                  <div className="flex items-center gap-4">
                    <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-senegal-green hover:bg-gray-50 transition-colors">
                      <Upload size={20} className="text-gray-400" />
                      <span className="text-sm text-gray-600">
                        {imagePreview ? 'Changer l\'image' : 'Choisir une image'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {imagePreview && (
                    <div className="mt-3 relative">
                      <img
                        src={imagePreview}
                        alt="Aperçu"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview(null);
                          setFormData({...formData, image: ''});
                        }}
                        className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full hover:bg-red-700"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}
                  <p className="text-xs text-gray-500 mt-2">
                    Format accepté : JPG, PNG, GIF (max 5MB)
                  </p>
                </div>
              </div>

              {/* Mobile: 1 colonne */}
              <div className="lg:hidden space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Titre *</label>
                  <input
                    type="text"
                    required
                    value={formData.titre}
                    onChange={(e) => setFormData({...formData, titre: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Catégorie *</label>
                  <select
                    required
                    value={formData.categorie}
                    onChange={(e) => setFormData({...formData, categorie: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    {categories.map(cat => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <input
                    type="text"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Lieu</label>
                  <input
                    type="text"
                    value={formData.lieu}
                    onChange={(e) => setFormData({...formData, lieu: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Budget (FCFA)</label>
                  <input
                    type="number"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bénéficiaires</label>
                  <input
                    type="text"
                    value={formData.beneficiaires}
                    onChange={(e) => setFormData({...formData, beneficiaires: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Statut *</label>
                  <select
                    required
                    value={formData.statut}
                    onChange={(e) => setFormData({...formData, statut: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    {statuts.map(st => (
                      <option key={st.value} value={st.value}>{st.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Image du projet</label>
                  <label className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-senegal-green hover:bg-gray-50">
                    <Upload size={18} className="text-gray-400" />
                    <span className="text-sm text-gray-600">
                      {imagePreview ? 'Changer' : 'Choisir une image'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                  {imagePreview && (
                    <div className="mt-2 relative">
                      <img src={imagePreview} alt="Aperçu" className="w-full h-32 object-cover rounded-lg" />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview(null);
                          setFormData({...formData, image: ''});
                        }}
                        className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                  placeholder="Décrivez le projet..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-senegal-green text-white rounded-lg hover:bg-senegal-green/90 transition-colors"
                >
                  <Save size={20} />
                  {editingId ? 'Mettre à jour' : 'Enregistrer'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Liste desktop - Tableau */}
        <div className="hidden lg:block bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Titre</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Catégorie</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Budget</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {realisations.map((realisation) => (
                <tr key={realisation.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{realisation.titre}</div>
                    <div className="text-sm text-gray-500 truncate max-w-xs">{realisation.description}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {categories.find(c => c.value === realisation.categorie)?.label}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{realisation.date || '-'}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {realisation.budget ? `${Number(realisation.budget).toLocaleString('fr-FR')} FCFA` : '-'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      realisation.statut === 'termine' ? 'bg-green-100 text-green-800' :
                      realisation.statut === 'en_cours' ? 'bg-orange-100 text-orange-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {statuts.find(s => s.value === realisation.statut)?.label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(realisation)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Modifier"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(realisation.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Liste mobile - Cards */}
        <div className="lg:hidden space-y-4">
          {realisations.map((realisation) => (
            <div key={realisation.id} className="bg-white rounded-lg shadow-md p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{realisation.titre}</h3>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                    realisation.statut === 'termine' ? 'bg-green-100 text-green-800' :
                    realisation.statut === 'en_cours' ? 'bg-orange-100 text-orange-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {statuts.find(s => s.value === realisation.statut)?.label}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(realisation)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(realisation.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{realisation.description}</p>
              
              <div className="space-y-1 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Calendar size={14} />
                  <span>{realisation.date || 'Date non spécifiée'}</span>
                </div>
                {realisation.budget && (
                  <div className="flex items-center gap-2">
                    <DollarSign size={14} />
                    <span>{Number(realisation.budget).toLocaleString('fr-FR')} FCFA</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {realisations.length === 0 && !isEditing && (
          <div className="text-center py-16 bg-white rounded-xl">
            <p className="text-gray-500 text-lg mb-4">Aucune réalisation enregistrée</p>
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-senegal-green text-white rounded-lg hover:bg-senegal-green/90"
            >
              <Plus size={20} />
              Ajouter la première réalisation
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
