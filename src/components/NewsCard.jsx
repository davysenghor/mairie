import { Link } from "react-router-dom";
import { Calendar, ArrowRight, Tag } from "lucide-react";
import LazyImage from "./LazyImage";

export default function NewsCard({ article, variant = "default" }) {
  if (variant === "featured") {
    return (
      <Link to={`/actualites/${article.id}`} className="group block card overflow-hidden lg:flex hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
        <div className="lg:w-1/2 h-64 lg:h-auto overflow-hidden">
          <LazyImage
            src={article.image}
            alt={article.titre}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            containerClassName="h-full"
          />
        </div>
        <div className="lg:w-1/2 p-8 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-senegal-green/10 text-senegal-green text-xs font-medium">
              <Tag size={10} />
              {article.categorie}
            </span>
            <span className="text-xs text-neutral-400 flex items-center gap-1">
              <Calendar size={10} />
              {article.date}
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-serif font-bold text-neutral-800 mb-3 group-hover:text-senegal-green transition-colors">
            {article.titre}
          </h3>
          <p className="text-sm text-neutral-600 leading-relaxed mb-4 line-clamp-3">{article.extrait}</p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-senegal-green group-hover:gap-2 transition-all">
            Lire la suite <ArrowRight size={14} />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/actualites/${article.id}`} className="group card overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="h-48 overflow-hidden">
        <LazyImage
          src={article.image}
          alt={article.titre}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          containerClassName="h-full"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-senegal-green/10 text-senegal-green text-xs font-medium">
            <Tag size={10} />
            {article.categorie}
          </span>
        </div>
        <p className="text-xs text-neutral-400 mb-2 flex items-center gap-1">
          <Calendar size={10} />
          {article.date}
        </p>
        <h3 className="text-lg font-serif font-bold text-neutral-800 mb-2 group-hover:text-senegal-green transition-colors line-clamp-2">
          {article.titre}
        </h3>
        <p className="text-sm text-neutral-500 leading-relaxed flex-grow line-clamp-3">{article.extrait}</p>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-senegal-green mt-4 group-hover:gap-2 transition-all">
          Lire la suite <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}
