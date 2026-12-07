import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AdminNavbar from '../components/AdminNavbar';
import { 
  FileText, 
  Newspaper, 
  Calendar, 
  FolderOpen,
  Briefcase,
  Users,
  Settings,
  TrendingUp
} from 'lucide-react';

export default function AdminHome() {
  const { agent } = useAuth();

  const sections = [
    {
      title: 'Demandes en ligne',
      description: 'Gérer les demandes de documents (actes de naissance, certificats, etc.)',
      icon: FileText,
      link: '/admin/dashboard',
      color: 'bg-blue-500',
      colorLight: 'bg-blue-50',
      colorText: 'text-blue-600'
    },
    {
      title: 'Actualités',
      description: 'Publier et gérer les actualités de la commune',
      icon: Newspaper,
      link: '/admin/actualites',
      color: 'bg-green-500',
      colorLight: 'bg-green-50',
      colorText: 'text-green-600'
    },
    {
      title: 'Agenda',
      description: 'Gérer les événements et le calendrier communal',
      icon: Calendar,
      link: '/admin/agenda',
      color: 'bg-purple-500',
      colorLight: 'bg-purple-50',
      colorText: 'text-purple-600'
    },
    {
      title: 'Documents',
      description: 'Gérer les documents officiels et administratifs',
      icon: FolderOpen,
      link: '/admin/documents',
      color: 'bg-yellow-500',
      colorLight: 'bg-yellow-50',
      colorText: 'text-yellow-600'
    },
    {
      title: 'Services',
      description: 'Gérer les services proposés par la mairie',
      icon: Briefcase,
      link: '/admin/services',
      color: 'bg-red-500',
      colorLight: 'bg-red-50',
      colorText: 'text-red-600'
    },
    {
      title: 'Agents',
      description: 'Gérer les comptes des agents administratifs',
      icon: Users,
      link: '/admin/agents',
      color: 'bg-indigo-500',
      colorLight: 'bg-indigo-50',
      colorText: 'text-indigo-600'
    }
  ];

  const stats = [
    { label: 'Demandes en attente', value: '12', color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { label: 'Actualités publiées', value: '8', color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Événements à venir', value: '5', color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Documents disponibles', value: '24', color: 'text-blue-600', bg: 'bg-blue-50' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar />

      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* En-tête */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Tableau de bord administrateur
            </h1>
            <p className="mt-2 text-gray-600">
              Bienvenue, <span className="font-semibold">{agent?.nom}</span>
              {agent?.role && (
                <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                  {agent.role}
                </span>
              )}
            </p>
          </div>

          {/* Statistiques rapides */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className={`${stat.bg} rounded-lg p-6 shadow-sm`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className={`text-3xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
                  </div>
                  <TrendingUp className={`w-8 h-8 ${stat.color} opacity-50`} />
                </div>
              </div>
            ))}
          </div>

          {/* Sections principales */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Gestion du site</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sections.map((section, index) => {
                const Icon = section.icon;
                return (
                  <Link
                    key={index}
                    to={section.link}
                    className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-200 hover:border-gray-300"
                  >
                    <div className={`${section.colorLight} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className={`w-6 h-6 ${section.colorText}`} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {section.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {section.description}
                    </p>
                    <div className="mt-4 flex items-center text-sm font-medium text-green-600 hover:text-green-700">
                      Accéder
                      <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Actions rapides */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Settings className="w-6 h-6 text-gray-600" />
              Actions rapides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link
                to="/admin/actualites"
                className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-center font-medium"
              >
                + Nouvelle actualité
              </Link>
              <Link
                to="/admin/agenda"
                className="px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-center font-medium"
              >
                + Nouvel événement
              </Link>
              <Link
                to="/admin/documents"
                className="px-4 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-center font-medium"
              >
                + Ajouter document
              </Link>
              <Link
                to="/admin/dashboard"
                className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-center font-medium"
              >
                Voir les demandes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
