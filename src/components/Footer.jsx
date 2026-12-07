import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, ArrowRight, Lightbulb, Shield } from "lucide-react";
import { commune } from "../data/commune";
import SenegalFlag from "./SenegalFlag";
import { asset } from "../utils/asset";

export default function Footer() {
  return (
    <footer className="bg-neutral-800 text-neutral-300 mt-auto">
      <div className="tricolor-bar">
        <div className="w-1/3 bg-senegal-green" />
        <div className="w-1/3 bg-senegal-yellow" />
        <div className="w-1/3 bg-senegal-red" />
      </div>

      <div className="container-mairie py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                <img
                  src={asset("/images/logo-tanaff.jpg")}
                  alt="Logo Commune de Tanaff"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-white font-serif font-bold text-base">{commune.nomComplet}</h3>
                <p className="text-xs text-neutral-400">Hôtel de Ville, Sénégal</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-neutral-400">
              Site officiel de la mairie de Tanaff. Carrefour de la Moyenne-Casamance, l'administration communale au service du citoyen, pour une commune tournée vers le développement et les échanges transfrontaliers.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <SenegalFlag className="h-5 w-8" />
              <span className="text-xs text-senegal-yellow font-medium">République du Sénégal</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="flex items-center gap-2 hover:text-senegal-yellow transition-colors"><ArrowRight size={12} /> Accueil</Link></li>
              <li><Link to="/commune" className="flex items-center gap-2 hover:text-senegal-yellow transition-colors"><ArrowRight size={12} /> La Commune</Link></li>
              <li><Link to="/services" className="flex items-center gap-2 hover:text-senegal-yellow transition-colors"><ArrowRight size={12} /> Services Administratifs</Link></li>
              <li><Link to="/actualites" className="flex items-center gap-2 hover:text-senegal-yellow transition-colors"><ArrowRight size={12} /> Actualités</Link></li>
              <li><Link to="/agenda" className="flex items-center gap-2 hover:text-senegal-yellow transition-colors"><ArrowRight size={12} /> Agenda des événements</Link></li>
              <li><Link to="/documents" className="flex items-center gap-2 hover:text-senegal-yellow transition-colors"><ArrowRight size={12} /> Documents Officiels</Link></li>
              <li><Link to="/contact" className="flex items-center gap-2 hover:text-senegal-yellow transition-colors"><ArrowRight size={12} /> Contact</Link></li>
              <li>
                <Link to="/boite-a-idees" className="flex items-center gap-2 text-senegal-yellow hover:text-white transition-colors font-medium">
                  <Lightbulb size={12} /> Boîte à Idées
                </Link>
              </li>
              <li>
                <Link to="/demande-document" className="flex items-center gap-2 text-senegal-yellow hover:text-white transition-colors font-medium">
                  <ArrowRight size={12} /> Demande en ligne
                </Link>
              </li>
              <li>
                <Link to="/suivre-demande" className="flex items-center gap-2 hover:text-senegal-yellow transition-colors">
                  <ArrowRight size={12} /> Suivre ma demande
                </Link>
              </li>
              <li>
                <Link to="/agent/login" className="flex items-center gap-2 text-neutral-400 hover:text-senegal-yellow transition-colors">
                  <Shield size={12} /> Espace Agent
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services" className="flex items-center gap-2 hover:text-senegal-yellow transition-colors"><ArrowRight size={12} /> État Civil</Link></li>
              <li><Link to="/services" className="flex items-center gap-2 hover:text-senegal-yellow transition-colors"><ArrowRight size={12} /> Urbanisme & Permis</Link></li>
              <li><Link to="/services" className="flex items-center gap-2 hover:text-senegal-yellow transition-colors"><ArrowRight size={12} /> Légalisation de documents</Link></li>
              <li><Link to="/services" className="flex items-center gap-2 hover:text-senegal-yellow transition-colors"><ArrowRight size={12} /> Certificat d'indigence</Link></li>
              <li><Link to="/services" className="flex items-center gap-2 hover:text-senegal-yellow transition-colors"><ArrowRight size={12} /> Attestation de vie</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-senegal-green mt-0.5 flex-shrink-0" />
                <span>{commune.adresse}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="text-senegal-green mt-0.5 flex-shrink-0" />
                <div>
                  <p>{commune.telephone}</p>
                  <p>{commune.telephone2}</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="text-senegal-green mt-0.5 flex-shrink-0" />
                <span className="break-all">{commune.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={16} className="text-senegal-green mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  {commune.horaires.map((h, i) => (
                    <p key={i} className={h.heure.startsWith("Fermé") ? "text-neutral-500 italic" : ""}>
                      <span className="text-neutral-300 font-medium">{h.jour} :</span>{" "}{h.heure}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-700">
        <div className="container-mairie py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} {commune.nomComplet}. Tous droits réservés.</p>
          <p>République du Sénégal — Ministère de la Gouvernance Territoriale</p>
        </div>
      </div>
    </footer>
  );
}
