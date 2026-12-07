import { useState, useEffect } from 'react';
import { Upload, FileText, Trash2, Download, Eye, EyeOff, Plus, X, AlertCircle, Save, File } from 'lucide-react';
import AdminNavbar from '../components/AdminNavbar';
import {
  fetchAdminDocuments,
  saveDocument,
  deleteDocument,
  toggleDocumentVisible,
  uploadPublicFile,
} from '../services/supabaseContent';

export default function AdminDocuments() {
  const [documents, setDocuments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingDoc, setEditingDoc] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    categorie: 'Documents Officiels',
    fichier: '',
    fichierNom: '',
    visible: true
  });

  const categories = [
    'Documents Officiels',
    'Comptes-rendus',
    'Bulletins Municipaux',
    'Règlements',
    'Délibérations',
    'Budget',
    'Marchés publics',
    'Urbanisme'
  ];

  useEffect(() => {
    chargerDocuments();
  }, []);

  const chargerDocuments = async () => {
    try {
      const items = await fetchAdminDocuments();
      setDocuments(items);
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des documents');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError('Le fichier est trop volumineux (max 10 MB)');
        return;
      }

      try {
        const url = await uploadPublicFile(file, 'documents');
        setFormData(prev => ({
          ...prev,
          fichier: url,
          fichierNom: file.name
        }));
        setError('');
      } catch (err) {
        setError(err.message || 'Erreur lors de l\'upload du fichier');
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
        titre: '',
        description: '',
        categorie: 'Documents Officiels',
        fichier: '',
        fichierNom: '',
        visible: true
      });
    }
    setShowModal(true);
    setError('');
    setSuccess('');
  };

  const fermerModal = () => {
    setShowModal(false);
    setEditingDoc(null);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.titre || !formData.categorie) {
      setError('Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (!editingDoc && !formData.fichier) {
      setError('Veuillez choisir un fichier');
      return;
    }

    try {
      const payload = {
        ...formData,
        dateAjout: editingDoc ? editingDoc.dateAjout : new Date().toLocaleDateString('fr-FR'),
      };
      const updated = await saveDocument(payload, editingDoc?.id ?? null);
      setDocuments(updated);
      setSuccess(editingDoc ? 'Document modifié avec succès !' : 'Document ajouté avec succès !');

      setTimeout(() => {
        fermerModal();
        setSuccess('');
      }, 1000);
    } catch (err) {
      setError(err.message || 'Erreur lors de l\'enregistrement');
    }
  };

  const supprimerDocument = async (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce document ?')) {
      try {
        const updated = await deleteDocument(id);
        setDocuments(updated);
        setSuccess('Document supprimé');
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError(err.message || 'Erreur lors de la suppression');
      }
    }
  };

  const toggleVisible = async (id) => {
    const item = documents.find(d => d.id === id);
    if (!item) return;
    try {
      const updated = await toggleDocumentVisible(id, item.visible !== false);
      setDocuments(updated);
    } catch (err) {
      setError(err.message || 'Erreur lors de la mise à jour');
    }
  };

  const telechargerDocument = (doc) => {
    if (doc.fichier) {
      const link = document.createElement('a');
      link.href = doc.fichier;
      link.download = doc.fichierNom;
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* En-tête */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestion des Documents</h1>
            <p className="mt-2 text-gray-600">
              Ajoutez et gérez les documents officiels visibles sur le site public
            </p>
          </div>
          <button
            onClick={() => ouvrirModal()}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
          >
            <Plus size={20} />
            Nouveau document
          </button>
        </div>

        {/* Message de succès */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded-r-lg">
            {success}
          </div>
        )}

        {/* Liste des documents */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {documents.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <FileText size={48} className="mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium mb-2">Aucun document</p>
              <p className="text-sm">Cliquez sur "Nouveau document" pour commencer</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {documents.map((doc) => (
                <div key={doc.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      {/* Icône fichier */}
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <File size={24} className="text-blue-600" />
                      </div>

                      {/* Contenu */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-bold text-gray-900 truncate">
                            {doc.titre}
                          </h3>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {doc.categorie}
                          </span>
                          {!doc.visible && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              <EyeOff size={12} className="mr-1" />
                              Masqué
                            </span>
                          )}
                        </div>
                        {doc.description && (
                          <p className="text-sm text-gray-600 mb-2">
                            {doc.description}
                          </p>
                        )}
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>{doc.fichierNom}</span>
                          <span>Ajouté le {doc.dateAjout}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      {doc.fichier && (
                        <button
                          onClick={() => telechargerDocument(doc)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Télécharger"
                        >
                          <Download size={18} />
                        </button>
                      )}
                      <button
                        onClick={() => toggleVisible(doc.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          doc.visible 
                            ? 'text-green-600 hover:bg-green-50' 
                            : 'text-gray-400 hover:bg-gray-100'
                        }`}
                        title={doc.visible ? 'Masquer' : 'Afficher'}
                      >
                        {doc.visible ? <Eye size={18} /> : <EyeOff size={18} />}
                      </button>
                      <button
                        onClick={() => ouvrirModal(doc)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Modifier"
                      >
                        <FileText size={18} />
                      </button>
                      <button
                        onClick={() => supprimerDocument(doc.id)}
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

      {/* Modal d'ajout/édition */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full my-8 shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingDoc ? 'Modifier le document' : 'Nouveau document'}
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

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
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
                  Titre du document *
                </label>
                <input
                  type="text"
                  name="titre"
                  value={formData.titre}
                  onChange={handleInputChange}
                  placeholder="Ex: Budget 2024"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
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
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Description du document..."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                />
              </div>

              {/* Fichier */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Fichier {!editingDoc && '*'}
                </label>
                {formData.fichierNom && (
                  <div className="mb-3 p-3 bg-blue-50 rounded-lg flex items-center gap-2">
                    <File size={18} className="text-blue-600" />
                    <span className="text-sm text-blue-900">{formData.fichierNom}</span>
                  </div>
                )}
                <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all">
                  <div className="text-center">
                    <Upload size={32} className="mx-auto mb-2 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      Cliquez pour choisir un fichier (PDF, Word, Excel - max 10 MB)
                    </span>
                  </div>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.xls,.xlsx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Visible */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="visible"
                  name="visible"
                  checked={formData.visible}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="visible" className="text-sm font-medium text-gray-700">
                  Publier ce document (visible sur le site public)
                </label>
              </div>

              {/* Boutons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                >
                  <Save size={20} />
                  {editingDoc ? 'Mettre à jour' : 'Publier'}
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
