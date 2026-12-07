import { useState, useEffect } from 'react';
import AdminNavbar from '../components/AdminNavbar';
import { Plus, Edit2, Trash2, Save, X, Shield, User } from 'lucide-react';

export default function AdminAgents() {
  const [agents, setAgents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingAgent, setEditingAgent] = useState(null);
  const [formData, setFormData] = useState({
    id: '',
    nom: '',
    email: '',
    telephone: '',
    role: 'agent',
    departement: '',
    actif: true
  });

  useEffect(() => {
    chargerAgents();
  }, []);

  const chargerAgents = () => {
    const agentsStockes = localStorage.getItem('agents');
    if (agentsStockes) {
      setAgents(JSON.parse(agentsStockes));
    } else {
      // Agent par défaut
      const agentDefaut = {
        id: '1',
        nom: 'Administrateur',
        email: 'admin@tanaff.sn',
        telephone: '77 123 45 67',
        role: 'administrateur',
        departement: 'Direction',
        actif: true
      };
      setAgents([agentDefaut]);
      localStorage.setItem('agents', JSON.stringify([agentDefaut]));
    }
  };

  const sauvegarderAgents = (nouveauxAgents) => {
    localStorage.setItem('agents', JSON.stringify(nouveauxAgents));
    setAgents(nouveauxAgents);
  };

  const ouvrirModal = (agent = null) => {
    if (agent) {
      setEditingAgent(agent);
      setFormData(agent);
    } else {
      setEditingAgent(null);
      setFormData({
        id: Date.now().toString(),
        nom: '',
        email: '',
        telephone: '',
        role: 'agent',
        departement: '',
        actif: true
      });
    }
    setShowModal(true);
  };

  const fermerModal = () => {
    setShowModal(false);
    setEditingAgent(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingAgent) {
      const nouveauxAgents = agents.map(a => 
        a.id === editingAgent.id ? formData : a
      );
      sauvegarderAgents(nouveauxAgents);
    } else {
      sauvegarderAgents([...agents, formData]);
    }
    
    fermerModal();
  };

  const supprimerAgent = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet agent ?')) {
      const nouveauxAgents = agents.filter(a => a.id !== id);
      sauvegarderAgents(nouveauxAgents);
    }
  };

  const toggleActif = (id) => {
    const nouveauxAgents = agents.map(a => 
      a.id === id ? { ...a, actif: !a.actif } : a
    );
    sauvegarderAgents(nouveauxAgents);
  };

  const roles = [
    { value: 'administrateur', label: 'Administrateur', color: 'bg-red-100 text-red-800' },
    { value: 'responsable', label: 'Responsable', color: 'bg-blue-100 text-blue-800' },
    { value: 'agent', label: 'Agent', color: 'bg-green-100 text-green-800' }
  ];

  const getRoleBadge = (role) => {
    const r = roles.find(r => r.value === role);
    return r ? r.color : 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar />

      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Gestion des Agents</h1>
              <p className="mt-2 text-gray-600">Gérer les comptes des agents administratifs</p>
            </div>
            <button
              onClick={() => ouvrirModal()}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Ajouter un agent
            </button>
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total agents</p>
                  <p className="text-3xl font-bold text-gray-900">{agents.length}</p>
                </div>
                <User className="w-10 h-10 text-gray-400" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Actifs</p>
                  <p className="text-3xl font-bold text-green-600">
                    {agents.filter(a => a.actif).length}
                  </p>
                </div>
                <Shield className="w-10 h-10 text-green-400" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Administrateurs</p>
                  <p className="text-3xl font-bold text-red-600">
                    {agents.filter(a => a.role === 'administrateur').length}
                  </p>
                </div>
                <Shield className="w-10 h-10 text-red-400" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Responsables</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {agents.filter(a => a.role === 'responsable').length}
                  </p>
                </div>
                <Shield className="w-10 h-10 text-blue-400" />
              </div>
            </div>
          </div>

          {/* Liste des agents */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Département</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rôle</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {agents.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                      Aucun agent trouvé
                    </td>
                  </tr>
                ) : (
                  agents.map((agent) => (
                    <tr key={agent.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                            <User className="w-5 h-5 text-green-600" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{agent.nom}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{agent.email}</div>
                        <div className="text-sm text-gray-500">{agent.telephone}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {agent.departement || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleBadge(agent.role)}`}>
                          {roles.find(r => r.value === agent.role)?.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => toggleActif(agent.id)}
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            agent.actif 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {agent.actif ? 'Actif' : 'Inactif'}
                        </button>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <div className="flex gap-2">
                          <button
                            onClick={() => ouvrirModal(agent)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => supprimerAgent(agent.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingAgent ? 'Modifier l\'agent' : 'Nouvel agent'}
                </h2>
                <button onClick={fermerModal} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.telephone}
                      onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Département
                    </label>
                    <input
                      type="text"
                      value={formData.departement}
                      onChange={(e) => setFormData({ ...formData, departement: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rôle *
                  </label>
                  <select
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    {roles.map(r => (
                      <option key={r.value} value={r.value}>{r.label}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="actif"
                    checked={formData.actif}
                    onChange={(e) => setFormData({ ...formData, actif: e.target.checked })}
                    className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                  />
                  <label htmlFor="actif" className="text-sm text-gray-700">
                    Compte actif
                  </label>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Save className="w-5 h-5" />
                    {editingAgent ? 'Modifier' : 'Ajouter'}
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
