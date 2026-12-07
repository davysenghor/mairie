import { useState } from "react";
import { Link } from "react-router-dom";
import { FileText, CheckCircle2, Clock, Coins, ChevronDown, ChevronUp, Send } from "lucide-react";

export default function ServiceCard({ service }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="card border-l-4 border-l-senegal-green/60 transition-all duration-300 hover:shadow-lg">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left p-5 flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-senegal-green/10 flex items-center justify-center flex-shrink-0">
            <FileText size={20} className="text-senegal-green" />
          </div>
          <h4 className="text-lg font-serif font-semibold text-neutral-800">{service.nom}</h4>
        </div>
        {isExpanded ? (
          <ChevronUp size={20} className="text-neutral-400 flex-shrink-0" />
        ) : (
          <ChevronDown size={20} className="text-neutral-400 flex-shrink-0" />
        )}
      </button>

      {isExpanded && (
        <div className="px-5 pb-5 animate-fade-in">
          <div className="border-t border-neutral-200 pt-4 space-y-4">
            <div>
              <p className="text-sm text-neutral-600 leading-relaxed">{service.description}</p>
            </div>

            <div>
              <h5 className="text-sm font-semibold text-neutral-700 mb-2 flex items-center gap-2">
                <CheckCircle2 size={16} className="text-senegal-green" />
                Documents requis
              </h5>
              <ul className="space-y-1.5 ml-6">
                {service.documents.map((doc, i) => (
                  <li key={i} className="text-sm text-neutral-600 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-senegal-green mt-1.5 flex-shrink-0" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="bg-neutral-50 rounded-lg p-3 flex items-center gap-3">
                <Clock size={18} className="text-senegal-green flex-shrink-0" />
                <div>
                  <p className="text-xs text-neutral-400 uppercase tracking-wide">Délai</p>
                  <p className="text-sm font-medium text-neutral-700">{service.delai}</p>
                </div>
              </div>
              <div className="bg-neutral-50 rounded-lg p-3 flex items-center gap-3">
                <Coins size={18} className="text-senegal-green flex-shrink-0" />
                <div>
                  <p className="text-xs text-neutral-400 uppercase tracking-wide">Coût</p>
                  <p className="text-sm font-medium text-neutral-700">{service.cout}</p>
                </div>
              </div>
            </div>

            {service.enLigne !== false && (
              <div className="pt-4 mt-4 border-t border-neutral-200">
                <Link
                  to={`/demande-document?service=${encodeURIComponent(service.nom)}`}
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-senegal-green text-white font-semibold rounded-xl hover:bg-senegal-green/90 transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
                >
                  <Send size={18} />
                  Faire une demande en ligne
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
