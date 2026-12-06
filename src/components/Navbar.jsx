import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, MapPin, Lightbulb, Shield, LogOut } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { commune } from "../data/commune";
import SenegalFlag from "./SenegalFlag";
import { asset } from "../utils/asset";

const navItems = [
  { path: "/", label: "Accueil" },
  { path: "/commune", label: "La Commune" },
  { path: "/services", label: "Services" },
  { path: "/actualites", label: "Actualités" },
  { path: "/agenda", label: "Agenda des événements" },
  { path: "/documents", label: "Documents" },
  { path: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isAuthenticated, agent, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Bandeau supérieur */}
      <div className="bg-senegal-green text-white text-sm hidden md:block">
        <div className="container-mairie flex items-center justify-between py-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} />
              {commune.adresse}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone size={14} />
              {commune.telephone}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <SenegalFlag className="h-4 w-6" />
            <span className="text-senegal-yellow font-medium">République du Sénégal</span>
          </div>
        </div>
      </div>

      <nav className={`sticky top-0 z-50 bg-white shadow-md transition-all duration-300 ${scrolled ? "shadow-lg" : ""}`}>
        <div className="container-mairie">
          <div className="flex items-center justify-between h-20 sm:h-24 lg:h-28 gap-2 sm:gap-3">

            {/* Logo */}
            <NavLink to="/" className="flex items-center gap-2 sm:gap-3 group min-w-0 lg:flex-shrink-0">
              <div className="w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24 flex-shrink-0">
                <img
                  src={asset("/images/logo-tanaff.jpg")}
                  alt="Logo Commune de Tanaff"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="min-w-0">
                <h1 className="text-sm sm:text-lg font-serif font-bold text-senegal-green leading-tight truncate">
                  {commune.nomComplet}
                </h1>
                <p className="text-[11px] sm:text-xs text-neutral-500 truncate">Hôtel de Ville, Sénégal</p>
              </div>
            </NavLink>

            {/* Liens de navigation — desktop */}
            <div className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-2.5 py-2 rounded-lg font-medium text-xs xl:text-sm transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? "text-senegal-green bg-senegal-green/10"
                        : "text-neutral-600 hover:text-senegal-green hover:bg-neutral-100"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            {/* Boutons CTA à droite */}
            <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
              {isAuthenticated ? (
                <>
                  <NavLink
                    to="/admin"
                    className={({ isActive }) =>
                      `inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-sm ${
                        isActive
                          ? "bg-blue-600 text-white shadow-md"
                          : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md hover:-translate-y-0.5"
                      }`
                    }
                  >
                    <Shield size={16} />
                    Tableau de bord
                  </NavLink>

                  <button
                    onClick={logout}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm bg-red-600 text-white hover:bg-red-700 transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    <LogOut size={16} />
                    Déconnexion
                  </button>
                </>
              ) : (
                <NavLink
                  to="/boite-a-idees"
                  id="btn-boite-idees"
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-sm ${
                      isActive
                        ? "bg-senegal-green text-white shadow-md"
                        : "bg-senegal-green text-white hover:bg-senegal-green/90 hover:shadow-md hover:-translate-y-0.5"
                    }`
                  }
                >
                  <Lightbulb size={16} />
                  Boîte à idées
                </NavLink>
              )}
            </div>

            {/* Actions mobiles : Boîte à idées à côté du menu */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0 lg:hidden">
              {!isAuthenticated && (
                <NavLink
                  to="/boite-a-idees"
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 px-2.5 py-2 sm:px-3.5 sm:py-2 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 shadow-sm ${
                      isActive
                        ? "bg-senegal-green text-white shadow-md ring-2 ring-senegal-green/30"
                        : "bg-senegal-green text-white hover:bg-senegal-green/90"
                    }`
                  }
                >
                  <Lightbulb size={15} className="flex-shrink-0" />
                  <span>Boîte à idées</span>
                </NavLink>
              )}

              <button
                className="p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Barre tricolore */}
        <div className="tricolor-bar">
          <div className="w-1/3 bg-senegal-green" />
          <div className="w-1/3 bg-senegal-yellow" />
          <div className="w-1/3 bg-senegal-red" />
        </div>

        {/* Menu mobile */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-neutral-200 animate-fade-in">
            <div className="container-mairie py-4 space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg font-medium transition-colors ${
                      isActive
                        ? "text-senegal-green bg-senegal-green/10"
                        : "text-neutral-700 hover:bg-neutral-100"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {/* Administration — mobile */}
              {isAuthenticated && (
                <>
                  <NavLink
                    to="/admin"
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-4 py-3 rounded-lg font-semibold transition-colors ${
                        isActive
                          ? "bg-blue-600 text-white"
                          : "bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white"
                      }`
                    }
                  >
                    <Shield size={16} />
                    Tableau de bord
                  </NavLink>

                  <button
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="flex items-center gap-2 px-4 py-3 rounded-lg font-semibold bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors w-full"
                  >
                    <LogOut size={16} />
                    Déconnexion
                  </button>
                </>
              )}

              <div className="pt-4 border-t border-neutral-200 space-y-2 text-sm text-neutral-500">
                <p className="flex items-center gap-2 px-4">
                  <Phone size={14} /> {commune.telephone}
                </p>
                <p className="flex items-center gap-2 px-4">
                  <MapPin size={14} /> {commune.adresse}
                </p>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
