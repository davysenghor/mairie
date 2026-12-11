import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  FileText, Newspaper, Calendar, FolderOpen, Award, Image, 
  Search, Bell, Settings, LogOut, Menu, X, Check, Trash2,
  Home, User, Lock, Palette, Globe
} from 'lucide-react';
import {
  getAgentProfile,
  updateAgentProfile,
  uploadAgentPhoto,
  changePassword,
  getUserPreferences,
  updateUserPreferences,
  getUserNotifications,
  markNotificationAsRead,
  deleteNotification,
  getUnreadNotificationsCount,
  globalAdminSearch
} from '../services/supabaseAdmin';

export default function AdminLayout({ children, title, subtitle }) {
  const { agent, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Modals pour les réglages
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);

  // États depuis Supabase
  const [profile, setProfile] = useState(null);
  const [preferences, setPreferences] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // État pour le formulaire de profil
  const [profileForm, setProfileForm] = useState({
    nom: '',
    email: '',
    telephone: '',
    role: ''
  });

  // État pour le formulaire de mot de passe
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [photoPreview, setPhotoPreview] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [userPhoto, setUserPhoto] = useState(null);

  // Charger les données au montage du composant
  useEffect(() => {
    if (agent?.id) {
      loadUserData();
    }
  }, [agent]);

  const loadUserData = async () => {
    try {
      setLoading(true);
      
      // Charger profil, préférences et notifications en parallèle
      const [profileData, preferencesData, notificationsData, unreadCountData] = await Promise.all([
        getAgentProfile(agent.id).catch(() => null),
        getUserPreferences(agent.id).catch(() => ({
          sound_notifications: true,
          email_notifications: true,
          dark_mode: false,
          language: 'fr'
        })),
        getUserNotifications(agent.id).catch(() => []),
        getUnreadNotificationsCount(agent.id).catch(() => 0)
      ]);

      if (profileData) {
        setProfile(profileData);
        setUserPhoto(profileData.photo_url);
        setProfileForm({
          nom: profileData.nom || agent.nom || '',
          email: profileData.email || agent.email || '',
          telephone: profileData.telephone || '',
          role: profileData.role || agent.role || ''
        });
      } else {
        // Si pas de profil, utiliser les données de l'agent connecté
        setProfileForm({
          nom: agent.nom || '',
          email: agent.email || '',
          telephone: '',
          role: agent.role || ''
        });
      }

      setPreferences(preferencesData);
      setNotifications(notificationsData);
      setUnreadCount(unreadCountData);
    } catch (error) {
      console.error('Erreur chargement données utilisateur:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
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

  // Fermer les panneaux quand on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Vérifier si le clic est en dehors des panneaux
      if (!event.target.closest('.notification-panel') && 
          !event.target.closest('.notification-button') &&
          showNotifications) {
        setShowNotifications(false);
      }
      if (!event.target.closest('.settings-panel') && 
          !event.target.closest('.settings-button') &&
          showSettings) {
        setShowSettings(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showNotifications, showSettings]);

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/admin' },
    { icon: FileText, label: 'Demandes', path: '/admin/dashboard' },
    { icon: Newspaper, label: 'Actualités', path: '/admin/actualites' },
    { icon: Calendar, label: 'Agenda', path: '/admin/agenda' },
    { icon: Award, label: 'Réalisations', path: '/admin/realisations' },
    { icon: Image, label: 'Galerie', path: '/admin/galerie' },
    { icon: FolderOpen, label: 'Documents', path: '/admin/documents' },
  ];

  // Recherche globale avec Supabase
  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    try {
      const results = await globalAdminSearch(query);
      
      const formatted = [];
      
      // Formater les résultats
      results.actualites?.forEach(item => {
        formatted.push({
          type: 'Actualité',
          title: item.titre,
          path: '/admin/actualites',
          icon: Newspaper
        });
      });
      
      results.documents?.forEach(item => {
        formatted.push({
          type: 'Document',
          title: item.titre,
          path: '/admin/documents',
          icon: FolderOpen
        });
      });
      
      results.agenda?.forEach(item => {
        formatted.push({
          type: 'Événement',
          title: item.titre,
          path: '/admin/agenda',
          icon: Calendar
        });
      });
      
      results.demandes?.forEach(item => {
        formatted.push({
          type: 'Demande',
          title: `${item.type_document} - ${item.nom_complet}`,
          path: '/admin/dashboard',
          icon: FileText
        });
      });

      setSearchResults(formatted);
    } catch (error) {
      console.error('Erreur recherche:', error);
    }
  };

  const markAsRead = async (id) => {
    try {
      await markNotificationAsRead(id, agent.id);
      setNotifications(notifications.map(n => 
        n.id === id ? { ...n, read: true } : n
      ));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Erreur marquage notification:', error);
      alert('Erreur lors du marquage de la notification');
    }
  };

  const deleteNotif = async (id) => {
    try {
      await deleteNotification(id, agent.id);
      setNotifications(notifications.filter(n => n.id !== id));
      const wasUnread = notifications.find(n => n.id === id)?.read === false;
      if (wasUnread) {
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error('Erreur suppression notification:', error);
      alert('Erreur lors de la suppression de la notification');
    }
  };

  const markAllAsRead = async () => {
    try {
      const unreadNotifs = notifications.filter(n => !n.read);
      await Promise.all(unreadNotifs.map(n => markNotificationAsRead(n.id, agent.id)));
      setNotifications(notifications.map(n => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error('Erreur marquage toutes notifications:', error);
      alert('Erreur lors du marquage des notifications');
    }
  };

  // Gestion des modals de réglages
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    
    try {
      await updateAgentProfile(agent.id, {
        nom: profileForm.nom,
        email: profileForm.email,
        telephone: profileForm.telephone
      });
      
      alert('Profil mis à jour avec succès !');
      setShowProfileModal(false);
      setShowSettings(false);
      
      // Recharger le profil
      const updated = await getAgentProfile(agent.id);
      setProfile(updated);
    } catch (error) {
      console.error('Erreur mise à jour profil:', error);
      alert('Erreur lors de la mise à jour du profil: ' + error.message);
    }
  };

  const handleChangePhoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Vérifier la taille (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert('La photo ne doit pas dépasser 2MB');
        return;
      }
      
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSavePhoto = async () => {
    if (!photoFile) return;
    
    try {
      const photoUrl = await uploadAgentPhoto(agent.id, photoFile);
      setUserPhoto(photoUrl);
      alert('Photo mise à jour avec succès !');
      setShowPhotoModal(false);
      setShowSettings(false);
      setPhotoPreview(null);
      setPhotoFile(null);
      
      // Recharger le profil
      const updated = await getAgentProfile(agent.id);
      setProfile(updated);
    } catch (error) {
      console.error('Erreur upload photo:', error);
      alert('Erreur lors de l\'upload de la photo: ' + error.message);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    
    if (passwordForm.newPassword.length < 6) {
      alert('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    try {
      await changePassword(passwordForm.currentPassword, passwordForm.newPassword);
      alert('Mot de passe changé avec succès !');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setShowPasswordModal(false);
      setShowSettings(false);
    } catch (error) {
      console.error('Erreur changement mot de passe:', error);
      alert('Erreur lors du changement de mot de passe: ' + error.message);
    }
  };

  const handleSavePreferences = async () => {
    try {
      await updateUserPreferences(agent.id, preferences);
      alert('Préférences enregistrées avec succès !');
      setShowPreferencesModal(false);
      setShowSettings(false);
    } catch (error) {
      console.error('Erreur sauvegarde préférences:', error);
      alert('Erreur lors de la sauvegarde des préférences: ' + error.message);
    }
  };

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
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                    isActive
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
            <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-gray-900 shadow-md overflow-hidden">
              {userPhoto ? (
                <img src={userPhoto} alt="Profil" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-senegal-yellow to-yellow-500 flex items-center justify-center">
                  {agent?.nom?.charAt(0) || 'A'}
                </div>
              )}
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
              <h1 className="text-xl font-bold text-gray-900">{title}</h1>
              {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Recherche */}
            <div className="hidden md:block relative">
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
                <Search size={18} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="bg-transparent border-none outline-none text-sm w-64"
                />
                {searchQuery && (
                  <button onClick={() => { setSearchQuery(''); setSearchResults([]); }}>
                    <X size={16} className="text-gray-400 hover:text-gray-600" />
                  </button>
                )}
              </div>
              
              {/* Résultats de recherche */}
              {searchResults.length > 0 && (
                <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-xl border border-gray-200 max-h-96 overflow-y-auto z-50">
                  {searchResults.map((result, index) => {
                    const Icon = result.icon;
                    return (
                      <Link
                        key={index}
                        to={result.path}
                        onClick={() => { setSearchQuery(''); setSearchResults([]); }}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
                      >
                        <Icon size={18} className="text-senegal-green" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{result.title}</p>
                          <p className="text-xs text-gray-500">{result.type}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowSettings(false);
                }}
                className="notification-button p-2 hover:bg-gray-100 rounded-lg relative transition-colors"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Panel Notifications */}
              {showNotifications && (
                <div className="notification-panel absolute right-0 top-full mt-2 w-96 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                  <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                    <h3 className="font-bold text-gray-900">Notifications</h3>
                    <div className="flex items-center gap-2">
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllAsRead}
                          className="text-xs text-senegal-green hover:underline"
                        >
                          Tout marquer comme lu
                        </button>
                      )}
                      <button onClick={() => setShowNotifications(false)}>
                        <X size={18} className="text-gray-400 hover:text-gray-600" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-gray-500">
                        <Bell size={48} className="mx-auto mb-2 opacity-30" />
                        <p>Aucune notification</p>
                      </div>
                    ) : (
                      notifications.map((notif) => {
                        // Calculer le temps relatif
                        const timeAgo = (created) => {
                          const now = new Date();
                          const createdDate = new Date(created);
                          const diffMs = now - createdDate;
                          const diffMins = Math.floor(diffMs / 60000);
                          const diffHours = Math.floor(diffMs / 3600000);
                          const diffDays = Math.floor(diffMs / 86400000);
                          
                          if (diffMins < 1) return 'À l\'instant';
                          if (diffMins < 60) return `${diffMins} min`;
                          if (diffHours < 24) return `${diffHours}h`;
                          return `${diffDays} jour${diffDays > 1 ? 's' : ''}`;
                        };
                        
                        return (
                        <div
                          key={notif.id}
                          className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors ${!notif.read ? 'bg-blue-50' : ''}`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1">
                              <p className={`text-sm ${!notif.read ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                                {notif.message || notif.title}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">Il y a {timeAgo(notif.created_at)}</p>
                            </div>
                            <div className="flex items-center gap-1">
                              {!notif.read && (
                                <button
                                  onClick={() => markAsRead(notif.id)}
                                  className="p-1 text-senegal-green hover:bg-green-50 rounded"
                                  title="Marquer comme lu"
                                >
                                  <Check size={16} />
                                </button>
                              )}
                              <button
                                onClick={() => deleteNotif(notif.id)}
                                className="p-1 text-red-600 hover:bg-red-50 rounded"
                                title="Supprimer"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        </div>
                      );})
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Réglages */}
            <div className="relative">
              <button 
                onClick={() => {
                  console.log('Settings button clicked! Current state:', showSettings);
                  setShowSettings(!showSettings);
                  setShowNotifications(false);
                }}
                className="settings-button p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Settings size={20} />
              </button>

              {/* Panel Réglages */}
              {showSettings && (
                <div className="settings-panel absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                  <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                    <h3 className="font-bold text-gray-900">Réglages</h3>
                    <button onClick={() => setShowSettings(false)}>
                      <X size={18} className="text-gray-400 hover:text-gray-600" />
                    </button>
                  </div>
                  
                  <div className="p-4 space-y-4">
                    {/* Profil */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                        <User size={16} />
                        Profil
                      </h4>
                      <div className="space-y-2 pl-6">
                        <button 
                          onClick={() => {
                            setShowProfileModal(true);
                            setShowSettings(false);
                          }}
                          className="text-sm text-gray-600 hover:text-senegal-green transition-colors block w-full text-left"
                        >
                          Modifier mes informations
                        </button>
                        <button 
                          onClick={() => {
                            setShowPhotoModal(true);
                            setShowSettings(false);
                          }}
                          className="text-sm text-gray-600 hover:text-senegal-green transition-colors block w-full text-left"
                        >
                          Changer ma photo
                        </button>
                      </div>
                    </div>

                    {/* Sécurité */}
                    <div className="border-t border-gray-100 pt-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                        <Lock size={16} />
                        Sécurité
                      </h4>
                      <div className="space-y-2 pl-6">
                        <button 
                          onClick={() => {
                            setShowPasswordModal(true);
                            setShowSettings(false);
                          }}
                          className="text-sm text-gray-600 hover:text-senegal-green transition-colors block w-full text-left"
                        >
                          Changer mon mot de passe
                        </button>
                        <button className="text-sm text-gray-600 hover:text-senegal-green transition-colors block w-full text-left">
                          Activer l'authentification à deux facteurs
                        </button>
                      </div>
                    </div>

                    {/* Préférences */}
                    <div className="border-t border-gray-100 pt-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                        <Palette size={16} />
                        Préférences
                      </h4>
                      <div className="space-y-3 pl-6">
                        <label className="flex items-center justify-between cursor-pointer">
                          <span className="text-sm text-gray-600">Notifications sonores</span>
                          <input 
                            type="checkbox" 
                            checked={preferences?.sound_notifications || false}
                            onChange={(e) => setPreferences({...preferences, sound_notifications: e.target.checked})}
                            className="rounded text-senegal-green focus:ring-senegal-green" 
                          />
                        </label>
                        <label className="flex items-center justify-between cursor-pointer">
                          <span className="text-sm text-gray-600">Notifications par email</span>
                          <input 
                            type="checkbox" 
                            checked={preferences?.email_notifications || false}
                            onChange={(e) => setPreferences({...preferences, email_notifications: e.target.checked})}
                            className="rounded text-senegal-green focus:ring-senegal-green" 
                          />
                        </label>
                        <label className="flex items-center justify-between cursor-pointer">
                          <span className="text-sm text-gray-600">Mode sombre</span>
                          <input 
                            type="checkbox" 
                            checked={preferences?.dark_mode || false}
                            onChange={(e) => setPreferences({...preferences, dark_mode: e.target.checked})}
                            className="rounded text-senegal-green focus:ring-senegal-green" 
                          />
                        </label>
                        <button
                          onClick={() => {
                            setShowPreferencesModal(true);
                            setShowSettings(false);
                          }}
                          className="text-sm text-senegal-green hover:underline"
                        >
                          Plus de préférences...
                        </button>
                      </div>
                    </div>

                    {/* Langue */}
                    <div className="border-t border-gray-100 pt-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                        <Globe size={16} />
                        Langue
                      </h4>
                      <div className="pl-6">
                        <select 
                          value={preferences?.language || 'fr'}
                          onChange={(e) => setPreferences({...preferences, language: e.target.value})}
                          className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                        >
                          <option value="fr">Français</option>
                          <option value="wo">Wolof</option>
                          <option value="en">English</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-gray-200 bg-gray-50">
                    <button 
                      onClick={handleSavePreferences}
                      className="w-full py-2 px-4 bg-senegal-green text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                    >
                      Enregistrer les modifications
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>

      {/* Modal Profil */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-xl max-w-md w-full shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">Modifier mon profil</h2>
                <button onClick={() => setShowProfileModal(false)}>
                  <X size={20} className="text-gray-400 hover:text-gray-600" />
                </button>
              </div>
            </div>
            <form onSubmit={handleUpdateProfile} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                <input
                  type="text"
                  value={profileForm.nom}
                  onChange={(e) => setProfileForm({...profileForm, nom: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                <input
                  type="tel"
                  value={profileForm.telephone}
                  onChange={(e) => setProfileForm({...profileForm, telephone: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-2 px-4 bg-senegal-green text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Enregistrer
                </button>
                <button
                  type="button"
                  onClick={() => setShowProfileModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Photo */}
      {showPhotoModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-xl max-w-md w-full shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">Changer ma photo</h2>
                <button onClick={() => { setShowPhotoModal(false); setPhotoPreview(null); }}>
                  <X size={20} className="text-gray-400 hover:text-gray-600" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex flex-col items-center">
                <div className="w-32 h-32 rounded-full flex items-center justify-center text-4xl font-bold text-gray-900 mb-4 overflow-hidden border-4 border-gray-200">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Aperçu" className="w-full h-full object-cover" />
                  ) : userPhoto ? (
                    <img src={userPhoto} alt="Photo actuelle" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-senegal-yellow to-yellow-500 flex items-center justify-center">
                      {agent?.nom?.charAt(0) || 'A'}
                    </div>
                  )}
                </div>
                <label className="cursor-pointer px-4 py-2 bg-senegal-green text-white rounded-lg hover:bg-green-700 transition-colors">
                  Choisir une photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleChangePhoto}
                    className="hidden"
                  />
                </label>
                <p className="text-xs text-gray-500 mt-2">JPG, PNG ou GIF (max 2MB)</p>
                {userPhoto && !photoPreview && (
                  <button
                    onClick={async () => {
                      try {
                        await updateAgentProfile(agent.id, { photo_url: null });
                        setUserPhoto(null);
                        alert('Photo supprimée avec succès !');
                        setShowPhotoModal(false);
                        const updated = await getAgentProfile(agent.id);
                        setProfile(updated);
                      } catch (error) {
                        alert('Erreur lors de la suppression: ' + error.message);
                      }
                    }}
                    className="mt-2 text-xs text-red-600 hover:underline"
                  >
                    Supprimer ma photo
                  </button>
                )}
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleSavePhoto}
                  disabled={!photoPreview || loading}
                  className="flex-1 py-2 px-4 bg-senegal-green text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Upload...' : 'Enregistrer'}
                </button>
                <button
                  onClick={() => { setShowPhotoModal(false); setPhotoPreview(null); setPhotoFile(null); }}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Mot de passe */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-xl max-w-md w-full shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">Changer mon mot de passe</h2>
                <button onClick={() => setShowPasswordModal(false)}>
                  <X size={20} className="text-gray-400 hover:text-gray-600" />
                </button>
              </div>
            </div>
            <form onSubmit={handleChangePassword} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe actuel</label>
                <input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nouveau mot de passe</label>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                  required
                  minLength={6}
                />
                <p className="text-xs text-gray-500 mt-1">Minimum 6 caractères</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirmer le nouveau mot de passe</label>
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-senegal-green focus:border-transparent"
                  required
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-2 px-4 bg-senegal-green text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Changer le mot de passe
                </button>
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
