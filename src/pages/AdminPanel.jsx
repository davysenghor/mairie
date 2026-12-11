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
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-900 text-white transition-all duration-300 flex flex-col`}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
          {sidebarOpen ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-senegal-green rounded-lg flex items-center justify-center font-bold">
                CT
              </div>
              <span className="font-bold">Commune Tanaff</span>
            </div>
          ) : (
            <div className="w-8 h-8 bg-senegal-green rounded-lg flex items-center justify-center font-bold mx-auto">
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
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    item.active
                      ? 'bg-senegal-green text-white'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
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
        <div className="p-4 border-t border-gray-800">
          <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center'}`}>
            <div className="w-10 h-10 bg-senegal-yellow rounded-full flex items-center justify-center font-bold text-gray-900">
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
              className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm transition-colors"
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
              title="Today's Money"
              value="$53k"
              change="+55%"
              positive={true}
              subtitle="than last week"
              icon={DollarSign}
              loading={loading}
            />
            <StatsCard
              title="Today's Users"
              value={actualites.length.toString()}
              change="+3%"
              positive={true}
              subtitle="than last month"
              icon={Users}
              loading={loading}
            />
            <StatsCard
              title="New Clients"
              value={demandes.length.toString()}
              change="-2%"
              positive={false}
              subtitle="than yesterday"
              icon={FileText}
              loading={loading}
            />
            <StatsCard
              title="Total Sales"
              value={`${totalPhotos}`}
              change="+5%"
              positive={true}
              subtitle="than yesterday"
              icon={BarChart3}
              loading={loading}
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
            <ChartCard
              title="Website Views"
              subtitle="Last Campaign Performance"
              data={websiteViewsData}
              type="bar"
            />
            <ChartCard
              title="Daily Sales"
              subtitle="(+15%) increase in today sales"
              data={dailySalesData}
              type="line"
            />
            <ChartCard
              title="Completed Tasks"
              subtitle="Last Campaign Performance"
              data={tasksData}
              type="line"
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
function StatsCard({ title, value, change, positive, subtitle, icon: Icon, loading }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <p className="text-sm text-gray-500 font-medium mb-1">{title}</p>
          {loading ? (
            <div className="h-8 w-24 bg-gray-200 rounded animate-pulse" />
          ) : (
            <p className="text-2xl font-bold text-gray-900">{value}</p>
          )}
        </div>
        <div className="p-3 bg-gray-900 rounded-xl">
          <Icon size={20} className="text-white" />
        </div>
      </div>
      <div className="flex items-center gap-1 text-sm">
        {positive ? (
          <TrendingUp size={14} className="text-green-600" />
        ) : (
          <TrendingDown size={14} className="text-red-600" />
        )}
        <span className={positive ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
          {change}
        </span>
        <span className="text-gray-500">{subtitle}</span>
      </div>
    </div>
  );
}

// Chart Card Component
function ChartCard({ title, subtitle, data, type }) {
  const maxValue = Math.max(...data);
  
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
              const height = (value / maxValue) * 100;
              const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
              return (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex items-end h-40">
                    <div
                      className="w-full bg-senegal-green rounded-t transition-all duration-300 hover:bg-green-700"
                      style={{ height: `${height}%` }}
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
              stroke="#16a34a"
              strokeWidth="2"
              points={data.map((value, idx) => {
                const x = (idx / (data.length - 1)) * 400;
                const y = 160 - (value / maxValue) * 140;
                return `${x},${y}`;
              }).join(' ')}
            />
            <polyline
              fill="url(#gradient)"
              fillOpacity="0.1"
              points={`0,160 ${data.map((value, idx) => {
                const x = (idx / (data.length - 1)) * 400;
                const y = 160 - (value / maxValue) * 140;
                return `${x},${y}`;
              }).join(' ')} 400,160`}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#16a34a" />
                <stop offset="100%" stopColor="#16a34a" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        )}
      </div>

      <p className="text-xs text-gray-400 mt-4">
        {type === 'bar' ? 'campaign sent 2 days ago' : 'just updated'}
      </p>
    </div>
  );
}

// Projects List Component
function ProjectsList({ actualites }) {
  const projects = [
    { name: 'Material XD Version', company: 'XD', progress: 60, color: 'purple' },
    { name: 'Add Progress Track', company: 'Atlassian', progress: 10, color: 'blue' },
    { name: 'Fix Platform Errors', company: 'Jira', progress: 100, color: 'orange' },
    { name: actualites[0]?.titre || 'Dernière actualité', company: 'Actualités', progress: 100, color: 'green' },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base font-semibold text-gray-900">Projects</h3>
        <CheckSquare size={20} className="text-gray-400" />
      </div>

      <p className="text-sm text-gray-500 mb-6">
        <span className="text-green-600 font-semibold">✓ 30 done</span> this month
      </p>

      <div className="space-y-4">
        {projects.map((project, idx) => {
          const colorClasses = {
            purple: 'bg-purple-500',
            blue: 'bg-blue-500',
            orange: 'bg-orange-500',
            green: 'bg-green-500',
          };

          return (
            <div key={idx} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${colorClasses[project.color]} rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
                  {project.company.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{project.name}</p>
                  <p className="text-xs text-gray-500">{project.company}</p>
                </div>
              </div>
              <div className="text-right">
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
  const events = [
    {
      icon: CheckCircle,
      color: 'green',
      title: demandes[0] ? `${demandes[0].nom}` : 'Design changes',
      time: demandes[0] ? new Date(demandes[0].dateDemande).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '22 DEC 7:20 PM',
    },
    {
      icon: FileText,
      color: 'red',
      title: demandes[1] ? `Nouvelle demande #${demandes[1].numero}` : 'New order #1832412',
      time: demandes[1] ? new Date(demandes[1].dateDemande).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '21 DEC 11 PM',
    },
    {
      icon: DollarSign,
      color: 'blue',
      title: demandes[2] ? `${demandes[2].typeDocument}` : 'Server payments for April',
      time: demandes[2] ? new Date(demandes[2].dateDemande).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '21 DEC 9:34 PM',
    },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h3 className="text-base font-semibold text-gray-900 mb-1">Orders overview</h3>
      <p className="text-sm text-gray-500 mb-6">
        <span className="text-green-600 font-semibold">+24%</span> this month
      </p>

      <div className="space-y-6">
        {events.map((event, idx) => {
          const Icon = event.icon;
          const colorClasses = {
            green: 'bg-green-500',
            red: 'bg-red-500',
            blue: 'bg-blue-500',
          };

          return (
            <div key={idx} className="flex gap-4">
              <div className={`w-10 h-10 ${colorClasses[event.color]} rounded-lg flex items-center justify-center flex-shrink-0`}>
                <Icon size={18} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 mb-1">{event.title}</p>
                <p className="text-xs text-gray-500">{event.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


