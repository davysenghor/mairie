import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  FileText, Newspaper, Calendar, FolderOpen, Award, Image, 
  ArrowRight, TrendingUp, Users, Clock, CheckCircle, 
  AlertCircle, BarChart3, Activity, Plus
} from 'lucide-react';
import AdminNavbar from '../components/AdminNavbar';
import {
  fetchAdminActualites,
  fetchAdminAgenda,
  fetchAdminDocuments,
} from '../services/supabaseContent';
import { fetchPublicRealisations, fetchPublicGalerie } from '../services/supabaseContent';

export default function AdminPanel() {
  const { agent } = useAuth();
  
  const [demandes, setDemandes] = useState([]);
  const [actualites, setActualites] = useState([]);
  const [agenda, setAgenda] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [realisations, setRealisations] = useState([]);
  const [galerie, setGalerie] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    chargerDonnees();
  }, []);

  const chargerDonnees = async () => {
    setLoading(true);
    const demandesStockees = JSON.parse(localStorage.getItem('demandes') || '[]');
    setDemandes(demandesStockees);

    const [actuRes, agendaRes, docsRes, realisRes, galerieRes] = await Promise.allSettled([
      fetchAdminActualites(),
      fetchAdminAgenda(),
      fetchAdminDocuments(),
      fetchPublicRealisations(),
      fetchPublicGalerie(),
    ]);

    if (actuRes.status === 'fulfilled') setActualites(actuRes.value);
    if (agendaRes.status === 'fulfilled') setAgenda(agendaRes.value);
    if (docsRes.status === 'fulfilled') setDocuments(docsRes.value);
    if (realisRes.status === 'fulfilled') setRealisations(realisRes.value);
    if (galerieRes.status === 'fulfilled') setGalerie(galerieRes.value);
    
    setLoading(false);
  };

  const totalPhotos = galerie.reduce((acc, album) => acc + (album.photos?.length || 0), 0);
  const demandesEnAttente = demandes.filter(d => d.statut === 'en_attente').length;
  const demandesEnTraitement = demandes.filter(d => d.statut === 'en_traitement').length;
  const demandesPret = demandes.filter(d => d.statut === 'pret').length;
  const realisationsTerminees = realisations.filter(r => r.statut === 'termine').length;
  const realisationsEnCours = realisations.filter(r => r.statut === 'en_cours').length;

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminNavbar />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Tableau de bord
          </h1>
          <p className="text-gray-600">
            Bienvenue {agent?.nom} ! Vue d'ensemble de la gestion municipale
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Colonne Gauche - 8 colonnes */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Statistiques principales en cartes */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard
                title="Demandes"
                value={demandes.length}
                subtitle={`${demandesEnAttente} en attente`}
                icon={FileText}
                color="blue"
                trend="+12%"
                loading={loading}
              />
              <StatCard
                title="Actualités"
                value={actualites.length}
                subtitle="Articles publiés"
                icon={Newspaper}
                color="purple"
                trend="+5%"
                loading={loading}
              />
              <StatCard
                title="Événements"
                value={agenda.length}
                subtitle="À venir"
                icon={Calendar}
                color="green"
                trend="+8%"
                loading={loading}
              />
              <StatCard
                title="Réalisations"
                value={realisations.length}
                subtitle={`${realisationsTerminees} terminées`}
                icon={Award}
                color="orange"
                trend="+3%"
                loading={loading}
              />
            </div>

            {/* Graphique Demandes */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">État des demandes</h3>
                  <p className="text-sm text-gray-500">Répartition par statut</p>
                </div>
                <BarChart3 className="text-gray-400" size={24} />
              </div>
              
              <div className="space-y-4">
                <ProgressBar
                  label="En attente"
                  value={demandesEnAttente}
                  total={demandes.length}
                  color="yellow"
                />
                <ProgressBar
                  label="En traitement"
                  value={demandesEnTraitement}
                  total={demandes.length}
                  color="blue"
                />
                <ProgressBar
                  label="Prêtes"
                  value={demandesPret}
                  total={demandes.length}
                  color="green"
                />
              </div>

              <Link
                to="/admin/dashboard"
                className="mt-6 flex items-center justify-center gap-2 w-full py-2 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-700 transition-colors"
              >
                Voir le détail des demandes
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Réalisations Progress */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Projets & Réalisations</h3>
                  <p className="text-sm text-gray-500">Avancement des projets</p>
                </div>
                <Activity className="text-gray-400" size={24} />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <CheckCircle className="text-green-600" size={20} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Projets terminés</p>
                      <p className="text-sm text-gray-500">{realisationsTerminees} réalisations</p>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-green-600">{realisationsTerminees}</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Clock className="text-orange-600" size={20} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Projets en cours</p>
                      <p className="text-sm text-gray-500">{realisationsEnCours} en développement</p>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-orange-600">{realisationsEnCours}</span>
                </div>
              </div>

              <Link
                to="/admin/realisations"
                className="mt-6 flex items-center justify-center gap-2 w-full py-2 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-700 transition-colors"
              >
                Gérer les réalisations
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Colonne Droite - 4 colonnes */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Actions Rapides */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
              <div className="space-y-3">
                <QuickActionButton
                  to="/admin/actualites"
                  icon={Plus}
                  text="Publier une actualité"
                  color="purple"
                />
                <QuickActionButton
                  to="/admin/agenda"
                  icon={Plus}
                  text="Ajouter un événement"
                  color="green"
                />
                <QuickActionButton
                  to="/admin/realisations"
                  icon={Plus}
                  text="Nouvelle réalisation"
                  color="orange"
                />
                <QuickActionButton
                  to="/admin/galerie"
                  icon={Plus}
                  text="Ajouter des photos"
                  color="pink"
                />
              </div>
            </div>

            {/* Dernières Actualités */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Actualités récentes</h3>
                <Link to="/admin/actualites" className="text-sm text-senegal-green hover:text-green-700">
                  Voir tout
                </Link>
              </div>
              
              <div className="space-y-3">
                {actualites.slice(0, 3).map((actu, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <p className="font-medium text-gray-900 text-sm line-clamp-2">{actu.titre}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(actu.created_at || actu.date).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                ))}
                {actualites.length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-4">Aucune actualité</p>
                )}
              </div>
            </div>

            {/* Prochains Événements */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Prochains événements</h3>
                <Link to="/admin/agenda" className="text-sm text-senegal-green hover:text-green-700">
                  Voir tout
                </Link>
              </div>
              
              <div className="space-y-3">
                {agenda.slice(0, 3).map((event, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <p className="font-medium text-gray-900 text-sm line-clamp-2">{event.titre}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar size={12} className="text-gray-400" />
                      <p className="text-xs text-gray-500">
                        {new Date(event.date).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                ))}
                {agenda.length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-4">Aucun événement</p>
                )}
              </div>
            </div>

            {/* Stats Galerie */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-sm p-6 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Image size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Galerie Photos</h3>
                  <p className="text-sm text-white/80">{galerie.length} albums</p>
                </div>
              </div>
              
              <div className="text-center py-4">
                <p className="text-5xl font-bold mb-1">{totalPhotos}</p>
                <p className="text-sm text-white/80">photos au total</p>
              </div>

              <Link
                to="/admin/galerie"
                className="mt-4 flex items-center justify-center gap-2 w-full py-2 px-4 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors backdrop-blur-sm"
              >
                Gérer la galerie
                <ArrowRight size={16} />
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

// Composant Carte Statistique Compacte
function StatCard({ title, value, subtitle, icon: Icon, color, trend, loading }) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    purple: 'bg-purple-50 text-purple-600',
    green: 'bg-green-50 text-green-600',
    orange: 'bg-orange-50 text-orange-600',
    pink: 'bg-pink-50 text-pink-600',
    indigo: 'bg-indigo-50 text-indigo-600',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          {loading ? (
            <div className="h-8 w-16 bg-gray-200 rounded animate-pulse mb-1" />
          ) : (
            <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
          )}
          <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
        <div className={`p-3 rounded-xl ${colorClasses[color]}`}>
          <Icon size={24} />
        </div>
      </div>
      {trend && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <span className="text-xs font-medium text-green-600">{trend} ce mois</span>
        </div>
      )}
    </div>
  );
}

// Composant Barre de Progression
function ProgressBar({ label, value, total, color }) {
  const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
  
  const colorClasses = {
    yellow: 'bg-yellow-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    orange: 'bg-orange-500',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm font-semibold text-gray-900">{value}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div 
          className={`h-2.5 rounded-full ${colorClasses[color]} transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 mt-1">{percentage}% du total</p>
    </div>
  );
}

// Bouton Action Rapide
function QuickActionButton({ to, icon: Icon, text, color }) {
  const colorClasses = {
    purple: 'bg-purple-50 text-purple-600 hover:bg-purple-100',
    green: 'bg-green-50 text-green-600 hover:bg-green-100',
    orange: 'bg-orange-50 text-orange-600 hover:bg-orange-100',
    pink: 'bg-pink-50 text-pink-600 hover:bg-pink-100',
  };

  return (
    <Link
      to={to}
      className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${colorClasses[color]}`}
    >
      <div className="p-2 bg-white rounded-lg shadow-sm">
        <Icon size={18} />
      </div>
      <span className="font-medium text-sm">{text}</span>
      <ArrowRight size={16} className="ml-auto" />
    </Link>
  );
}

