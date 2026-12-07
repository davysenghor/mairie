import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Users, Map, TreePalm, Home, ArrowRight, Quote, Lightbulb, FileText, CalendarDays, Clock, MapPin } from "lucide-react";
import Hero from "../components/Hero";
import QuickAccess from "../components/QuickAccess";
import NewsCard from "../components/NewsCard";
import LazyImage from "../components/LazyImage";
import { commune } from "../data/commune";
import { getPublicNews, getPublicAgenda } from "../utils/publicContent";
import { fetchPublicNews, fetchPublicAgenda } from "../services/supabaseContent";

const iconMap = { Users, Map, TreePalm, Home };

export default function Accueil() {
  const [recentNews, setRecentNews] = useState(() => getPublicNews().slice(0, 3));
  const [upcomingEvents, setUpcomingEvents] = useState(() => getPublicAgenda().slice(0, 3));

  useEffect(() => {
    let active = true;
    Promise.all([fetchPublicNews(), fetchPublicAgenda()]).then(([newsList, eventsList]) => {
      if (!active) return;
      setRecentNews(newsList.slice(0, 3));
      setUpcomingEvents(eventsList.slice(0, 3));
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <Hero />

      <section className="bg-senegal-green text-white">
        <div className="container-mairie py-12 md:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {commune.chiffres.map((chiffre, i) => {
              const Icon = iconMap[chiffre.icon] || Users;
              return (
                <div key={i} className="text-center group cursor-default">
                  <div className="w-16 h-16 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-3 group-hover:bg-white/20 transition-colors">
                    <Icon size={28} className="text-senegal-yellow" />
                  </div>
                  <p className="text-3xl md:text-4xl font-serif font-bold text-white mb-1">{chiffre.value}</p>
                  <p className="text-sm text-white/70 uppercase tracking-wide">{chiffre.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <QuickAccess />

      <section className="section-padding bg-white">
        <div className="container-mairie">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12 items-center">
            <div className="lg:col-span-2">
              <div className="relative">
                <div className="absolute -top-3 -left-3 w-full h-full rounded-2xl border-2 border-senegal-green/20" aria-hidden="true" />
                <LazyImage
                  src={commune.maire.photo}
                  alt={`Portrait de ${commune.maire.nom}, ${commune.maire.fonction}`}
                  className="relative rounded-2xl shadow-lg w-full object-cover aspect-[4/5]"
                  containerClassName="relative"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-md">
                  <p className="font-serif font-bold text-neutral-800">{commune.maire.nom}</p>
                  <p className="text-sm text-senegal-green font-medium">{commune.maire.fonction}</p>
                  <p className="text-xs text-neutral-400">Mandat {commune.maire.mandat}</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2 mb-4">
                <Quote size={24} className="text-senegal-yellow" aria-hidden="true" />
                <span className="text-sm font-medium text-senegal-green uppercase tracking-wider">Mot du Maire</span>
              </div>
              <h2 className="section-title">Bienvenue sur le site officiel de notre commune</h2>
              <div className="prose prose-neutral max-w-none">
                <p className="text-neutral-600 leading-relaxed mb-4">
                  {commune.maire.message.split("\n\n")[0]}
                </p>
                <p className="text-neutral-600 leading-relaxed mb-4">
                  {commune.maire.message.split("\n\n")[1]}
                </p>
              </div>
              <Link 
                to="/commune" 
                className="btn-secondary mt-4 focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2"
                aria-label="Lire le message complet du maire"
              >
                Lire le message complet
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-neutral-50">
        <div className="container-mairie">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <h2 className="section-title">Actualités récentes</h2>
              <p className="section-subtitle mb-0">Restez informé de la vie de la commune</p>
            </div>
            <Link 
              to="/actualites" 
              className="btn-secondary focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2"
              aria-label="Voir toutes les actualités de la commune"
            >
              Toutes les actualités
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {recentNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
              {recentNews.map((article) => (
                <div key={article.id} role="listitem">
                  <NewsCard article={article} />
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-neutral-200 p-10 text-center text-neutral-500">
              Aucune actualité publiée pour le moment.
            </div>
          )}
        </div>
      </section>

      {/* Agenda des événements */}
      <section className="section-padding bg-white border-t border-neutral-100">
        <div className="container-mairie">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <h2 className="section-title">Agenda des événements</h2>
              <p className="section-subtitle mb-0">Les prochains rendez-vous de la commune de Tanaff</p>
            </div>
            <Link
              to="/agenda"
              className="btn-secondary focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2"
              aria-label="Voir tout l'agenda des événements"
            >
              Tout l'agenda
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((evt) => (
              <Link
                key={evt.id}
                to="/agenda"
                className="card p-6 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-senegal-green text-white flex flex-col items-center justify-center flex-shrink-0">
                      <span className="text-base font-bold leading-none">{evt.jour}</span>
                      <span className="text-[10px] uppercase text-senegal-yellow">{evt.mois}</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-senegal-green/10 text-senegal-green text-xs font-medium">
                      {evt.categorie}
                    </span>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-neutral-800 mb-2 group-hover:text-senegal-green transition-colors">
                    {evt.titre}
                  </h3>
                  <p className="text-sm text-neutral-500 line-clamp-2 mb-4">{evt.description}</p>
                </div>
                <div className="pt-3 border-t border-neutral-100 space-y-1.5 text-xs text-neutral-500">
                  <p className="flex items-center gap-1.5">
                    <CalendarDays size={13} className="text-senegal-green" /> {evt.date}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock size={13} className="text-senegal-green" /> {evt.horaire}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-senegal-green" /> {evt.lieu}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Boîte à idées + Documents CTA */}
      <section className="section-padding bg-neutral-50">
        <div className="container-mairie">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Boite à idées */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-senegal-green via-senegal-green/90 to-emerald-800 p-8 flex flex-col gap-5">
              <div className="absolute top-0 right-0 w-48 h-48 opacity-10" style={{ background: "radial-gradient(circle, #FFD700 0%, transparent 70%)" }} />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-senegal-yellow/20 border border-senegal-yellow/30 flex items-center justify-center mb-4">
                  <Lightbulb size={30} className="text-senegal-yellow" />
                </div>
                <span className="text-senegal-yellow text-xs font-semibold uppercase tracking-wider">Démocratie participative</span>
                <h2 className="text-xl md:text-2xl font-serif font-bold text-white mt-1 mb-2">
                  Votre idée peut changer Tanaff !
                </h2>
                <p className="text-white/70 text-sm mb-5">
                  Proposez vos idées pour améliorer la vie dans votre commune. Chaque suggestion est examinée par le conseil municipal.
                </p>
                <Link
                  to="/boite-a-idees"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-senegal-yellow text-neutral-900 font-bold rounded-xl hover:bg-yellow-400 transition-all duration-200 text-sm"
                >
                  <Lightbulb size={16} />
                  Soumettre une idée
                </Link>
              </div>
            </div>

            {/* Documents */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-800 to-neutral-900 p-8 flex flex-col gap-5">
              <div className="absolute top-0 right-0 w-48 h-48 opacity-5" style={{ background: "radial-gradient(circle, #ffffff 0%, transparent 70%)" }} />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-4">
                  <FileText size={30} className="text-white" />
                </div>
                <span className="text-neutral-400 text-xs font-semibold uppercase tracking-wider">Transparence &amp; Gouvernance</span>
                <h2 className="text-xl md:text-2xl font-serif font-bold text-white mt-1 mb-2">
                  Documents Officiels
                </h2>
                <p className="text-neutral-400 text-sm mb-5">
                  Consultez les comptes-rendus du conseil municipal, les bulletins et le Plan de Développement Communal 2022-2026.
                </p>
                <Link
                  to="/documents"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-neutral-900 font-bold rounded-xl hover:bg-neutral-100 transition-all duration-200 text-sm"
                >
                  <FileText size={16} />
                  Accéder aux documents
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <LazyImage
            src="/images/tanaff-landscape.jpg"
            alt="Village sénégalais de Tanaff - Casamance"
            className="w-full h-full object-cover"
            containerClassName="h-full"
          />
          <div className="absolute inset-0 bg-senegal-green/85" aria-hidden="true" />
        </div>
        <div className="container-mairie relative z-10 py-16 md:py-20 text-center">
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-white mb-4">
            Une question ? Besoin d'un service administratif ?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
          Les services de la mairie de Tanaff sont à votre disposition pour vous accompagner dans vos démarches administratives et commerciales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="btn-primary bg-white text-senegal-green hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-senegal-green"
              aria-label="Contacter la mairie de Tanaff"
            >
              Nous contacter
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link 
              to="/services" 
              className="btn-secondary bg-transparent text-white border-white/40 hover:bg-white hover:text-neutral-800 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-senegal-green"
              aria-label="Consulter les services administratifs disponibles"
            >
              Voir les services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
