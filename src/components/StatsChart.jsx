import { useEffect, useState } from 'react';
import { api } from '../config/api';

export default function StatsChart() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    chargerStats();
  }, []);

  const chargerStats = async () => {
    try {
      const response = await api.get('/api/demandes/admin/stats');
      if (response.success) {
        setStats(response.stats);
      }
    } catch (err) {
      console.error('Erreur chargement stats:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Chargement des statistiques...</div>;
  }

  if (!stats) {
    return null;
  }

  const statutLabels = {
    en_attente: 'En attente',
    en_traitement: 'En traitement',
    pret: 'Prêt',
    livre: 'Livré',
    annule: 'Annulé'
  };

  const statutColors = {
    en_attente: 'bg-yellow-500',
    en_traitement: 'bg-blue-500',
    pret: 'bg-green-500',
    livre: 'bg-purple-500',
    annule: 'bg-red-500'
  };

  // Calculer le total pour les pourcentages
  const totalStatuts = stats.par_statut.reduce((sum, s) => sum + s.count, 0);

  return (
    <div className="space-y-6">
      {/* Indicateurs clés */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-blue-100 rounded-full p-3">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Demandes aujourd'hui</p>
              <p className="text-2xl font-bold text-gray-900">{stats.aujourdhui}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-orange-100 rounded-full p-3">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">En retard (&gt;7j)</p>
              <p className="text-2xl font-bold text-gray-900">{stats.en_retard}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-green-100 rounded-full p-3">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Délai moyen</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(stats.delai_moyen_jours || 0)}j
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Répartition par statut */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition par statut</h3>
          <div className="space-y-3">
            {stats.par_statut.map((item) => {
              const pourcentage = totalStatuts > 0 ? (item.count / totalStatuts * 100).toFixed(1) : 0;
              return (
                <div key={item.statut}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">
                      {statutLabels[item.statut] || item.statut}
                    </span>
                    <span className="text-gray-600">
                      {item.count} ({pourcentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full ${statutColors[item.statut] || 'bg-gray-500'}`}
                      style={{ width: `${pourcentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top 5 types de documents */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Documents les plus demandés</h3>
          <div className="space-y-2">
            {stats.par_type.slice(0, 5).map((item, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div className="flex items-center">
                  <span className="flex items-center justify-center w-8 h-8 bg-green-100 text-green-600 rounded-full text-sm font-bold mr-3">
                    {index + 1}
                  </span>
                  <span className="text-sm text-gray-700">{item.type_document}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Évolution mensuelle (derniers 6 mois) */}
        <div className="bg-white rounded-lg shadow p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution mensuelle</h3>
          <div className="flex items-end justify-between h-64 gap-2">
            {stats.par_mois.slice(-6).map((item, index) => {
              const maxCount = Math.max(...stats.par_mois.map(m => m.count));
              const heightPercent = maxCount > 0 ? (item.count / maxCount * 100) : 0;
              const moisLabel = new Date(item.mois + '-01').toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' });
              
              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="text-sm font-semibold text-gray-700 mb-2">{item.count}</div>
                  <div 
                    className="w-full bg-green-500 rounded-t-lg transition-all hover:bg-green-600"
                    style={{ height: `${heightPercent}%`, minHeight: '20px' }}
                  />
                  <div className="text-xs text-gray-600 mt-2">{moisLabel}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Statistiques de paiements */}
        <div className="bg-white rounded-lg shadow p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Paiements</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.paiements.map((item) => {
              const label = item.paiement_statut === 'paye' ? 'Payés' : 'En attente';
              const bgColor = item.paiement_statut === 'paye' ? 'bg-green-50' : 'bg-yellow-50';
              const textColor = item.paiement_statut === 'paye' ? 'text-green-700' : 'text-yellow-700';
              
              return (
                <div key={item.paiement_statut} className={`${bgColor} rounded-lg p-4`}>
                  <p className={`text-sm font-medium ${textColor}`}>{label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{item.count}</p>
                  <p className={`text-sm ${textColor} mt-1`}>
                    {(item.total || 0).toLocaleString()} FCFA
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
