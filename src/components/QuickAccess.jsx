import { Link } from "react-router-dom";
import { FileText, Building2, CalendarDays, Send, ArrowRight } from "lucide-react";

const quickAccessItems = [
  {
    icon: FileText,
    label: "État Civil",
    description: "Actes de naissance, mariage, décès, certificat de résidence",
    color: "senegal-green",
    to: "/services",
    cta: "Consulter",
  },
  {
    icon: Building2,
    label: "Urbanisme & Permis",
    description: "Permis de construire, lotissement, conformité",
    color: "senegal-red",
    to: "/services",
    cta: "Consulter",
  },
  {
    icon: Send,
    label: "Demande en ligne",
    description: "Légalisation, attestations, recensement, indigence — demandez vos documents administratifs directement en ligne",
    color: "senegal-yellow",
    to: "/demande-document",
    highlight: true,
    cta: "Faire une demande",
  },
  {
    icon: CalendarDays,
    label: "Agenda des événements",
    description: "Conseil municipal, cérémonies, campagnes citoyennes et rendez-vous de la commune",
    color: "neutral-600",
    to: "/agenda",
    cta: "Voir l'agenda",
  },
];

const colorClasses = {
  "senegal-green": "bg-senegal-green/10 text-senegal-green group-hover:bg-senegal-green group-hover:text-white",
  "senegal-red": "bg-senegal-red/10 text-senegal-red group-hover:bg-senegal-red group-hover:text-white",
  "senegal-yellow": "bg-senegal-yellow/10 text-amber-600 group-hover:bg-amber-500 group-hover:text-white",
  "neutral-600": "bg-neutral-600/10 text-neutral-600 group-hover:bg-neutral-600 group-hover:text-white",
};

const borderClasses = {
  "senegal-green": "border-senegal-green/30 hover:border-senegal-green",
  "senegal-red": "border-senegal-red/30 hover:border-senegal-red",
  "senegal-yellow": "border-amber-400/40 hover:border-amber-400",
  "neutral-600": "border-neutral-300 hover:border-neutral-600",
};

export default function QuickAccess() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-mairie">
        <div className="text-center mb-12">
          <h2 className="section-title">Accès rapide aux services</h2>
          <p className="section-subtitle">Retrouvez rapidement le service administratif dont vous avez besoin à la Mairie de Tanaff</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickAccessItems.map((item, index) => {
            const Icon = item.icon;
            const cc = colorClasses[item.color];
            const bc = borderClasses[item.color];
            return (
              <Link
                key={index}
                to={item.to}
                className={`group card p-8 border-2 hover:-translate-y-1 transition-all duration-300 ${bc} ${
                  item.highlight ? "ring-2 ring-amber-400/60" : ""
                }`}
              >
                {item.highlight && (
                  <span className="inline-block px-3 py-1 bg-amber-400 text-neutral-900 text-xs font-bold rounded-full mb-3">
                    NOUVEAU
                  </span>
                )}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 ${cc}`}>
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-serif font-bold text-neutral-800 mb-2">{item.label}</h3>
                <p className="text-neutral-500 text-sm mb-4">{item.description}</p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-senegal-green group-hover:gap-2 transition-all">
                  {item.cta} <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
