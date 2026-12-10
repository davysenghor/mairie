import { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LazyImage from '../components/LazyImage';
import { fetchPublicRealisations } from '../services/supabaseContent';

export default function Realisations() {
  const [realisations, setRealisations] = useState([]);
  const [categorieActive, setCategorieActive] = useState('toutes');

  const categories = [
    { id: 'toutes', label: 'Toutes' },
    { id: 'infrastructure', label: 'Infrastructure' },
    { id: 'education', label: 'Éducation' },
    { id: 'sante', label: 'Santé' },
    { id: 'eau', label: 'Eau & Assainissement' },
    { id: 'economie', label: 'Développement Économique' },
    { id: 'culture', label: 'Culture & Sport' },
  ];

  useEffect(() => {
    chargerRealisations();
  }, []);

  const chargerRealisations = async () => {
    try {
      const data = await fetchPublicRealisations();
      setRealisations(data);
    } catch (err) {
      console.error('Erreur chargement réalisations:', err);
    }
  };

  const realisationsFiltrees = categorieActive === 'toutes'
    ? realisations
    : realisations.filter(r => r.categorie === categorieActive);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-senegal-green to-green-700 text-white py-16 md:py-24">
        <div className="container-mairie">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Nos Réalisations
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Découvrez les projets et infrastructures réalisés par la Commune de Tanaff 
              pour améliorer le cadre de vie des citoyens et favoriser le développement local.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <div className="tricolor-bar">
            <div className="w-1/3 bg-senegal-green" />
            <div className="w-1/3 bg-senegal-yellow" />
            <div className="w-1/3 bg-senegal-red" />
          </div>
        </div>
      </section>

      {/* Filtres par catégorie */}
      <section className="bg-gray-50 border-b border-gray-200 sticky top-16 z-40">
        <div className="container-mairie py-4">
          <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategorieActive(cat.id)}
                className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                  categorieActive === cat.id
                    ? 'bg-senegal-green text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {cat.label}
                <span className="ml-2 text-xs opacity-75">
                  ({cat.id === 'toutes' ? realisations.length : realisations.filter(r => r.categorie === cat.id).length})
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Liste des réalisations */}
      <section className="section-padding flex-1">
        <div className="container-mairie">
          {realisationsFiltrees.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-gray-500">Aucune réalisation dans cette catégorie</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {realisationsFiltrees.map((realisation) => (
                <RealisationCard key={realisation.id} realisation={realisation} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

function RealisationCard({ realisation }) {
  const categorieColors = {
    infrastructure: 'bg-blue-100 text-blue-800',
    education: 'bg-purple-100 text-purple-800',
    sante: 'bg-red-100 text-red-800',
    eau: 'bg-cyan-100 text-cyan-800',
    economie: 'bg-yellow-100 text-yellow-800',
    culture: 'bg-pink-100 text-pink-800',
  };

  const categorieLabels = {
    infrastructure: 'Infrastructure',
    education: 'Éducation',
    sante: 'Santé',
    eau: 'Eau & Assainissement',
    economie: 'Développement Économique',
    culture: 'Culture & Sport',
  };

  return (
    <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
      {/* Image */}
      {realisation.image && (
        <div className="relative h-56 overflow-hidden">
          <LazyImage
            src={realisation.image}
            alt={realisation.titre}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 right-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categorieColors[realisation.categorie] || 'bg-gray-100 text-gray-800'}`}>
              {categorieLabels[realisation.categorie] || realisation.categorie}
            </span>
          </div>
        </div>
      )}

      {/* Contenu */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-senegal-green transition-colors">
          {realisation.titre}
        </h3>

        <p className="text-gray-600 mb-4 line-clamp-3">
          {realisation.description}
        </p>

        {/* Métadonnées */}
        <div className="space-y-2 text-sm text-gray-500 mb-4">
          {realisation.date && (
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-senegal-green" />
              <span>{realisation.date}</span>
            </div>
          )}
          {realisation.lieu && (
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-senegal-green" />
              <span>{realisation.lieu}</span>
            </div>
          )}
          {realisation.beneficiaires && (
            <div className="flex items-center gap-2">
              <Users size={16} className="text-senegal-green" />
              <span>{realisation.beneficiaires}</span>
            </div>
          )}
        </div>

        {/* Statut */}
        {realisation.statut && (
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              realisation.statut === 'termine' ? 'bg-green-100 text-green-800' :
              realisation.statut === 'en_cours' ? 'bg-orange-100 text-orange-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {realisation.statut === 'termine' ? '✓ Terminé' :
               realisation.statut === 'en_cours' ? '⏳ En cours' :
               '📋 Planifié'}
            </span>

            {realisation.budget && (
              <span className="text-sm font-semibold text-senegal-green">
                {realisation.budget.toLocaleString('fr-FR')} FCFA
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
