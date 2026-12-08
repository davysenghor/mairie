import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Calendar, ArrowLeft, ArrowRight, Tag, Share2, Filter } from "lucide-react";
import LazyImage from "../components/LazyImage";
import { asset } from "../utils/asset";
import { getPublicNews } from "../utils/publicContent";
import { fetchPublicNews } from "../services/supabaseContent";

function NewsList() {
  const [filter, setFilter] = useState("Tous");
  const [allNews, setAllNews] = useState(() => getPublicNews());

  useEffect(() => {
    let active = true;
    fetchPublicNews().then((items) => {
      if (active) setAllNews(items);
    });
    return () => {
      active = false;
    };
  }, []);
  
  const categories = ["Tous", ...new Set(allNews.map((n) => n.categorie))];
  const filtered = filter === "Tous" ? allNews : allNews.filter((n) => n.categorie === filter);

  return (
    <div className="bg-neutral-50">
      <section className="relative h-56 md:h-64 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={asset("/images/image actual.jpeg")}
            alt="Actualités de Tanaff"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-900/50" />
        </div>
        <div className="container-mairie relative z-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white">Actualités & Annonces</h1>
          <p className="text-white/80 mt-2 text-lg">Suivez la vie de la commune de Tanaff</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="tricolor-bar">
            <div className="w-1/3 bg-senegal-green" />
            <div className="w-1/3 bg-senegal-yellow" />
            <div className="w-1/3 bg-senegal-red" />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-mairie">
          {filter === "Tous" && allNews.length > 0 && (
            <div className="mb-12">
              <h2 className="text-xl font-serif font-bold text-neutral-800 mb-6">À la une</h2>
              <article className="card overflow-hidden lg:flex hover:shadow-2xl transition-all duration-300 group">
                <div className="lg:w-1/2 h-64 lg:h-auto overflow-hidden">
                  <LazyImage
                    src={allNews[0].image}
                    alt={allNews[0].titre}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    containerClassName="h-full"
                  />
                </div>
                <div className="lg:w-1/2 p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-senegal-green/10 text-senegal-green text-xs font-medium">
                      <Tag size={10} aria-hidden="true" />
                      {allNews[0].categorie}
                    </span>
                    <span className="text-xs text-neutral-400 flex items-center gap-1">
                      <Calendar size={10} aria-hidden="true" />
                      <time dateTime={allNews[0].date}>{allNews[0].date}</time>
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-serif font-bold text-neutral-800 mb-3 group-hover:text-senegal-green transition-colors">
                    {allNews[0].titre}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-4 line-clamp-3">{allNews[0].extrait}</p>
                  <Link
                    to={`/actualites/${allNews[0].id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-senegal-green group-hover:gap-2 transition-all"
                    aria-label={`Lire l'article complet : ${allNews[0].titre}`}
                  >
                    Lire la suite <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>
          )}

          {/* Section des filtres avec accessibilité améliorée */}
          {allNews.length > 0 && (
          <div className="mb-8" role="region" aria-label="Filtres des actualités">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <Filter size={18} className="text-neutral-500" aria-hidden="true" />
                <h2 className="text-lg font-medium text-neutral-700">
                  Filtrer par catégorie
                </h2>
              </div>
              <p className="text-sm text-neutral-500" aria-live="polite" aria-atomic="true">
                {filtered.length} article{filtered.length > 1 ? "s" : ""} affiché{filtered.length > 1 ? "s" : ""}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2" role="group" aria-label="Catégories d'actualités">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2 ${
                    filter === cat
                      ? "bg-senegal-green text-white shadow-md"
                      : "bg-white text-neutral-600 border border-neutral-200 hover:border-senegal-green/40 hover:bg-neutral-50"
                  }`}
                  aria-pressed={filter === cat}
                  aria-label={`Filtrer par ${cat}`}
                >
                  {cat}
                  {filter === cat && (
                    <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs bg-white/20 rounded-full">
                      ✓
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
          )}

          {/* Liste des articles avec accessibilité */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
            {filtered.map((article) => (
              <article 
                key={article.id} 
                role="listitem"
                className="group card overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Link 
                  to={`/actualites/${article.id}`}
                  className="block focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2 rounded-xl"
                  aria-label={`Lire l'article : ${article.titre}`}
                >
                  <div className="h-48 overflow-hidden">
                    <LazyImage
                      src={article.image}
                      alt={`Illustration de l'article : ${article.titre}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      containerClassName="h-full"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-senegal-green/10 text-senegal-green text-xs font-medium">
                        <Tag size={10} aria-hidden="true" />
                        {article.categorie}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400 mb-2 flex items-center gap-1">
                      <Calendar size={10} aria-hidden="true" />
                      <time dateTime={article.date}>{article.date}</time>
                    </p>
                    <h3 className="text-lg font-serif font-bold text-neutral-800 mb-2 group-hover:text-senegal-green transition-colors line-clamp-2">
                      {article.titre}
                    </h3>
                    <p className="text-sm text-neutral-500 leading-relaxed flex-grow line-clamp-3">{article.extrait}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-senegal-green mt-4 group-hover:gap-2 transition-all">
                      Lire la suite <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {/* Message si aucun résultat */}
          {filtered.length === 0 && (
            <div className="text-center py-16" role="status">
              <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-4">
                <Filter size={32} className="text-neutral-400" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-serif font-bold text-neutral-800 mb-2">
                {allNews.length === 0 ? "Aucune actualité publiée" : "Aucune actualité trouvée"}
              </h3>
              <p className="text-neutral-500 mb-6">
                {allNews.length === 0
                  ? "Les actualités ajoutées depuis l'espace administration apparaîtront ici."
                  : "Aucun article ne correspond à cette catégorie."}
              </p>
              {allNews.length > 0 && (
                <button
                  onClick={() => setFilter("Tous")}
                  className="btn-primary"
                  aria-label="Réinitialiser les filtres pour afficher toutes les actualités"
                >
                  Voir toutes les actualités
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function NewsDetail() {
  const { id } = useParams();
  const [allNews, setAllNews] = useState(() => getPublicNews());

  useEffect(() => {
    let active = true;
    fetchPublicNews().then((items) => {
      if (active) setAllNews(items);
    });
    return () => {
      active = false;
    };
  }, []);

  const article = allNews.find((n) => String(n.id) === String(id));

  if (!article) {
    return (
      <div className="section-padding">
        <div className="container-mairie text-center">
          <h2 className="section-title">Article introuvable</h2>
          <p className="text-neutral-500 mb-6">L'article que vous recherchez n'existe pas ou a été déplacé.</p>
          <Link to="/actualites" className="btn-primary">
            <ArrowLeft size={18} aria-hidden="true" />
            Retour aux actualités
          </Link>
        </div>
      </div>
    );
  }

  const autres = allNews.filter((n) => String(n.id) !== String(article.id)).slice(0, 3);

  return (
    <div className="bg-neutral-50">
      <header className="relative h-72 md:h-80 flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <LazyImage
            src={article.image}
            alt={article.titre}
            className="w-full h-full object-cover"
            containerClassName="h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-neutral-900/50 to-transparent" />
        </div>
        <div className="container-mairie relative z-10 pb-8">
          <Link
            to="/actualites"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-neutral-900 rounded"
            aria-label="Retour à la liste des actualités"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Retour aux actualités
          </Link>
          <div className="flex items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-senegal-green text-white text-xs font-medium">
              <Tag size={10} aria-hidden="true" />
              {article.categorie}
            </span>
            <span className="text-xs text-white/70 flex items-center gap-1">
              <Calendar size={10} aria-hidden="true" />
              <time dateTime={article.date}>{article.date}</time>
            </span>
          </div>
          <h1 className="text-2xl md:text-4xl font-serif font-bold text-white max-w-3xl">{article.titre}</h1>
        </div>
      </header>

      <article className="section-padding">
        <div className="container-mairie">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6 md:p-10">
              <p className="text-neutral-600 leading-relaxed text-lg mb-6 font-medium border-l-4 border-senegal-green pl-4">
                {article.extrait}
              </p>
              <div className="prose prose-neutral max-w-none">
                {article.contenu.split("\n\n").map((para, i) => (
                  <p key={i} className="text-neutral-600 leading-relaxed mb-4 whitespace-pre-line">
                    {para}
                  </p>
                ))}
              </div>

              <footer className="mt-8 pt-6 border-t border-neutral-200">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <span className="text-sm text-neutral-400 flex items-center gap-2">
                    <Share2 size={16} aria-hidden="true" />
                    Partager cet article
                  </span>
                  <div className="flex gap-2" role="group" aria-label="Partager sur les réseaux sociaux">
                    <button 
                      className="w-9 h-9 rounded-lg bg-neutral-100 hover:bg-[#1877f2] hover:text-white text-neutral-500 transition-colors flex items-center justify-center text-sm font-bold focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2"
                      aria-label="Partager sur Facebook"
                    >
                      f
                    </button>
                    <button 
                      className="w-9 h-9 rounded-lg bg-neutral-100 hover:bg-[#0077b5] hover:text-white text-neutral-500 transition-colors flex items-center justify-center text-xs font-bold focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2"
                      aria-label="Partager sur LinkedIn"
                    >
                      in
                    </button>
                    <button 
                      className="w-9 h-9 rounded-lg bg-neutral-100 hover:bg-[#1DA1F2] hover:text-white text-neutral-500 transition-colors flex items-center justify-center text-sm font-bold focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2"
                      aria-label="Partager sur Twitter"
                    >
                      @
                    </button>
                  </div>
                </div>
              </footer>
            </div>
          </div>

          {autres.length > 0 && (
            <aside className="max-w-5xl mx-auto mt-16">
              <h2 className="text-xl font-serif font-bold text-neutral-800 mb-6">Autres actualités</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6" role="list">
                {autres.map((a) => (
                  <article 
                    key={a.id}
                    role="listitem"
                    className="group card overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <Link 
                      to={`/actualites/${a.id}`}
                      className="block focus:outline-none focus:ring-2 focus:ring-senegal-green focus:ring-offset-2 rounded-xl"
                      aria-label={`Lire l'article : ${a.titre}`}
                    >
                      <div className="h-40 overflow-hidden">
                        <LazyImage
                          src={a.image}
                          alt={`Illustration de l'article : ${a.titre}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          containerClassName="h-full"
                        />
                      </div>
                      <div className="p-5">
                        <p className="text-xs text-neutral-400 mb-2 flex items-center gap-1">
                          <Calendar size={10} aria-hidden="true" />
                          <time dateTime={a.date}>{a.date}</time>
                        </p>
                        <h3 className="text-base font-serif font-bold text-neutral-800 group-hover:text-senegal-green transition-colors line-clamp-2">
                          {a.titre}
                        </h3>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </aside>
          )}
        </div>
      </article>
    </div>
  );
}

export default function Actualites() {
  const { id } = useParams();
  return id ? <NewsDetail /> : <NewsList />;
}
