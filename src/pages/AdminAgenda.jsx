import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, EyeOff, X, AlertCircle, Image as ImageIcon, Calendar as CalendarIcon, MapPin, Clock, Save } from 'lucide-react';
import AdminNavbar from '../components/AdminNavbar';
import {
  fetchAdminAgenda,
  saveAgendaEvent,
  deleteAgendaEvent,
  toggleAgendaVisible,
  uploadPublicFile,
} from '../services/supabaseContent';

export default function AdminAgenda() {
  const [evenements, setEvenements] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    date: '',
    heure: '',
    lieu: '',
    type: 'Événement',
    image: '',
    visible: true
  });

  const typesEvenement = [
    'Événement',
    'Réunion',
    'Conseil Municipal',
    'Cérémonie',
    'Fête',
    'Marché',
    'Formation',
    'Consultation publique'
  ];

  useEffect(() => {
    chargerEvenements();
  }, []);

  const chargerEvenements = async () => {
    try {
      const items = await fetchAdminAgenda();
      setEvenements(items);
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement de l\'agenda');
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
        const url = await uploadPublicFile(file, 'agenda');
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

  const ouvrirModal = (event = null) => {
    if (event) {
      setEditingEvent(event);
      setFormData({
        titre: event.titre,
        description: event.description,
        date: event.date,
        heure: event.heure || '',
        lieu: event.lieu,
        type: event.type,
        image: event.image || '',
        visible: event.visible !== false
      });
    } else {
      setEditingEvent(null);
      setFormData({
        titre: '',
        description: '',
        date: '',
        heure: '',
        lieu: '',
        type: 'Événement',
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
    setEditingEvent(null);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.titre || !formData.date || !formData.lieu) {
      setError('Veuillez remplir tous les champs obligatoires');
      return;
    }

    try {
      const updated = await saveAgendaEvent(formData, editingEvent?.id ?? null);
      setEvenements(updated);
      setSuccess(editingEvent ? 'Événement modifié avec succès !' : 'Événement ajouté avec succès !');

      setTimeout(() => {
        fermerModal();
        setSuccess('');
      }, 1000);
    } catch (err) {
      setError(err.message || 'Erreur lors de l\'enregistrement');
    }
  };

  const supprimerEvenement = async (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      try {
        const updated = await deleteAgendaEvent(id);
        setEvenements(updated);
        setSuccess('Événement supprimé');
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError(err.message || 'Erreur lors de la suppression');
      }
    }
  };

  const toggleVisible = async (id) => {
    const item = evenements.find(e => e.id === id);
    if (!item) return;
    try {
      const updated = await toggleAgendaVisible(id, item.visible !== false);
      setEvenements(updated);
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
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Gestion de l'Agenda</h1>
            <p className="mt-1 sm:mt-2 text-sm sm:text-base text-gray-600">
              Ajoutez et gérez les événements visibles sur le site public
            </p>
          </div>
          <button
            onClick={() => ouvrirModal()}
            className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors shadow-lg hover:shadow-xl whitespace-nowrap"
          >
            <Plus size={20} />
            <span className="text-sm sm:text-base">Nouvel événement</span>
          </button>
        </div>

        {/* Message de succès */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded-r-lg">
            {success}
          </div>
        )}

        {/* Liste des événements */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {evenements.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <CalendarIcon size={48} className="mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium mb-2">Aucun événement</p>
              <p className="text-sm">Cliquez sur "Nouvel événement" pour commencer</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {evenements.map((event) => (
                <div key={event.id} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors">
                  {/* Version Mobile */}
                  <div className="lg:hidden">
                    <div className="flex gap-3 mb-3">
                      {/* Image miniature mobile */}
                      {event.image && (
                        <div className="flex-shrink-0">
                          <img 
                            src={event.image} 
                            alt={event.titre}
                            className="w-20 h-20 object-cover rounded-lg shadow-sm"
                          />
                        </div>
                      )}
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold text-gray-900 mb-1 line-clamp-2">
                          {event.titre}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                            {event.type}
                          </span>
                          {!event.visible && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              <EyeOff size={10} className="mr-1" />
                              Masqué
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                      {event.description}
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <CalendarIcon size={12} />
                        {event.date}
                      </span>
                      {event.heure && (
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {event.heure}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <MapPin size={12} />
                        {event.lieu}
                      </span>
                    </div>
                    
                    {/* Actions mobile - 3 boutons empilés */}
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => toggleVisible(event.id)}
                        className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all shadow-sm ${
                          event.visible 
                            ? 'bg-green-600 text-white hover:bg-green-700' 
                            : 'bg-gray-400 text-white hover:bg-gray-500'
                        }`}
                      >
                        {event.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                        <span className="text-sm">
                          {event.visible ? 'Masquer' : 'Afficher'}
                        </span>
                      </button>
                      <button
                        onClick={() => ouvrirModal(event)}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all shadow-sm"
                      >
                        <Edit size={16} />
                        <span className="text-sm">Modifier</span>
                      </button>
                      <button
                        onClick={() => supprimerEvenement(event.id)}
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
                    {event.image && (
                      <div className="flex-shrink-0">
                        <img 
                          src={event.image} 
                          alt={event.titre}
                          className="w-32 h-24 object-cover rounded-lg shadow-sm"
                        />
                      </div>
                    )}

                    {/* Contenu */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900 truncate">
                          {event.titre}
                        </h3>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                          {event.type}
                        </span>
                        {!event.visible && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            <EyeOff size={12} className="mr-1" />
                            Masqué
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {event.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <CalendarIcon size={14} />
                          {event.date}
                        </span>
                        {event.heure && (
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {event.heure}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {event.lieu}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 ml-4 flex-shrink-0">
                      <button
                        onClick={() => toggleVisible(event.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all shadow-sm ${
                          event.visible 
                            ? 'bg-green-600 text-white hover:bg-green-700' 
                            : 'bg-gray-400 text-white hover:bg-gray-500'
                        }`}
                      >
                        {event.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                        <span className="text-sm whitespace-nowrap">
                          {event.visible ? 'Masquer' : 'Afficher'}
                        </span>
                      </button>
                      <button
                        onClick={() => ouvrirModal(event)}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all shadow-sm"
                      >
                        <Edit size={16} />
                        <span className="text-sm whitespace-nowrap">Modifier</span>
                      </button>
                      <button
                        onClick={() => supprimerEvenement(event.id)}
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
          <div className="bg-white rounded-2xl max-w-3xl w-full my-8 shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingEvent ? 'Modifier l\'événement' : 'Nouvel événement'}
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Titre */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Titre de l'événement *
                  </label>
                  <input
                    type="text"
                    name="titre"
                    value={formData.titre}
                    onChange={handleInputChange}
                    placeholder="Ex: Réunion du Conseil Municipal"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
                  />
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
                  />
                </div>

                {/* Heure */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Heure
                  </label>
                  <input
                    type="time"
                    name="heure"
                    value={formData.heure}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
                  />
                </div>

                {/* Lieu */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Lieu *
                  </label>
                  <input
                    type="text"
                    name="lieu"
                    value={formData.lieu}
                    onChange={handleInputChange}
                    placeholder="Ex: Mairie de Tanaff"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
                  />
                </div>

                {/* Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Type d'événement *
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
                  >
                    {typesEvenement.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Image */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Image (optionnelle)
                </label>
                <div className="mt-2">
                  {formData.image && (
                    <div className="mb-4">
                      <img 
                        src={formData.image} 
                        alt="Aperçu" 
                        className="w-full h-48 object-cover rounded-lg shadow-md"
                      />
                    </div>
                  )}
                  <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all">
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

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={5}
                  placeholder="Décrivez l'événement..."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all resize-none"
                />
              </div>

              {/* Visible */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="visible"
                  name="visible"
                  checked={formData.visible}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                />
                <label htmlFor="visible" className="text-sm font-medium text-gray-700">
                  Publier cet événement (visible sur le site public)
                </label>
              </div>

              {/* Boutons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors shadow-lg hover:shadow-xl"
                >
                  <Save size={20} />
                  {editingEvent ? 'Mettre à jour' : 'Publier'}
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
