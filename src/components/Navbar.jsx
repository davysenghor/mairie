import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, MapPin, Lightbulb } from "lucide-react";
import { commune } from "../data/commune";
import SenegalFlag from "./SenegalFlag";
import { asset } from "../utils/asset";

const navItems = [
  { path: "/", label: "Accueil" },
  { 
    path: "/commune", 
    label: "La Commune",
    submenu: [
      { path: "/commune", label: "Présentation" },
      { path: "/commune/realisations", label: "Réalisations" },
      { path: "/commune/galerie", label: "Galerie Photos" },
    ]
  },
  { path: "/services", label: "Services" },
  { path: "/actualites", label: "Actualités" },
  { path: "/agenda", label: "Agenda des événements" },
  { path: "/documents", label: "Documents" },
  { path: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenSubmenu(null);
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
              <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 flex-shrink-0">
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
                item.submenu ? (
                  /* Item avec sous-menu */
                  <div key={item.path} className="relative group">
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `px-2.5 py-2 rounded-lg font-medium text-xs xl:text-sm transition-all duration-200 whitespace-nowrap flex items-center gap-1 ${
                          isActive || location.pathname.startsWith(item.path)
                            ? "text-senegal-green bg-senegal-green/10"
                            : "text-neutral-600 hover:text-senegal-green hover:bg-neutral-100"
                        }`
                      }
                    >
                      {item.label}
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </NavLink>
                    {/* Sous-menu déroulant */}
                    <div className="absolute left-0 top-full mt-1 w-56 bg-white rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="py-2">
                        {item.submenu.map((subitem) => (
                          <NavLink
                            key={subitem.path}
                            to={subitem.path}
                            className={({ isActive }) =>
                              `block px-4 py-2.5 text-sm transition-colors ${
                                isActive
                                  ? "text-senegal-green bg-senegal-green/10 font-medium"
                                  : "text-neutral-700 hover:text-senegal-green hover:bg-neutral-50"
                              }`
                            }
                          >
                            {subitem.label}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Item normal sans sous-menu */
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
                )
              ))}
            </div>

            {/* Boutons CTA à droite */}
            <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
              {/* Bouton Boîte à idées toujours visible avec bonnet de Noël SUPER ANIMÉ */}
              <NavLink
                to="/boite-a-idees"
                id="btn-boite-idees"
                className={({ isActive }) =>
                  `relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-sm ${
                    isActive
                      ? "bg-senegal-green text-white shadow-md"
                      : "bg-senegal-green text-white hover:bg-senegal-green/90 hover:shadow-md hover:-translate-y-0.5"
                  }`
                }
              >
                {/* Bonnet de Noël ULTRA ANIMÉ avec effets créatifs */}
                <div className="absolute -top-7 -right-3 z-10">
                  {/* Flocons de neige autour du bonnet */}
                  <div className="absolute -top-2 -left-2 w-1 h-1 bg-white rounded-full animate-snow opacity-70" style={{ animationDelay: '0s' }}/>
                  <div className="absolute -top-1 right-2 w-1 h-1 bg-white rounded-full animate-snow opacity-60" style={{ animationDelay: '0.5s' }}/>
                  <div className="absolute top-2 -left-3 w-1 h-1 bg-white rounded-full animate-snow opacity-50" style={{ animationDelay: '1s' }}/>
                  
                  {/* Bonnet avec animations combinées */}
                  <div className="relative w-9 h-9" style={{ 
                    animation: 'bounceSlow 3s ease-in-out infinite, swing 4s ease-in-out infinite' 
                  }}>
                    
                    {/* Triangle rouge du bonnet avec rotation */}
                    <div 
                      className="absolute w-8 h-8 bg-gradient-to-br from-red-400 via-red-600 to-red-800 shadow-2xl"
                      style={{ 
                        clipPath: 'polygon(50% 0%, 10% 90%, 90% 90%)',
                        transform: 'rotate(-15deg)',
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.4))',
                        animation: 'wiggle 2.5s ease-in-out infinite'
                      }}
                    >
                      {/* Reflet brillant animé */}
                      <div className="absolute top-2 left-2 w-2 h-2 bg-white/60 rounded-full blur-sm animate-sparkle"></div>
                    </div>
                    
                    {/* Bordure blanche pelucheuse */}
                    <div 
                      className="absolute bottom-2 left-1 right-1 h-1.5 bg-white rounded-full shadow-lg"
                      style={{ transform: 'rotate(-15deg)' }}
                    />
                    
                    {/* Pompon avec glow pulsant */}
                    <div 
                      className="absolute -top-1 right-0.5 w-3 h-3 bg-white rounded-full animate-pulse-glow"
                      style={{ 
                        boxShadow: '0 0 15px rgba(255,255,255,0.8), 0 0 25px rgba(255,255,255,0.5), inset 0 0 5px rgba(200,200,200,0.3)'
                      }}
                    />
                    
                    {/* Étoiles scintillantes autour */}
                    <div className="absolute -top-3 left-1 text-yellow-200 text-xs animate-sparkle" style={{ animationDelay: '0.3s' }}>✨</div>
                    <div className="absolute top-1 -right-3 text-yellow-200 text-xs animate-sparkle" style={{ animationDelay: '0.7s' }}>✨</div>
                  </div>
                </div>
                
                <Lightbulb size={16} />
                Boîte à idées
              </NavLink>
            </div>

            {/* Actions mobiles : Boîte à idées à côté du menu avec bonnet ANIMÉ */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0 lg:hidden">
              <NavLink
                to="/boite-a-idees"
                className={({ isActive }) =>
                  `relative inline-flex items-center gap-1.5 px-2.5 py-2 sm:px-3.5 sm:py-2 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 shadow-sm ${
                    isActive
                      ? "bg-senegal-green text-white shadow-md ring-2 ring-senegal-green/30"
                      : "bg-senegal-green text-white hover:bg-senegal-green/90"
                  }`
                }
              >
                {/* Bonnet de Noël animé mobile avec effets */}
                <div className="absolute -top-6 -right-1 z-10">
                  {/* Petit flocon */}
                  <div className="absolute -top-1 left-1 w-0.5 h-0.5 bg-white rounded-full animate-snow opacity-70"/>
                  
                  <div className="relative w-7 h-7" style={{ animation: 'bounceSlow 3s ease-in-out infinite, swing 4s ease-in-out infinite' }}>
                    <div 
                      className="absolute w-6 h-6 bg-gradient-to-br from-red-400 via-red-600 to-red-800 shadow-lg"
                      style={{ 
                        clipPath: 'polygon(50% 0%, 10% 90%, 90% 90%)',
                        transform: 'rotate(-15deg)',
                        animation: 'wiggle 2.5s ease-in-out infinite'
                      }}
                    >
                      <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 bg-white/60 rounded-full blur-sm animate-sparkle"></div>
                    </div>
                    <div className="absolute bottom-1 left-0.5 right-0.5 h-1 bg-white rounded-full shadow" style={{ transform: 'rotate(-15deg)' }}/>
                    <div 
                      className="absolute -top-0.5 right-0 w-2 h-2 bg-white rounded-full animate-pulse-glow"
                      style={{ boxShadow: '0 0 10px rgba(255,255,255,0.7)' }}
                    />
                    <div className="absolute -top-2 left-0 text-yellow-200 text-[8px] animate-sparkle">✨</div>
                  </div>
                </div>
                <Lightbulb size={15} className="flex-shrink-0" />
                <span>Boîte à idées</span>
              </NavLink>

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
                item.submenu ? (
                  /* Item avec sous-menu mobile */
                  <div key={item.path}>
                    <button
                      onClick={() => setOpenSubmenu(openSubmenu === item.path ? null : item.path)}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-lg font-medium text-neutral-700 hover:bg-neutral-100 transition-colors"
                    >
                      <span>{item.label}</span>
                      <svg 
                        className={`w-4 h-4 transition-transform ${openSubmenu === item.path ? 'rotate-180' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {/* Sous-menu déroulant mobile */}
                    {openSubmenu === item.path && (
                      <div className="pl-4 space-y-1 animate-fade-in">
                        {item.submenu.map((subitem) => (
                          <NavLink
                            key={subitem.path}
                            to={subitem.path}
                            className={({ isActive }) =>
                              `block px-4 py-2.5 rounded-lg text-sm transition-colors ${
                                isActive
                                  ? "text-senegal-green bg-senegal-green/10 font-medium"
                                  : "text-neutral-600 hover:bg-neutral-100"
                              }`
                            }
                          >
                            {subitem.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Item normal sans sous-menu */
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
                )
              ))}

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
