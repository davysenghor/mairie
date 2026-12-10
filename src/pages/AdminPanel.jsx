import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FileText, Newspaper, Calendar, FolderOpen, Award, Image } from 'lucide-react';
import AdminNavbar from '../components/AdminNavbar';
import {
  fetchAdminActualites,
  fetchAdminAgenda,
  fetchAdminDocuments,
} from '../services/supabaseContent';
import { fetchPublicRealisations, fetchPublicGalerie } from '../services/supabaseContent';

export default function AdminPanel() {
  const { agent } = useAuth();
  const [activeTab, setActiveTab] = useState('demandes');
  
  // États pour chaque section
  const [demandes, setDemandes] = useState([]);
  const [actualites, setActualites] = useState([]);
  const [agenda, setAgenda] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [realisations, setRealisations] = useState([]);
  const [galerie, setGalerie] = useState([]);

  useEffect(() => {
    chargerDonnees();
  }, []);

  const chargerDonnees = async () => {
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
  };

  const tabs = [
    { id: 'demandes', label: 'Demandes', icon: FileText, count: demandes.length },
    { id: 'actualites', label: 'Actualités', icon: Newspaper, count: actualites.length },
    { id: 'agenda', label: 'Agenda', icon: Calendar, count: agenda.length },
    { id: 'documents', label: 'Documents', icon: FolderOpen, count: documents.length },
    { id: 'realisations', label: 'Réalisations', icon: Award, count: realisations.length },
    { id: 'galerie', label: 'Galerie', icon: Image, count: galerie.reduce((acc, album) => acc + (album.photos?.length || 0), 0) },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Utiliser AdminNavbar avec menu hamburger */}
      <AdminNavbar />

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-4 font-medium transition-colors relative whitespace-nowrap text-sm sm:text-base ${
                    activeTab === tab.id
                      ? 'text-green-600 border-b-2 border-green-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon size={18} />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className={`ml-1 px-2 py-0.5 text-xs rounded-full ${
                    activeTab === tab.id
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'demandes' && <DemandesSection demandes={demandes} onReload={chargerDonnees} />}
        {activeTab === 'actualites' && <ActualitesSection actualites={actualites} onReload={chargerDonnees} />}
        {activeTab === 'agenda' && <AgendaSection agenda={agenda} onReload={chargerDonnees} />}
        {activeTab === 'documents' && <DocumentsSection documents={documents} onReload={chargerDonnees} />}
        {activeTab === 'realisations' && <RealisationsSection realisations={realisations} onReload={chargerDonnees} />}
        {activeTab === 'galerie' && <GalerieSection galerie={galerie} onReload={chargerDonnees} />}
      </div>
    </div>
  );
}

// Section Demandes
function DemandesSection({ demandes, onReload }) {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Demandes de documents</h2>
        <Link
          to="/admin/dashboard"
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Voir le tableau de bord complet
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">
          Pour gérer les demandes en détail, utilisez le{' '}
          <Link to="/admin/dashboard" className="text-green-600 hover:underline font-medium">
            tableau de bord des demandes
          </Link>.
        </p>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">En attente</p>
            <p className="text-2xl font-bold text-yellow-600">{demandes.filter(d => d.statut === 'en_attente').length}</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">En traitement</p>
            <p className="text-2xl font-bold text-blue-600">{demandes.filter(d => d.statut === 'en_traitement').length}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Prêtes</p>
            <p className="text-2xl font-bold text-green-600">{demandes.filter(d => d.statut === 'pret').length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Section Actualités
function ActualitesSection({ actualites, onReload }) {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Gestion des Actualités</h2>
        <Link
          to="/admin/actualites"
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Gérer les actualités
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600 mb-4">
          Utilisez la page{' '}
          <Link to="/admin/actualites" className="text-green-600 hover:underline font-medium">
            Gestion des actualités
          </Link>{' '}
          pour ajouter, modifier ou supprimer des actualités.
        </p>
        <p className="text-sm text-gray-500">
          Total d'actualités : <span className="font-bold">{actualites.length}</span>
        </p>
      </div>
    </div>
  );
}

// Section Agenda
function AgendaSection({ agenda, onReload }) {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Gestion de l'Agenda</h2>
        <Link
          to="/admin/agenda"
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Gérer l'agenda
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600 mb-4">
          Utilisez la page{' '}
          <Link to="/admin/agenda" className="text-green-600 hover:underline font-medium">
            Gestion de l'agenda
          </Link>{' '}
          pour ajouter, modifier ou supprimer des événements.
        </p>
        <p className="text-sm text-gray-500">
          Total d'événements : <span className="font-bold">{agenda.length}</span>
        </p>
      </div>
    </div>
  );
}

// Section Documents
function DocumentsSection({ documents, onReload }) {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Gestion des Documents</h2>
        <Link
          to="/admin/documents"
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Gérer les documents
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600 mb-4">
          Utilisez la page{' '}
          <Link to="/admin/documents" className="text-green-600 hover:underline font-medium">
            Gestion des documents
          </Link>{' '}
          pour ajouter, modifier ou supprimer des documents officiels.
        </p>
        <p className="text-sm text-gray-500">
          Total de documents : <span className="font-bold">{documents.length}</span>
        </p>
      </div>
    </div>
  );
}


// Section Réalisations
function RealisationsSection({ realisations, onReload }) {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Gestion des Réalisations</h2>
        <Link
          to="/admin/realisations"
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Gérer les réalisations
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600 mb-4">
          Utilisez la page{' '}
          <Link to="/admin/realisations" className="text-green-600 hover:underline font-medium">
            Gestion des réalisations
          </Link>{' '}
          pour ajouter, modifier ou supprimer des projets réalisés par la commune.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Total</p>
            <p className="text-2xl font-bold text-blue-600">{realisations.length}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Terminés</p>
            <p className="text-2xl font-bold text-green-600">
              {realisations.filter(r => r.statut === 'termine').length}
            </p>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">En cours</p>
            <p className="text-2xl font-bold text-orange-600">
              {realisations.filter(r => r.statut === 'en_cours').length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Section Galerie
function GalerieSection({ galerie, onReload }) {
  const totalPhotos = galerie.reduce((acc, album) => acc + (album.photos?.length || 0), 0);
  
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Gestion de la Galerie</h2>
        <Link
          to="/admin/galerie"
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Gérer la galerie
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600 mb-4">
          Utilisez la page{' '}
          <Link to="/admin/galerie" className="text-green-600 hover:underline font-medium">
            Gestion de la galerie
          </Link>{' '}
          pour organiser vos photos par albums thématiques.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Albums</p>
            <p className="text-2xl font-bold text-purple-600">{galerie.length}</p>
          </div>
          <div className="bg-pink-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Photos</p>
            <p className="text-2xl font-bold text-pink-600">{totalPhotos}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
