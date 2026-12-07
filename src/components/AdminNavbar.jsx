import { LogOut, User, FileText, Users, Newspaper, Calendar, FolderOpen } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { commune } from "../data/commune";
import { asset } from "../utils/asset";

export default function AdminNavbar() {
  const { agent, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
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

          {/* Navigation admin */}
          <div className="flex items-center gap-2">
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-senegal-green text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <Users size={18} />
              <span className="hidden md:inline">Accueil</span>
            </NavLink>

            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-senegal-green text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <FileText size={18} />
              <span className="hidden md:inline">Demandes</span>
            </NavLink>

            <NavLink
              to="/admin/actualites"
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-senegal-green text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <Newspaper size={18} />
              <span className="hidden md:inline">Actualités</span>
            </NavLink>

            <NavLink
              to="/admin/agenda"
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-senegal-green text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <Calendar size={18} />
              <span className="hidden md:inline">Agenda</span>
            </NavLink>

            <NavLink
              to="/admin/documents"
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-senegal-green text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <FolderOpen size={18} />
              <span className="hidden md:inline">Documents</span>
            </NavLink>
          </div>

          {/* Infos agent + Déconnexion */}
          <div className="flex items-center gap-4">
            {/* Info agent */}
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
              <User size={18} className="text-gray-600" />
              <div className="hidden md:block">
                <p className="text-sm font-medium text-gray-900">
                  {agent?.nom_complet || 'Agent'}
                </p>
                <p className="text-xs text-gray-500 capitalize">
                  {agent?.role?.replace('_', ' ') || 'Administrateur'}
                </p>
              </div>
            </div>

            {/* Bouton déconnexion */}
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium text-sm"
            >
              <LogOut size={18} />
              <span className="hidden md:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
