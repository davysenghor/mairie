import { useState, useEffect } from 'react';
import { Upload, FileText, Trash2, Download, Eye, Plus, X, AlertCircle } from 'lucide-react';
import AdminNavbar from '../components/AdminNavbar';
import { commune } from '../data/commune';

const CATEGORIES = [
  { id: 'comptes-rendus', label: 'Comptes-rendus', icon: '📋', description: 'Comptes-rendus des conseils municipaux' },
  { id: 'bulletins', label: 'Bulletins Municipaux', icon: '📰', description: 'Bulletins d\'information municipale' },
  { id: 'documents-officiels', label: 'Documents Officiels', icon: '📄', description: 'Documents administratifs officiels' }
];

export default function AdminDocuments() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  
  // Formulaire d'upload
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    categorie: '',
    fichier: null
  });
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Charger les documents (simulation - à remplacer par appel API)
  useEffect(() => {
    chargerDocuments();
  }, []);

  const chargerDocuments = () => {
    // TODO: Remplacer par appel API
    // Pour l'instant, on simule avec localStorage
    const stored = localStorage.getItem('admin_documents');
    if (stored) {
      setDocuments(JSON.parse(stored));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { // Max 10MB
        setUploadError('Le fichier est trop volumineux (max 10 MB)');
        return;
      }
      setFormData({ ...formData, fichier: file });
      setUploadError('');
    }
  };

  const handleUpload = (e) => {
    e.preventDefault();
    setUploadError('');
    
    if (!formData.titre || !formData.categorie || !formData.fichier) {
      setUploadError('Veuillez remplir tous les champs obligatoires');
      return;
    }

    // Simuler l'upload (en production, envoyer à l'API avec FormData)
    const newDoc = {
      id: Date.now(),
      titre: formData.titre,
      description: formData.description,
      categorie: formData.categorie,
      nomFichier: formData.fichier.name,
      taille: formData.fichier.size,
      dateAjout: new Date().toISOString(),
      url: '#' // En production, URL du fichier uploadé
    };

    const updated = [...documents, newDoc];
    setDocuments(updated);
    localStorage.setItem('admin_documents', JSON.stringify(updated));

    // Reset
    setFormData({ titre: '', description: '', categorie: '', fichier: null });
    setUploadSuccess(true);
    setTimeout(() => {
      setShowUploadModal(false);
      setUploadSuccess(false);
    }, 2000);
  };

  const supprimerDocument = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce document ?')) {
      const updated = documents.filter(d => d.id !== id);
      setDocuments(updated);
      localStorage.setItem('admin_documents', JSON.stringify(updated));
    }
  };

  const filteredDocs = selectedCategory 
    ? documents.filter(d => d.categorie === selectedCategory)
    : documents;

  const getDocsByCategory = (catId) => documents.filter(d => d.categorie === catId);

  const formatTaille = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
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
              <h1 className="text-3xl font-bold text-gray-900">Gestion des Documents</h1>
              <p className="mt-2 text-gray-600">Gérez les documents publics de la mairie</p>
            </div>
            <button
              onClick={() => setShowUploadModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-senegal-green text-white rounded-lg hover:bg-senegal-green/90 transition-colors font-medium"
            >
              <Plus size={20} />
              Ajouter un document
            </button>
          </div>

          {/* Statistiques par catégorie */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {CATEGORIES.map(cat => {
              const count = getDocsByCategory(cat.id).length;
              return (
                <div
                  key={cat.id}
                  onClick={() => setSelectedCategory(selectedCategory === cat.id ? '' : cat.id)}
                  className={`bg-white rounded-lg shadow p-6 cursor-pointer transition-all hover:shadow-md ${
                    selectedCategory === cat.id ? 'ring-2 ring-senegal-green' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="text-3xl mb-2">{cat.icon}</div>
                      <h3 className="font-semibold text-gray-900 mb-1">{cat.label}</h3>
                      <p className="text-sm text-gray-600 mb-3">{cat.description}</p>
                      <div className="text-2xl font-bold text-senegal-green">{count}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Liste des documents */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                {selectedCategory 
                  ? CATEGORIES.find(c => c.id === selectedCategory)?.label 
                  : 'Tous les documents'
                } ({filteredDocs.length})
              </h2>
            </div>

            {filteredDocs.length === 0 ? (
              <div className="p-12 text-center">
                <FileText size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500">Aucun document pour le moment</p>
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="mt-4 text-senegal-green hover:underline font-medium"
                >
                  Ajouter le premier document
                </button>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {filteredDocs.map(doc => (
                  <div key={doc.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-12 h-12 bg-senegal-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <FileText size={24} className="text-senegal-green" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{doc.titre}</h3>
                          {doc.description && (
                            <p className="text-sm text-gray-600 mb-2">{doc.description}</p>
                          )}
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <FileText size={14} />
                              {doc.nomFichier}
                            </span>
                            <span>{formatTaille(doc.taille)}</span>
                            <span>{formatDate(doc.dateAjout)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <button
                          onClick={() => alert('Télécharger: ' + doc.nomFichier)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Télécharger"
                        >
                          <Download size={18} />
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
      </div>

      {/* Modal Upload */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Ajouter un document</h2>
                <button
                  onClick={() => {
                    setShowUploadModal(false);
                    setUploadError('');
                    setUploadSuccess(false);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>

              {uploadSuccess && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                  <div className="text-green-600">✓</div>
                  <p className="text-green-700">Document ajouté avec succès !</p>
                </div>
              )}

              {uploadError && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                  <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 text-sm">{uploadError}</p>
                </div>
              )}

              <form onSubmit={handleUpload} className="space-y-6">
                {/* Catégorie */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Catégorie <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.categorie}
                    onChange={(e) => setFormData({ ...formData, categorie: e.target.value })}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-senegal-green"
                  >
                    <option value="">Sélectionnez une catégorie</option>
                    {CATEGORIES.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                {/* Titre */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Titre du document <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.titre}
                    onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
                    placeholder="Ex: Compte-rendu du conseil du 15 janvier 2024"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-senegal-green"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description (optionnelle)
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brève description du document..."
                    rows="3"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-senegal-green resize-none"
                  />
                </div>

                {/* Upload fichier */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fichier PDF <span className="text-red-500">*</span>
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-senegal-green transition-colors cursor-pointer">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileChange}
                      required
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <Upload size={40} className="mx-auto text-gray-400 mb-3" />
                      <p className="text-gray-700 font-medium mb-1">
                        {formData.fichier ? formData.fichier.name : 'Cliquez pour sélectionner un fichier'}
                      </p>
                      <p className="text-sm text-gray-500">
                        Format PDF uniquement • Max 10 MB
                      </p>
                    </label>
                  </div>
                </div>

                {/* Boutons */}
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowUploadModal(false);
                      setUploadError('');
                    }}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-senegal-green text-white rounded-lg hover:bg-senegal-green/90 transition-colors font-medium"
                  >
                    Ajouter le document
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
            © 2024 {commune.nomComplet} • Système de gestion des documents
          </p>
        </div>
      </footer>
    </div>
  );
}
