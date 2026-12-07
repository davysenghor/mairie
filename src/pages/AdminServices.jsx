import { useState, useEffect } from 'react';
import AdminNavbar from '../components/AdminNavbar';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    id: '',
    titre: '',
    description: '',
    icone: 'FileText',
    couleur: 'green',
    lien: ''
  });

  useEffect(() => {
    chargerServices();
  }, []);

  const chargerServices = () => {
    const servicesStockes = localStorage.getItem('services');
    if (servicesStockes) {
      setServices(JSON.parse(servicesStockes));
    }
  };

  const sauvegarderServices = (nouveauxServices) => {
    localStorage.setItem('services', JSON.stringify(nouveauxServices));
    setServices(nouveauxServices);
  };

  const ouvrirModal = (service = null) => {
    if (service) {
      setEditingService(service);
      setFormData(service);
    } else {
      setEditingService(null);
      setFormData({
        id: Date.now().toString(),
        titre: '',
        description: '',
        icone: 'FileText',
        couleur: 'green',
        lien: ''
      });
    }
    setShowModal(true);
  };

  const fermerModal = () => {
    setShowModal(false);
    setEditingService(null);
    setFormData({
      id: '',
      titre: '',
      description: '',
      icone: 'FileText',
      couleur: 'green',
      lien: ''
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingService) {
      // Modifier
      const nouveauxServices = services.map(s => 
        s.id === editingService.id ? formData : s
      );
      sauvegarderServices(nouveauxServices);
    } else {
      // Ajouter
      sauvegarderServices([...services, formData]);
    }
    
    fermerModal();
  };

  const supprimerService = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce service ?')) {
      const nouveauxServices = services.filter(s => s.id !== id);
      sauvegarderServices(nouveauxServices);
    }
  };

  const icones = ['FileText', 'Users', 'Calendar', 'DollarSign', 'MapPin', 'Phone', 'Mail'];
  const couleurs = ['green', 'blue', 'red', 'yellow', 'purple', 'indigo', 'pink'];

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar />

      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Gestion des Services</h1>
              <p className="mt-2 text-gray-600">Gérer les services proposés par la mairie</p>
            </div>
            <button
              onClick={() => ouvrirModal()}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Ajouter un service
            </button>
          </div>

          {/* Liste des services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.length === 0 ? (
              <div className="col-span-full text-center py-12 text-gray-500">
                Aucun service ajouté. Cliquez sur "Ajouter un service" pour commencer.
              </div>
            ) : (
              services.map((service) => (
                <div key={service.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-${service.couleur}-100 flex items-center justify-center`}>
                      <span className={`text-${service.couleur}-600 text-xl`}>📄</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => ouvrirModal(service)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => supprimerService(service.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{service.titre}</h3>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  {service.lien && (
                    <a
                      href={service.lien}
                      className="text-sm text-green-600 hover:text-green-700 font-medium"
                    >
                      En savoir plus →
                    </a>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingService ? 'Modifier le service' : 'Nouveau service'}
                </h2>
                <button
                  onClick={fermerModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Titre du service *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.titre}
                    onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Lien (optionnel)
                  </label>
                  <input
                    type="text"
                    value={formData.lien}
                    onChange={(e) => setFormData({ ...formData, lien: e.target.value })}
                    placeholder="/services/nom-du-service"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Couleur
                  </label>
                  <div className="grid grid-cols-7 gap-3">
                    {couleurs.map((couleur) => (
                      <button
                        key={couleur}
                        type="button"
                        onClick={() => setFormData({ ...formData, couleur })}
                        className={`w-12 h-12 rounded-lg bg-${couleur}-500 hover:scale-110 transition-transform ${
                          formData.couleur === couleur ? 'ring-4 ring-offset-2 ring-gray-300' : ''
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Save className="w-5 h-5" />
                    {editingService ? 'Modifier' : 'Ajouter'}
                  </button>
                  <button
                    type="button"
                    onClick={fermerModal}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
