import { LogOut, User, FileText, Users, Newspaper, Calendar, FolderOpen, Menu, X, Award, Image } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { commune } from "../data/commune";
import { asset } from "../utils/asset";
import { useState } from "react";

export default function AdminNavbar() {
  const { agent, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { to: "/admin", icon: Users, label: "Accueil", end: true },
    { to: "/admin/dashboard", icon: FileText, label: "Demandes" },
    { to: "/admin/actualites", icon: Newspaper, label: "Actualités" },
    { to: "/admin/agenda", icon: Calendar, label: "Agenda" },
    { to: "/admin/documents", icon: FolderOpen, label: "Documents" },
    { to: "/admin/realisations", icon: Award, label: "Réalisations" },
    { to: "/admin/galerie", icon: Image, label: "Galerie" },
  ];

  return (
    <>
      <nav className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Header */}
          <div className="flex lg:hidden items-center justify-between h-16">
            {/* Logo + Titre mobile */}
            <div className="flex items-center gap-2">
              <img
                src={asset("/images/logo-tanaff.jpg")}
                alt="Logo"
                className="w-10 h-10 rounded-full flex-shrink-0"
              />
              <div className="min-w-0">
                <h1 className="text-sm font-bold text-gray-900 truncate">
                  Commune de Tanaff
                </h1>
                <p className="text-xs text-gray-500">Admin</p>
              </div>
            </div>

            {/* Boutons mobile : Déconnexion + Menu */}
            <div className="flex items-center gap-2">
              <button
                onClick={logout}
                className="flex items-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                title="Déconnexion"
              >
                <LogOut size={16} />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex items-center justify-center w-10 h-10 bg-senegal-green text-white rounded-lg hover:bg-green-700 transition-colors"
                aria-label="Menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Desktop Header */}
          <div className="hidden lg:flex items-center justify-between h-20">
            {/* Logo et titre */}
            <div className="flex items-center gap-3">
              <img
                src={asset("/images/logo-tanaff.jpg")}
                alt="Logo"
                className="w-14 h-14 rounded-full"
              />
              <div>
                <h1 className="text-lg font-bold text-gray-900">
                  {commune.nomComplet}
                </h1>
                <p className="text-xs text-gray-500">Espace Administration</p>
              </div>
            </div>

            {/* Navigation admin desktop */}
            <div className="flex items-center gap-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                        isActive
                          ? "bg-senegal-green text-white"
                          : "text-gray-700 hover:bg-gray-100"
                      }`
                    }
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>

            {/* Infos agent + Déconnexion desktop */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
                <User size={18} className="text-gray-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {agent?.nom_complet || 'Agent'}
                  </p>
                  <p className="text-xs text-gray-500 capitalize">
                    {agent?.role?.replace('_', ' ') || 'Administrateur'}
                  </p>
                </div>
              </div>

              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium text-sm"
              >
                <LogOut size={18} />
                <span>Déconnexion</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Menu mobile slide-down */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {/* Info agent en haut du menu mobile */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg mb-3">
              <User size={20} className="text-gray-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {agent?.nom_complet || 'Agent'}
                </p>
                <p className="text-xs text-gray-500 capitalize">
                  {agent?.role?.replace('_', ' ') || 'Administrateur'}
                </p>
              </div>
            </div>

            {/* Menu items */}
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? "bg-senegal-green text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    }`
                  }
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
