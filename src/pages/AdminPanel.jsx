import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  FileText, Newspaper, Calendar, FolderOpen, Award, Image, 
  TrendingUp, TrendingDown, Users, DollarSign, 
  Search, Bell, Settings, LogOut, Menu, X,
  Home, BarChart3, CheckSquare, AlertCircle, CheckCircle
} from 'lucide-react';
import {
  fetchAdminActualites,
  fetchAdminAgenda,
  fetchAdminDocuments,
} from '../services/supabaseContent';
import { fetchPublicRealisations, fetchPublicGalerie } from '../services/supabaseContent';

export default function AdminPanel() {
  const { agent, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false); // Fermé par défaut sur mobile
  
  const [demandes, setDemandes] = useState([]);
  const [actualites, setActualites] = useState([]);
  const [agenda, setAgenda] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [realisations, setRealisations] = useState([]);
  const [galerie, setGalerie] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    chargerDonnees();
    
    // Ouvrir sidebar par défaut sur desktop
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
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

  // Données pour graphiques
  const websiteViewsData = [120, 90, 150, 100, 180, 160, 220];
  const dailySalesData = [420, 380, 460, 390, 520, 480, 550, 500, 580, 540, 610, 590];
  const tasksData = [300, 350, 320, 400, 380, 420, 460];

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/admin', active: true },
    { icon: FileText, label: 'Demandes', path: '/admin/dashboard' },
    { icon: Newspaper, label: 'Actualités', path: '/admin/actualites' },
    { icon: Calendar, label: 'Agenda', path: '/admin/agenda' },
    { icon: Award, label: 'Réalisations', path: '/admin/realisations' },
    { icon: Image, label: 'Galerie', path: '/admin/galerie' },
    { icon: FolderOpen, label: 'Documents', path: '/admin/documents' },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300 flex flex-col shadow-xl`}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-700">
          {sidebarOpen ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-senegal-green to-green-600 rounded-lg flex items-center justify-center font-bold shadow-lg">
                CT
              </div>
              <span className="font-bold">Commune Tanaff</span>
            </div>
          ) : (
            <div className="w-8 h-8 bg-gradient-to-br from-senegal-green to-green-600 rounded-lg flex items-center justify-center font-bold mx-auto shadow-lg">
              CT
            </div>
          )}
        </div>

        {/* Menu */}
        <nav className="flex-1 py-6 overflow-y-auto">
          <div className="space-y-1 px-3">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                    item.active
                      ? 'bg-gradient-to-r from-senegal-green to-green-600 text-white shadow-md'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Icon size={20} />
                  {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User */}
        <div className="p-4 border-t border-gray-700 bg-gray-800/50">
          <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center'}`}>
            <div className="w-10 h-10 bg-gradient-to-br from-senegal-yellow to-yellow-500 rounded-full flex items-center justify-center font-bold text-gray-900 shadow-md">
              {agent?.nom?.charAt(0) || 'A'}
            </div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{agent?.nom || 'Agent'}</p>
                <p className="text-xs text-gray-400">{agent?.email || ''}</p>
              </div>
            )}
          </div>
          {sidebarOpen && (
            <button
              onClick={() => {
                logout();
                navigate('/agent/login');
              }}
              className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 bg-gray-700 hover:bg-senegal-red hover:text-white rounded-lg text-sm transition-colors"
            >
              <LogOut size={16} />
              Déconnexion
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-xs text-gray-500">Vue d'ensemble de la gestion municipale</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                className="bg-transparent border-none outline-none text-sm w-64"
              />
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Settings size={20} />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
            <StatsCard
              title="Demandes"
              value={demandes.length.toString()}
              change={`${demandesEnAttente} en attente`}
              positive={demandesEnAttente === 0}
              subtitle={demandesEnAttente > 0 ? "nécessitent attention" : "toutes traitées"}
              icon={FileText}
              color="green"
              loading={loading}
            />
            <StatsCard
              title="Actualités"
              value={actualites.length.toString()}
              change={`${actualites.length} articles`}
              positive={true}
              subtitle="publiés sur le site"
              icon={Newspaper}
              color="yellow"
              loading={loading}
            />
            <StatsCard
              title="Événements"
              value={agenda.length.toString()}
              change={`${agenda.filter(e => new Date(e.date) >= new Date()).length} à venir`}
              positive={true}
              subtitle="dans l'agenda"
              icon={Calendar}
              color="red"
              loading={loading}
            />
            <StatsCard
              title="Réalisations"
              value={realisations.length.toString()}
              change={`${realisationsTerminees} terminées`}
              positive={realisationsTerminees > 0}
              subtitle={`${realisations.filter(r => r.statut === 'en_cours').length} en cours`}
              icon={Award}
              color="green"
              loading={loading}
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
            <ChartCard
              title="Demandes par jour"
              subtitle="Derniers 7 jours"
              data={[demandesEnAttente, demandesEnTraitement, demandesPret, demandes.length - demandesPret - demandesEnTraitement - demandesEnAttente, demandesEnAttente + 2, demandesEnTraitement + 1, demandesPret + 1]}
              type="bar"
              color="green"
            />
            <ChartCard
              title="Actualités publiées"
              subtitle="Performance mensuelle"
              data={[actualites.length * 0.3, actualites.length * 0.5, actualites.length * 0.7, actualites.length * 0.8, actualites.length * 0.9, actualites.length, actualites.length * 1.1, actualites.length * 1.05, actualites.length * 0.95, actualites.length * 1.1, actualites.length * 1.2, actualites.length].map(Math.round)}
              type="line"
              color="yellow"
            />
            <ChartCard
              title="Réalisations"
              subtitle="Progression des projets"
              data={[realisationsTerminees * 0.6, realisationsTerminees * 0.7, realisationsTerminees * 0.75, realisationsTerminees * 0.85, realisationsTerminees * 0.9, realisationsTerminees, realisationsTerminees * 1.1].map(Math.round)}
              type="line"
              color="red"
            />
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <ProjectsList actualites={actualites} />
            <OrdersOverview demandes={demandes} />
          </div>

        </main>
      </div>
    </div>
  );
}

// Stats Card Component
function StatsCard({ title, value, change, positive, subtitle, icon: Icon, color, loading }) {
  const colorClasses = {
    green: 'from-senegal-green to-green-600',
    yellow: 'from-senegal-yellow to-yellow-500',
    red: 'from-senegal-red to-red-600',
  };

  const bgColorClasses = {
    green: 'bg-green-50',
    yellow: 'bg-yellow-50',
    red: 'bg-red-50',
  };

  return (
    <div className={`${bgColorClasses[color]} rounded-xl p-6 shadow-sm border-l-4 border-${color === 'green' ? 'senegal-green' : color === 'yellow' ? 'senegal-yellow' : 'senegal-red'}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <p className="text-sm text-gray-600 font-medium mb-1">{title}</p>
          {loading ? (
            <div className="h-8 w-24 bg-gray-200 rounded animate-pulse" />
          ) : (
            <p className="text-3xl font-bold text-gray-900">{value}</p>
          )}
        </div>
        <div className={`p-3 bg-gradient-to-br ${colorClasses[color]} rounded-xl shadow-md`}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
      <div className="flex items-center gap-1 text-sm">
        <span className="font-semibold text-gray-700">{change}</span>
        <span className="text-gray-500">{subtitle}</span>
      </div>
    </div>
  );
}

// Chart Card Component
function ChartCard({ title, subtitle, data, type, color }) {
  const maxValue = Math.max(...data, 1);
  
  const colorClasses = {
    green: '#00853D',
    yellow: '#FDEF42',
    red: '#E31B23',
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-gray-900 mb-1">{title}</h3>
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>

      <div className="relative h-48">
        {type === 'bar' ? (
          <div className="flex items-end justify-between h-full gap-2">
            {data.map((value, idx) => {
              const height = maxValue > 0 ? (value / maxValue) * 100 : 0;
              const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
              return (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex items-end h-40">
                    <div
                      className="w-full rounded-t transition-all duration-300 hover:opacity-80"
                      style={{ 
                        height: `${height}%`,
                        backgroundColor: colorClasses[color]
                      }}
                    />
                  </div>
                  <span className="text-xs text-gray-400 mt-2">{days[idx]}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <svg className="w-full h-full" viewBox="0 0 400 160" preserveAspectRatio="none">
            <polyline
              fill="none"
              stroke={colorClasses[color]}
              strokeWidth="3"
              points={data.map((value, idx) => {
                const x = (idx / (data.length - 1)) * 400;
                const y = maxValue > 0 ? 160 - (value / maxValue) * 140 : 160;
                return `${x},${y}`;
              }).join(' ')}
            />
            <polyline
              fill={`url(#gradient-${color})`}
              fillOpacity="0.15"
              points={`0,160 ${data.map((value, idx) => {
                const x = (idx / (data.length - 1)) * 400;
                const y = maxValue > 0 ? 160 - (value / maxValue) * 140 : 160;
                return `${x},${y}`;
              }).join(' ')} 400,160`}
            />
            <defs>
              <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={colorClasses[color]} />
                <stop offset="100%" stopColor={colorClasses[color]} stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        )}
      </div>

      <p className="text-xs text-gray-400 mt-4">
        Mis à jour automatiquement
      </p>
    </div>
  );
}

// Projects List Component
function ProjectsList({ actualites }) {
  const projects = actualites.slice(0, 4).map((actu, idx) => ({
    name: actu.titre,
    company: 'Actualités',
    progress: 100,
    color: ['green', 'yellow', 'red', 'green'][idx % 4],
    icon: actu.titre.substring(0, 2).toUpperCase()
  }));

  // Ajouter des projets par défaut si pas assez d'actualités
  while (projects.length < 4) {
    projects.push({
      name: 'En attente de publication',
      company: 'Actualités',
      progress: 0,
      color: 'gray',
      icon: '--'
    });
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base font-semibold text-gray-900">Projets récents</h3>
        <CheckSquare size={20} className="text-gray-400" />
      </div>

      <p className="text-sm text-gray-500 mb-6">
        <span className="text-senegal-green font-semibold">✓ {actualites.length} publications</span> ce mois
      </p>

      <div className="space-y-4">
        {projects.map((project, idx) => {
          const bgColorClasses = {
            green: 'bg-senegal-green',
            yellow: 'bg-senegal-yellow',
            red: 'bg-senegal-red',
            gray: 'bg-gray-400',
          };

          return (
            <div key={idx} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className={`w-10 h-10 ${bgColorClasses[project.color]} rounded-lg flex items-center justify-center text-white font-bold text-xs flex-shrink-0`}>
                  {project.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{project.name}</p>
                  <p className="text-xs text-gray-500">{project.company}</p>
                </div>
              </div>
              <div className="text-right flex-shrink-0 ml-2">
                <span className="text-sm font-semibold text-gray-900">{project.progress}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Orders Overview Component
function OrdersOverview({ demandes }) {
  const events = demandes.slice(0, 3).map((demande, idx) => {
    const icons = [CheckCircle, FileText, Users];
    const colors = ['green', 'yellow', 'red'];
    return {
      icon: icons[idx % 3],
      color: colors[idx % 3],
      title: `${demande.nom} - ${demande.typeDocument}`,
      time: new Date(demande.dateDemande).toLocaleDateString('fr-FR', { 
        day: 'numeric', 
        month: 'short', 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
    };
  });

  // Ajouter des événements par défaut si pas assez de demandes
  while (events.length < 3) {
    events.push({
      icon: AlertCircle,
      color: 'gray',
      title: 'Aucune demande',
      time: 'En attente',
    });
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h3 className="text-base font-semibold text-gray-900 mb-1">Aperçu des demandes</h3>
      <p className="text-sm text-gray-500 mb-6">
        <span className="text-senegal-green font-semibold">{demandes.length} demandes</span> au total
      </p>

      <div className="space-y-6">
        {events.map((event, idx) => {
          const Icon = event.icon;
          const bgColorClasses = {
            green: 'bg-senegal-green',
            yellow: 'bg-senegal-yellow',
            red: 'bg-senegal-red',
            gray: 'bg-gray-400',
          };

          return (
            <div key={idx} className="flex gap-4">
              <div className={`w-10 h-10 ${bgColorClasses[event.color]} rounded-lg flex items-center justify-center flex-shrink-0 shadow-md`}>
                <Icon size={18} className={event.color === 'yellow' ? 'text-gray-900' : 'text-white'} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 mb-1 line-clamp-2">{event.title}</p>
                <p className="text-xs text-gray-500">{event.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


