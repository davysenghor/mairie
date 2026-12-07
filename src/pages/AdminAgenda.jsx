import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, AlertCircle, Calendar, Clock, MapPin } from 'lucide-react';
import AdminNavbar from '../components/AdminNavbar';
import { commune } from '../data/commune';
import { agendaEvents } from '../data/agenda';

export default function AdminAgenda() {
  const [evenements, setEvenements] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    date: '',
    horaire: '',
    lieu: '',
    categorie: ''
  });

  const categories = ['Conseil Municipal', 'Cérémonie', 'Rencontre', 'Campagne', 'Formation', 'Culture', 'Sport', 'Autre'];

  useEffect(() => {
    chargerEvenements();
  }, []);

  const chargerEvenements = () => {
    const stored = localStorage.getItem('admin_agenda');
    if (stored) {
      setEvenements(JSON.parse(stored));
    } else {
      // Initialiser avec les données existantes
      const initData = agendaEvents.map((item, index) => ({
        ...item,
        id: index + 1
      }));
      setEvenements(initData);
      localStorage.setItem('admin_agenda', JSON.stringify(initData));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const ouvrirModal = (event = null) => {
    if (event) {
      setEditingEvent(event);
      // Convertir la date au format YYYY-MM-DD pour l'input
      const dateParts = event.date.split('/');
      const dateISO = `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;
      setFormData({
        titre: event.titre,
        description: event.description,
        date: dateISO,
        horaire: event.horaire,
        lieu: event.lieu,
        categorie: event.categorie
      });
    } else {
      setEditingEvent(null);
      setFormData({
        titre: '',
        description: '',
        date: '',
        horaire: '',
        lieu: '',
        categorie: ''
      });
    }
    setShowModal(true);
    setError('');
    setSuccess('');
  };

  const fermerModal = () => {
    setShowModal(false);
    setEditingEvent(null);
    setFormData({
      titre: '',
      description: '',
      date: '',
      horaire: '',
      lieu: '',
      categorie: ''
    });
    setError('');
    setSuccess('');
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  const getJourMois = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return {
      jour: date.getDate().toString().padStart(2, '0'),
      mois: date.toLocaleDateString('fr-FR', { month: 'short' }).toUpperCase()
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.titre || !formData.date || !formData.horaire || !formData.lieu || !formData.categorie) {
      setError('Veuillez remplir tous les champs obligatoires');
      setLoading(false);
      return;
    }

    try {
      let updatedEvents;
      const dateFormatted = new Date(formData.date).toLocaleDateString('fr-FR');
      const { jour, mois } = getJourMois(formData.date);

      if (editingEvent) {
        // Modification
        updatedEvents = evenements.map(evt => 
          evt.id === editingEvent.id 
            ? {
                ...evt,
                titre: formData.titre,
                description: formData.description,
                date: dateFormatted,
                horaire: formData.horaire,
                lieu: formData.lieu,
                categorie: formData.categorie,
                jour,
                mois
              }
            : evt
        );
        setSuccess('Événement modifié avec succès !');
      } else {
        // Création
        const newEvent = {
          id: evenements.length > 0 ? Math.max(...evenements.map(e => e.id)) + 1 : 1,
          titre: formData.titre,
          description: formData.description,
          date: dateFormatted,
          horaire: formData.horaire,
          lieu: formData.lieu,
          categorie: formData.categorie,
          jour,
          mois
        };
        updatedEvents = [...evenements, newEvent];
        setSuccess('Événement créé avec succès !');
      }

      // Trier par date (les plus récents en premier)
      updatedEvents.sort((a, b) => {
        const dateA = new Date(a.date.split('/').reverse().join('-'));
        const dateB = new Date(b.date.split('/').reverse().join('-'));
        return dateB - dateA;
      });

      setEvenements(updatedEvents);
      localStorage.setItem('admin_agenda', JSON.stringify(updatedEvents));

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

  const supprimerEvenement = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      const updated = evenements.filter(e => e.id !== id);
      setEvenements(updated);
      localStorage.setItem('admin_agenda', JSON.stringify(updated));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AdminNavbar />

      <div className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* En-tête */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Gestion de l'Agenda</h1>
              <p className="mt-2 text-gray-600">Créez et gérez les événements de la commune</p>
            </div>
            <button
              onClick={() => ouvrirModal()}
              className="flex items-center gap-2 px-6 py-3 bg-senegal-green text-white rounded-lg hover:bg-senegal-green/90 transition-colors font-medium"
            >
              <Plus size={20} />
              Nouvel événement
            </button>
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-sm text-gray-500 mb-1">Total</div>
              <div className="text-3xl font-bold text-gray-900">{evenements.length}</div>
            </div>
            {categories.slice(0, 3).map(cat => {
              const count = evenements.filter(e => e.categorie === cat).length;
              return (
                <div key={cat} className="bg-white rounded-lg shadow p-6">
                  <div className="text-sm text-gray-500 mb-1">{cat}</div>
                  <div className="text-3xl font-bold text-senegal-green">{count}</div>
                </div>
              );
            })}
          </div>

          {/* Liste des événements */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                Tous les événements ({evenements.length})
              </h2>
            </div>

            {evenements.length === 0 ? (
              <div className="p-12 text-center">
                <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500">Aucun événement pour le moment</p>
                <button
                  onClick={() => ouvrirModal()}
                  className="mt-4 text-senegal-green hover:underline font-medium"
                >
                  Créer le premier événement
                </button>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {evenements.map(evt => (
                  <div key={evt.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-4">
                      {/* Date */}
                      <div className="w-16 h-16 rounded-xl bg-senegal-green text-white flex flex-col items-center justify-center flex-shrink-0">
                        <span className="text-lg font-bold leading-none">{evt.jour}</span>
                        <span className="text-xs uppercase text-senegal-yellow">{evt.mois}</span>
                      </div>

                      {/* Contenu */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <span className="inline-block px-2 py-1 bg-senegal-green/10 text-senegal-green text-xs font-medium rounded mb-2">
                              {evt.categorie}
                            </span>
                            <h3 className="font-semibold text-gray-900 text-lg mb-1">{evt.titre}</h3>
                            <p className="text-sm text-gray-600 mb-3">{evt.description}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {evt.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {evt.horaire}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={14} />
                            {evt.lieu}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => ouvrirModal(evt)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Modifier"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => supprimerEvenement(evt.id)}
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
                  {editingEvent ? 'Modifier l\'événement' : 'Nouvel événement'}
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
                    placeholder="Ex: Conseil Municipal Ordinaire"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-senegal-green"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Description de l'événement..."
                    rows="4"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-senegal-green resize-none"
                  />
                </div>

                {/* Date et Horaire */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-senegal-green"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Horaire <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="horaire"
                      value={formData.horaire}
                      onChange={handleInputChange}
                      placeholder="Ex: 09h00 - 12h00"
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-senegal-green"
                    />
                  </div>
                </div>

                {/* Lieu */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Lieu <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="lieu"
                    value={formData.lieu}
                    onChange={handleInputChange}
                    placeholder="Ex: Hôtel de Ville, Salle de réunion"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-senegal-green"
                  />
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
                    {loading ? 'Enregistrement...' : (editingEvent ? 'Modifier' : 'Créer')}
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
            © 2024 {commune.nomComplet} • Gestion de l'agenda
          </p>
        </div>
      </footer>
    </div>
  );
}
