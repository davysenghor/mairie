import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Satellite } from "lucide-react";
import SenegalFlag from "./SenegalFlag";
import { asset } from "../utils/asset";

const satelliteSlides = [
  {
    src: "/images/tanaff-sat-1.jpg",
    titre: "Vue satellite — Centre de Tanaff & RN6",
  },
  {
    src: "/images/tanaff-sat-2.jpg",
    titre: "Vue satellite — Ensemble de la commune",
  },
  {
    src: "/images/tanaff-sat-3.jpg",
    titre: "Vue satellite — Pont sur le Bolong de Tanaff",
  },
  {
    src: "/images/tanaff-sat-4.jpg",
    titre: "Vue satellite — Territoire communal et vallée",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % satelliteSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const prevSlide = () => {
    setIsPaused(true);
    setCurrentSlide((prev) => (prev - 1 + satelliteSlides.length) % satelliteSlides.length);
  };

  const nextSlide = () => {
    setIsPaused(true);
    setCurrentSlide((prev) => (prev + 1) % satelliteSlides.length);
  };

  return (
    <section
      className="relative min-h-[560px] lg:min-h-[640px] flex items-center overflow-hidden bg-neutral-900"
      aria-label="Section principale - Bienvenue à Tanaff"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Arrière-plan : carrousel d'images satellites de la ville de Tanaff */}
      <div className="absolute inset-0 z-0">
        {satelliteSlides.map((slide, index) => (
          <img
            key={slide.src}
            src={asset(slide.src)}
            alt={slide.titre}
            loading={index === 0 ? "eager" : "lazy"}
            decoding={index === 0 ? "sync" : "async"}
            fetchPriority={index === 0 ? "high" : undefined}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div
          className="absolute inset-0 bg-gradient-to-r from-neutral-900/85 via-neutral-900/60 to-neutral-900/35"
          aria-hidden="true"
        />
      </div>

      {/* Boutons de défilement gauche / droite */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Image satellite précédente"
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 text-white border border-white/20 items-center justify-center backdrop-blur-sm transition-colors"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Image satellite suivante"
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 text-white border border-white/20 items-center justify-center backdrop-blur-sm transition-colors"
      >
        <ChevronRight size={22} />
      </button>

      <div className="container-mairie relative z-10 py-20 md:py-28 sm:px-14 lg:px-16">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
            <SenegalFlag className="h-3.5 w-6" rounded="rounded-sm" />
            <span className="text-white text-sm font-medium">République du Sénégal</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6 animate-fade-in-up">
            Bienvenue à Tanaff
          </h1>

          <p className="text-white/85 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
            L'administration communale au service du citoyen. Accédez aux services administratifs, consultez les actualités et restez informé de la vie de votre commune.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/services"
              className="btn-primary focus:outline-none focus:ring-2 focus:ring-senegal-yellow focus:ring-offset-2"
              aria-label="Accéder aux services administratifs de la mairie"
            >
              Accéder aux services
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              to="/commune"
              className="btn-secondary bg-white/10 text-white border-white/30 backdrop-blur-sm hover:bg-white hover:text-neutral-800 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
              aria-label="Découvrir l'histoire et les quartiers de la commune"
            >
              Découvrir la commune
            </Link>
          </div>
        </div>
      </div>

      {/* Contrôleur du carrousel satellite (légende + flèches mobiles + indicateurs) */}
      <div className="absolute bottom-5 left-0 right-0 z-20">
        <div className="container-mairie flex items-center justify-between gap-3 flex-wrap">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 text-xs text-white/90">
            <Satellite size={14} className="text-senegal-yellow flex-shrink-0" />
            <span>{satelliteSlides[currentSlide].titre}</span>
          </div>

          <div className="flex items-center gap-2 bg-black/45 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/15">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Vue précédente"
              className="sm:hidden text-white/80 hover:text-white p-0.5"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center gap-1.5">
              {satelliteSlides.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => {
                    setIsPaused(true);
                    setCurrentSlide(index);
                  }}
                  aria-label={`Afficher ${slide.titre}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "w-6 bg-senegal-yellow"
                      : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Vue suivante"
              className="sm:hidden text-white/80 hover:text-white p-0.5"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="tricolor-bar">
          <div className="w-1/3 bg-senegal-green" />
          <div className="w-1/3 bg-senegal-yellow" />
          <div className="w-1/3 bg-senegal-red" />
        </div>
      </div>
    </section>
  );
}
