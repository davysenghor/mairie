import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { commune } from "../data/commune";
import SenegalFlag from "./SenegalFlag";
import LazyImage from "./LazyImage";

export default function Hero() {
  return (
    <section className="relative min-h-[560px] lg:min-h-[640px] flex items-center overflow-hidden" aria-label="Section principale - Bienvenue à Tanaff">
      <div className="absolute inset-0 z-0">
        <LazyImage
          src="/images/culture.jpg"
          alt="Culture et traditions de Tanaff - Moyenne-Casamance, Sénégal"
          className="w-full h-full object-cover"
          containerClassName="h-full"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/85 via-neutral-900/60 to-neutral-900/30" aria-hidden="true" />
      </div>

      <div className="container-mairie relative z-10 py-20 md:py-28">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
            <SenegalFlag className="h-3.5 w-6" rounded="rounded-sm" />
            <span className="text-white text-sm font-medium">République du Sénégal</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-4 animate-fade-in-up">
            {commune.nomComplet}
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-2">
            Région de {commune.region} — Département de {commune.departement}
          </p>
          <p className="text-base md:text-lg text-senegal-yellow font-medium italic mb-8">
            « {commune.devise} »
          </p>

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
