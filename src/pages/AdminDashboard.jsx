import { useState, useEffect } from 'react';
import { api } from '../config/api';
import { commune } from '../data/commune';
import { useAuth } from '../contexts/AuthContext';
import AdminNavbar from '../components/AdminNavbar';

export default function AdminDashboard() {
  const { agent, hasPermission } = useAuth();
  const [demandes, setDemandes] = useState([]);
  const [filtreStatut, setFiltreStatut] = useState('tous');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedDemande, setSelectedDemande] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const statuts = [
    { value: 'tous', label: 'Toutes', color: 'bg-gray-100' },
    { value: 'en_attente', label: 'En attente', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'en_traitement', label: 'En cours', color: 'bg-blue-100 text-blue-800' },
    { value: 'pret', label: 'Prêt', color: 'bg-green-100 text-green-800' },
    { value: 'livre', label: 'Récupéré', color: 'bg-purple-100 text-purple-800' },
    { value: 'annule', label: 'Annulé', color: 'bg-red-100 text-red-800' }
  ];

  useEffect(() => {
    chargerDemandes();
  }, []);

  const chargerDemandes = async () => {
    try {
      setLoading(true);
      console.log('🔄 Chargement des demandes...');
      console.log('🔑 Token présent:', !!localStorage.getItem('authToken'));
      
      const response = await api.get('/api/demandes/admin/all');
      console.log('📊 Réponse complète:', response);
      
      // L'API retourne { success, count, total, data: [...] }
      const demandesData = response.data || [];
      console.log('📈 Demandes extraites:', demandesData);
      console.log('📈 Nombre:', demandesData.length);
      
      setDemandes(demandesData);
      setError('');
    } catch (err) {
      console.error('❌ Erreur:', err);
      setError('Erreur lors du chargement: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const changerStatut = async (demandeId, nouveauStatut) => {
    try {
      await api.put(`/api/demandes/${demandeId}/statut`, { statut: nouveauStatut });
      await chargerDemandes();
      if (selectedDemande?.id === demandeId) {
        setSelectedDemande({ ...selectedDemande, statut: nouveauStatut });
      }
    } catch (err) {
      console.error('Erreur changement statut:', err);
      alert('Erreur lors du changement de statut');
    }
  };

  const demandesFiltrees = demandes.filter(d => 
    filtreStatut === 'tous' || d.statut === filtreStatut
  );

  const getStatutColor = (statut) => {
    return statuts.find(s => s.value === statut)?.color || 'bg-gray-100';
  };

  const formaterDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des demandes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AdminNavbar />

      <div className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Tableau de bord - Demandes</h1>
            <p className="mt-2 text-sm sm:text-base text-gray-600">
              Connecté: <span className="font-semibold">{agent?.nom}</span>
              {agent?.role && <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">{agent.role}</span>}
            </p>
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {statuts.filter(s => s.value !== 'tous').map(statut => {
              const count = demandes.filter(d => d.statut === statut.value).length;
              return (
                <div key={statut.value} className="bg-white rounded-lg shadow p-4 sm:p-6">
                  <div className={`inline-block px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${statut.color} mb-2`}>
                    {statut.label}
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-gray-900">{count}</p>
                </div>
              );
            })}
          </div>

          {/* Filtres */}
          <div className="bg-white rounded-lg shadow mb-4 sm:mb-6 p-3 sm:p-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <span className="font-medium text-gray-700 text-sm sm:text-base">Filtrer par statut:</span>
              <div className="flex flex-wrap items-center gap-2">
                {statuts.map(statut => (
                  <button
                    key={statut.value}
                    onClick={() => setFiltreStatut(statut.value)}
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-sm font-medium transition-colors ${
                      filtreStatut === statut.value
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {statut.label} ({demandes.filter(d => statut.value === 'tous' || d.statut === statut.value).length})
                  </button>
                ))}
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          {/* Liste des demandes */}
          {/* Version desktop - Tableau */}
          <div className="hidden lg:block bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">N° Suivi</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Demandeur</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Montant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {demandesFiltrees.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-8 text-center text-gray-500">Aucune demande trouvée</td>
                  </tr>
                ) : (
                  demandesFiltrees.map(demande => (
                    <tr key={demande.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-mono text-sm font-medium text-gray-900">{demande.numero_suivi}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{demande.nom_complet}</div>
                        <div className="text-sm text-gray-500">{demande.telephone}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">{demande.type_document}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formaterDate(demande.date_demande)}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <select
                          value={demande.statut}
                          onChange={(e) => changerStatut(demande.id, e.target.value)}
                          className={`px-3 py-1 rounded-full text-xs font-medium ${getStatutColor(demande.statut)} border-0 cursor-pointer`}
                        >
                          {statuts.filter(s => s.value !== 'tous').map(s => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {demande.montant} FCFA
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button
                          onClick={() => {
                            setSelectedDemande(demande);
                            setShowDetails(true);
                          }}
                          className="text-green-600 hover:text-green-900 font-medium"
                        >
                          Voir détails
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Version mobile - Cartes */}
          <div className="lg:hidden space-y-4">
            {demandesFiltrees.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
                Aucune demande trouvée
              </div>
            ) : (
              demandesFiltrees.map(demande => (
                <div key={demande.id} className="bg-white rounded-lg shadow p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-mono text-sm font-semibold text-gray-900 mb-1">
                        {demande.numero_suivi}
                      </p>
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {demande.nom_complet}
                      </p>
                      <p className="text-xs text-gray-500">{demande.telephone}</p>
                    </div>
                    <select
                      value={demande.statut}
                      onChange={(e) => changerStatut(demande.id, e.target.value)}
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatutColor(demande.statut)} border-0 cursor-pointer ml-2 flex-shrink-0`}
                    >
                      {statuts.filter(s => s.value !== 'tous').map(s => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="space-y-2 mb-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Type:</span>
                      <span className="font-medium text-gray-900">{demande.type_document}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Montant:</span>
                      <span className="font-semibold text-green-600">{demande.montant} FCFA</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Date:</span>
                      <span className="text-gray-700 text-xs">{formaterDate(demande.date_demande)}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => {
                      setSelectedDemande(demande);
                      setShowDetails(true);
                    }}
                    className="w-full py-2 px-4 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Voir les détails
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Modal détails */}
      {showDetails && selectedDemande && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Détails de la demande</h2>
                <button
                  onClick={() => setShowDetails(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">Informations générales</h3>
                  <div className="bg-gray-50 rounded p-4 space-y-2">
                    <p><span className="font-medium">N° Suivi:</span> {selectedDemande.numero_suivi}</p>
                    <p><span className="font-medium">Type:</span> {selectedDemande.type_document}</p>
                    <p><span className="font-medium">Date:</span> {formaterDate(selectedDemande.date_demande)}</p>
                    <p><span className="font-medium">Statut:</span> 
                      <span className={`ml-2 px-2 py-1 rounded text-sm ${getStatutColor(selectedDemande.statut)}`}>
                        {statuts.find(s => s.value === selectedDemande.statut)?.label}
                      </span>
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-700 mb-2">Demandeur</h3>
                  <div className="bg-gray-50 rounded p-4 space-y-2">
                    <p><span className="font-medium">Nom complet:</span> {selectedDemande.nom_complet}</p>
                    <p><span className="font-medium">Téléphone:</span> {selectedDemande.telephone}</p>
                    <p><span className="font-medium">Email:</span> {selectedDemande.email}</p>
                    <p><span className="font-medium">Adresse:</span> {selectedDemande.adresse || 'Non renseigné'}</p>
                    <p><span className="font-medium">Quartier:</span> {selectedDemande.quartier}</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-700 mb-2">Paiement</h3>
                  <div className="bg-gray-50 rounded p-4 space-y-2">
                    <p><span className="font-medium">Montant:</span> {selectedDemande.montant} FCFA</p>
                    <p><span className="font-medium">Mode:</span> Espèces (au retrait)</p>
                    <p><span className="font-medium">Statut:</span> {selectedDemande.paiement_statut === 'paye' ? '✓ Payé' : 'En attente'}</p>
                  </div>
                </div>

                {selectedDemande.motif && (
                  <div>
                    <h3 className="font-medium text-gray-700 mb-2">Motif</h3>
                    <div className="bg-gray-50 rounded p-4">
                      <p>{selectedDemande.motif}</p>
                    </div>
                  </div>
                )}

                {/* Documents uploadés */}
                {(() => {
                  if (!selectedDemande.pieces_jointes) {
                    console.log('📄 Pas de pieces_jointes');
                    return null;
                  }

                  let fichiers = [];
                  
                  try {
                    // Si c'est déjà un array
                    if (Array.isArray(selectedDemande.pieces_jointes)) {
                      fichiers = selectedDemande.pieces_jointes;
                    }
                    // Si c'est une string JSON
                    else if (typeof selectedDemande.pieces_jointes === 'string') {
                      fichiers = JSON.parse(selectedDemande.pieces_jointes);
                    }
                    // Si c'est un objet (Buffer MySQL)
                    else if (typeof selectedDemande.pieces_jointes === 'object') {
                      fichiers = selectedDemande.pieces_jointes;
                    }
                    
                    console.log('📄 Fichiers trouvés:', fichiers.length);
                    
                    if (!Array.isArray(fichiers) || fichiers.length === 0) {
                      return null;
                    }

                    return (
                      <div>
                        <h3 className="font-medium text-gray-700 mb-2 flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                          </svg>
                          Documents fournis ({fichiers.length})
                        </h3>
                        <div className="bg-gray-50 rounded p-4 space-y-2">
                          {fichiers.map((fichier, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-white rounded border border-gray-200 hover:border-green-300 hover:shadow-sm transition-all">
                              <div className="flex items-center gap-3 flex-1 min-w-0">
                                <div className="w-10 h-10 bg-green-100 rounded flex items-center justify-center flex-shrink-0">
                                  {fichier.type?.includes('pdf') ? (
                                    <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                                      <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                                    </svg>
                                  ) : (
                                    <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                                    </svg>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-gray-900 truncate" title={fichier.nom}>
                                    {fichier.nom}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    {((fichier.taille || 0) / 1024).toFixed(1)} KB
                                  </p>
                                </div>
                              </div>
                              <a
                                href={`http://localhost:5000${fichier.chemin}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-3 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded hover:bg-green-700 flex items-center gap-2 transition-colors flex-shrink-0"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                                Télécharger
                              </a>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  } catch (e) {
                    console.error('❌ Erreur parsing pieces_jointes:', e);
                    return null;
                  }
                })()}
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-white border-t border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            © 2024 {commune.nomComplet} • Dashboard Admin
          </p>
        </div>
      </footer>
    </div>
  );
}
