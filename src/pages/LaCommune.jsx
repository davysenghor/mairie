import { Users, Map, TreePalm, Home, MapPin, Quote, Building, Building2, Heart, ShoppingBag, Landmark, TreePine } from "lucide-react";
import { commune, conseilMunicipal, quartiers } from "../data/commune";
import LazyImage from "../components/LazyImage";

const quartiersIconMap = { Building2, Heart, ShoppingBag, Landmark, TreePine };

const iconMap = { Users, Map, TreePalm, Home };

export default function LaCommune() {
  return (
    <div className="bg-neutral-50">
      <header className="relative h-64 md:h-72 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <LazyImage
            src="/images/tanaff-landscape.jpg"
            alt="Paysage de la Moyenne-Casamance"
            className="w-full h-full object-cover"
            containerClassName="h-full"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-900/50" aria-hidden="true" />
        </div>
        <div className="container-mairie relative z-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white">La Commune</h1>
          <p className="text-white/80 mt-2 text-lg">Découvrez l'histoire, la géographie et la gouvernance de Tanaff</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="tricolor-bar" aria-hidden="true">
            <div className="w-1/3 bg-senegal-green" />
            <div className="w-1/3 bg-senegal-yellow" />
            <div className="w-1/3 bg-senegal-red" />
          </div>
        </div>
      </header>

      <section className="section-padding bg-white">
        <div className="container-mairie">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-medium text-senegal-green uppercase tracking-wider mb-2 block">Présentation</span>
              <h2 className="section-title">Géographie et histoire</h2>
              <div className="space-y-4 text-neutral-600 leading-relaxed">
                <p>
                  La commune de Tanaff est située dans l'arrondissement de Simbandi Brassou, dans le département de Goudomp, région de Sédhiou, au cœur de la Moyenne-Casamance. Elle s'étend sur une superficie de <strong>{commune.superficie}</strong> (625 hectares) et compte <strong>cinq quartiers</strong> : Néma, Moricounda, Escale, Mansacounda et Bading.
                </p>
                <p>
                  Carrefour frontalier stratégique sur la Route Nationale 6 (la « route du Sud »), Tanaff est à <strong>11 km de la frontière</strong> avec la République de Guinée-Bissau (Farim), à 18 km de Sédhiou (capitale régionale), à 65 km de Kolda et à 123 km de Ziguinchor. La commune est traversée au nord par le bolong de Tanaff, affluent du fleuve Casamance.
                </p>
                <p>
                  Fondée vers 1840 par Moussa Doussou Kouyate venu de Sikasso (Mali), Tanaff fut d'abord Chef-lieu de Communauté rurale en 1978, puis érigée en <strong>Commune de plein exercice par le décret 2008-748 du 10 juillet 2008</strong>, à la suite de la création de la région de Sédhiou. Sa population est estimée à 6 683 habitants (RGPHAE 2023), dont 52% d'hommes. <br />Elle est constitée par toutes les ethnies du Sénégal et des pays limitrophes.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
                  <p className="text-xs text-neutral-400 uppercase tracking-wide">Région</p>
                  <p className="text-lg font-serif font-semibold text-neutral-800">{commune.region}</p>
                </div>
                <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
                  <p className="text-xs text-neutral-400 uppercase tracking-wide">Département</p>
                  <p className="text-lg font-serif font-semibold text-neutral-800">{commune.departement}</p>
                </div>
                <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
                  <p className="text-xs text-neutral-400 uppercase tracking-wide">Arrondissement</p>
                  <p className="text-lg font-serif font-semibold text-neutral-800">{commune.arrondissement}</p>
                </div>
                <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
                  <p className="text-xs text-neutral-400 uppercase tracking-wide">Création</p>
                  <p className="text-lg font-serif font-semibold text-neutral-800">{commune.creation}</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <div className="relative">
                  <LazyImage
                    src="/images/senegal-map-tanaff.jpg"
                    alt="Carte du Sénégal avec localisation de Tanaff en Moyenne-Casamance"
                    className="w-full h-full object-cover"
                    containerClassName="min-h-[300px]"
                  />
                </div>
                <div className="bg-white px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-3 h-3 rounded-full bg-senegal-red" aria-hidden="true"></span>
                    <span className="text-sm font-semibold text-neutral-700">Tanaff</span>
                    <span className="text-xs text-neutral-400">— Région de Sédhiou</span>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/Tanaff+Sénégal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-senegal-green hover:underline font-medium focus:outline-none focus:ring-2 focus:ring-senegal-green rounded"
                    aria-label="Voir la localisation de Tanaff sur Google Maps"
                  >
                    Voir sur Google Maps →
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="section-padding bg-neutral-50">
        <div className="container-mairie">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12 items-start">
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
                <Quote size={24} className="text-senegal-yellow" />
                <span className="text-sm font-medium text-senegal-green uppercase tracking-wider">Mot du Maire</span>
              </div>
              <h2 className="section-title">Message du Maire</h2>
              <div className="space-y-4 text-neutral-600 leading-relaxed">
                {commune.maire.message.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-mairie">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-senegal-green uppercase tracking-wider mb-2 block">
              <Building size={18} className="inline mr-1" /> Gouvernance
            </span>
            <h2 className="section-title">Le Conseil Municipal</h2>
            <p className="section-subtitle">Les élus au service de la commune de Tanaff</p>
          </div>

          {/* Photo du Maire en haut */}
          <div className="flex justify-center mb-12">
            <div className="max-w-sm w-full">
              <div className="relative">
                <div className="absolute -top-3 -left-3 w-full h-full rounded-2xl border-2 border-senegal-green/20" aria-hidden="true" />
                <LazyImage
                  src={commune.maire.photo}
                  alt={`Portrait de ${commune.maire.nom}, ${commune.maire.fonction}`}
                  className="relative rounded-2xl shadow-lg w-full object-cover aspect-[3/4]"
                  containerClassName="relative"
                />
              </div>
              <div className="mt-4 text-center bg-senegal-green/5 rounded-lg p-4 border border-senegal-green/20">
                <p className="font-serif font-bold text-neutral-800 text-lg">{commune.maire.nom}</p>
                <p className="text-sm text-senegal-green font-medium mt-1">{commune.maire.fonction}</p>
                <p className="text-xs text-neutral-500 mt-1">Mandat {commune.maire.mandat}</p>
              </div>
            </div>
          </div>

          {/* Liste des membres du conseil municipal */}
          <div className="max-w-4xl mx-auto">
            <h3 className="text-xl font-serif font-bold text-neutral-800 mb-6 text-center">
              Membres du Conseil Municipal
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {conseilMunicipal.map((membre, i) => (
                <div 
                  key={i} 
                  className="flex items-center gap-4 p-4 bg-neutral-50 rounded-lg border border-neutral-200 hover:border-senegal-green/40 hover:bg-white transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-full bg-senegal-green/10 flex items-center justify-center flex-shrink-0">
                    <Users size={20} className="text-senegal-green" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-neutral-800 text-sm">{membre.nom}</h4>
                    <p className="text-xs text-senegal-green font-medium mt-0.5">{membre.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-neutral-50">
        <div className="container-mairie">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-senegal-green uppercase tracking-wider mb-2 block">
              <MapPin size={18} className="inline mr-1" /> Territoire
            </span>
            <h2 className="section-title">Les 5 quartiers de Tanaff</h2>
            <p className="section-subtitle">La commune de Tanaff est composée de cinq quartiers aux identités distinctes</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
            {quartiers.map((q, i) => {
              const Icon = quartiersIconMap[q.icon] || Building2;
              return (
                <article 
                  key={i} 
                  className="card p-6 hover:border-senegal-green/40 hover:-translate-y-1 transition-all duration-300"
                  role="listitem"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-senegal-green/10 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                      <Icon size={24} className="text-senegal-green" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-neutral-800 mb-2">{q.nom}</h3>
                      <p className="text-sm text-neutral-500 leading-relaxed">{q.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
