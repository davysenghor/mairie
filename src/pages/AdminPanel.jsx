import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FileText, Newspaper, Calendar, FolderOpen, Award, Image, ArrowRight, TrendingUp, Users, Clock } from 'lucide-react';
import AdminNavbar from '../components/AdminNavbar';
import {
  fetchAdminActualites,
  fetchAdminAgenda,
  fetchAdminDocuments,
} from '../services/supabaseContent';
import { fetchPublicRealisations, fetchPublicGalerie } from '../services/supabaseContent';

export default function AdminPanel() {
  const { agent } = useAuth();
  
  // États pour chaque section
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

  const stats = [
    {
      title: 'Demandes',
      value: demandes.length,
      icon: FileText,
      color: 'blue',
      link: '/admin/dashboard',
      subtitle: `${demandes.filter(d => d.statut === 'en_attente').length} en attente`
    },
    {
      title: 'Actualités',
      value: actualites.length,
      icon: Newspaper,
      color: 'purple',
      link: '/admin/actualites',
      subtitle: 'Articles publiés'
    },
    {
      title: 'Événements',
      value: agenda.length,
      icon: Calendar,
      color: 'green',
      link: '/admin/agenda',
      subtitle: 'Dans l\'agenda'
    },
    {
      title: 'Documents',
      value: documents.length,
      icon: FolderOpen,
      color: 'orange',
      link: '/admin/documents',
      subtitle: 'Fichiers disponibles'
    },
    {
      title: 'Réalisations',
      value: realisations.length,
      icon: Award,
      color: 'pink',
      link: '/admin/realisations',
      subtitle: `${realisations.filter(r => r.statut === 'termine').length} terminées`
    },
    {
      title: 'Photos',
      value: totalPhotos,
      icon: Image,
      color: 'indigo',
      link: '/admin/galerie',
      subtitle: `${galerie.length} albums`
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <AdminNavbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-senegal-green to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold mb-2">Tableau de bord</h1>
          <p className="text-green-100 text-lg">
            Bienvenue {agent?.nom} ! Gérez votre commune depuis cet espace.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => (
            <StatCard key={stat.title} stat={stat} loading={loading} />
          ))}
        </div>

        {/* Quick Actions */}
        <QuickActionsSection demandes={demandes} actualites={actualites} agenda={agenda} />
      </div>
    </div>
  );
}

// Composant Carte de statistique
function StatCard({ stat, loading }) {
  const Icon = stat.icon;
  
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
    purple: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
    green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
    orange: 'from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700',
    pink: 'from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700',
    indigo: 'from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700',
  };

  return (
    <Link
      to={stat.link}
      className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${colorClasses[stat.color]} p-6 text-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105`}
    >
      {/* Background Icon */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 opacity-10">
        <Icon size={120} strokeWidth={1} />
      </div>

      {/* Content */}
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            <Icon size={24} />
          </div>
          <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-white/80">{stat.title}</p>
          {loading ? (
            <div className="h-10 w-20 bg-white/20 rounded animate-pulse" />
          ) : (
            <p className="text-4xl font-bold">{stat.value}</p>
          )}
          <p className="text-sm text-white/70">{stat.subtitle}</p>
        </div>
      </div>

      {/* Hover effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </Link>
  );
}

// Section Actions Rapides
function QuickActionsSection({ demandes, actualites, agenda }) {
  const demandesEnAttente = demandes.filter(d => d.statut === 'en_attente');
  const prochainEvenement = agenda.sort((a, b) => new Date(a.date) - new Date(b.date))[0];
  const derniereActualite = actualites[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Demandes en attente */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-4">
          <div className="flex items-center gap-3 text-white">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <Clock size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold">Demandes en attente</h3>
              <p className="text-sm text-white/80">{demandesEnAttente.length} demandes nécessitent votre attention</p>
            </div>
          </div>
        </div>
        <div className="p-6">
          {demandesEnAttente.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Aucune demande en attente 👍</p>
          ) : (
            <div className="space-y-3">
              {demandesEnAttente.slice(0, 3).map((demande, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{demande.nom}</p>
                    <p className="text-sm text-gray-500">{demande.typeDocument}</p>
                  </div>
                  <span className="text-xs text-gray-400">{new Date(demande.dateDemande).toLocaleDateString('fr-FR')}</span>
                </div>
              ))}
              {demandesEnAttente.length > 3 && (
                <Link
                  to="/admin/dashboard"
                  className="block text-center text-sm text-senegal-green hover:text-green-700 font-medium pt-2"
                >
                  Voir toutes les demandes ({demandesEnAttente.length})
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Activité récente */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-senegal-green to-green-600 p-4">
          <div className="flex items-center gap-3 text-white">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <TrendingUp size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold">Activité récente</h3>
              <p className="text-sm text-white/80">Dernières mises à jour</p>
            </div>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {derniereActualite && (
            <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Newspaper size={20} className="text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Dernière actualité</p>
                <p className="text-sm text-gray-600 line-clamp-2">{derniereActualite.titre}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(derniereActualite.created_at || derniereActualite.date).toLocaleDateString('fr-FR')}
                </p>
              </div>
            </div>
          )}
          
          {prochainEvenement && (
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <div className="p-2 bg-green-100 rounded-lg">
                <Calendar size={20} className="text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Prochain événement</p>
                <p className="text-sm text-gray-600 line-clamp-2">{prochainEvenement.titre}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(prochainEvenement.date).toLocaleDateString('fr-FR')}
                </p>
              </div>
            </div>
          )}

          <Link
            to="/admin/actualites"
            className="block text-center py-2 px-4 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
          >
            Publier une nouvelle actualité
          </Link>
        </div>
      </div>
    </div>
  );
}
