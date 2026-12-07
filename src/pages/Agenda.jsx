import { useState, useEffect } from "react";
import { CalendarDays, Clock, MapPin, Filter, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { agendaEvents } from "../data/agenda";
import { asset } from "../utils/asset";

export default function Agenda() {
  const [categorieActive, setCategorieActive] = useState("Tous");
  const [allEvents, setAllEvents] = useState([]);

  useEffect(() => {
    // Charger les événements de l'admin depuis localStorage
    const adminEvents = JSON.parse(localStorage.getItem('agenda_public') || '[]');
    
    // Filtrer seulement les événements visibles
    const visibleAdminEvents = adminEvents.filter(event => event.visible !== false);
    
    // Combiner avec les événements statiques
    const combined = [...visibleAdminEvents, ...agendaEvents];
    setAllEvents(combined);
  }, []);

  const categories = ["Tous", ...new Set(allEvents.map((e) => e.categorie || e.type))];
  const eventsFiltres =
    categorieActive === "Tous"
      ? allEvents
      : allEvents.filter((e) => (e.categorie || e.type) === categorieActive);

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Bannière */}
      <section className="relative h-64 md:h-72 flex items-center overflow-hidden bg-neutral-900">
        <div className="absolute inset-0 z-0">
          <img
            src={asset("/images/tanaff-sat-1.jpg")}
            alt="Vue satellite de Tanaff - Agenda des événements"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/85 to-neutral-900/55" />
        </div>
        <div className="container-mairie relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
              <CalendarDays size={20} className="text-senegal-yellow" />
            </div>
            <span className="text-senegal-yellow text-sm font-medium uppercase tracking-wider">
              Vie communale
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white">
            Agenda des événements
          </h1>
          <p className="text-white/80 mt-2 text-lg">
            Réunions publiques, cérémonies, campagnes citoyennes et rendez-vous à Tanaff
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="tricolor-bar">
            <div className="w-1/3 bg-senegal-green" />
            <div className="w-1/3 bg-senegal-yellow" />
            <div className="w-1/3 bg-senegal-red" />
          </div>
        </div>
      </section>

      {/* Filtres & liste */}
      <section className="section-padding">
        <div className="container-mairie">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-neutral-500" />
              <h2 className="text-lg font-medium text-neutral-700">
                Filtrer par thème
              </h2>
            </div>
            <p className="text-sm text-neutral-500">
              {eventsFiltres.length} événement{eventsFiltres.length > 1 ? "s" : ""} à venir
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategorieActive(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  categorieActive === cat
                    ? "bg-senegal-green text-white shadow-md"
                    : "bg-white text-neutral-600 border border-neutral-200 hover:border-senegal-green/40 hover:bg-neutral-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventsFiltres.map((evt) => (
              <article
                key={evt.id}
                className="card p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-senegal-green text-white flex flex-col items-center justify-center flex-shrink-0 shadow-sm">
                      <span className="text-lg font-bold leading-none">{evt.jour}</span>
                      <span className="text-[11px] uppercase tracking-wider text-senegal-yellow mt-0.5">
                        {evt.mois}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-senegal-green/10 text-senegal-green text-xs font-semibold">
                      {evt.categorie}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-neutral-800 mb-2">
                    {evt.titre}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                    {evt.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 space-y-2 text-xs text-neutral-500">
                  <p className="flex items-center gap-2">
                    <CalendarDays size={14} className="text-senegal-green flex-shrink-0" />
                    <span className="font-medium text-neutral-700">{evt.date}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock size={14} className="text-senegal-green flex-shrink-0" />
                    <span>{evt.horaire}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin size={14} className="text-senegal-green flex-shrink-0" />
                    <span>{evt.lieu}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 card p-6 md:p-8 bg-senegal-green/5 border-senegal-green/20 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-serif font-bold text-neutral-800">
                Vous organisez un événement associatif ou culturel à Tanaff ?
              </h3>
              <p className="text-sm text-neutral-600 mt-1">
                Contactez le secrétariat de la mairie pour demander son inscription à l'agenda communal.
              </p>
            </div>
            <Link to="/contact" className="btn-primary whitespace-nowrap">
              Contacter la mairie
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
