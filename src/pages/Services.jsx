import { useState } from "react";
import { FileText, Building2, Stamp, Info, Car } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";
import { asset } from "../utils/asset";

const iconMap = { FileText, Building2, Stamp, Car };

export default function Services() {
  const [activeCategorie, setActiveCategorie] = useState(0);

  return (
    <div className="bg-neutral-50">
      <section className="relative h-64 md:h-72 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={asset("/images/image principale.jpg")}
            alt="Services administratifs de la mairie de Tanaff"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-900/50" />
        </div>
        <div className="container-mairie relative z-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white">Services Administratifs</h1>
          <p className="text-white/80 mt-2 text-lg">Les services de la Mairie de Tanaff à votre disposition</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="tricolor-bar">
            <div className="w-1/3 bg-senegal-green" />
            <div className="w-1/3 bg-senegal-yellow" />
            <div className="w-1/3 bg-senegal-red" />
          </div>
        </div>
      </section>

      <section className="bg-senegal-green/5 border-b border-senegal-green/10">
        <div className="container-mairie py-4">
          <div className="flex items-start gap-3">
            <Info size={20} className="text-senegal-green flex-shrink-0 mt-0.5" />
            <p className="text-sm text-neutral-600">
              Cliquez sur un service pour afficher les documents requis, le délai de traitement et le coût.
              Les tarifs indiqués sont susceptibles d'être modifiés. Pour toute information complémentaire, veuillez contacter la mairie.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-mairie">
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] || FileText;
              return (
                <button
                  key={i}
                  onClick={() => setActiveCategorie(i)}
                  className={`flex items-center gap-3 px-6 py-4 rounded-xl font-medium text-sm transition-all duration-300 flex-1 ${
                    activeCategorie === i
                      ? "bg-senegal-green text-white shadow-lg"
                      : "bg-white text-neutral-600 border border-neutral-200 hover:border-senegal-green/40"
                  }`}
                >
                  <Icon size={20} />
                  {service.categorie}
                  <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${
                    activeCategorie === i ? "bg-white/20" : "bg-neutral-100"
                  }`}>
                    {service.items.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="animate-fade-in">
            <div className="mb-6">
              <h2 className="text-2xl font-serif font-bold text-neutral-800">
                {services[activeCategorie].categorie}
              </h2>
              <p className="text-neutral-500 text-sm mt-1">
                {services[activeCategorie].items.length} service(s) disponible(s) dans cette catégorie
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {services[activeCategorie].items.map((item, i) => (
                <ServiceCard key={i} service={item} />
              ))}
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-neutral-200">
            <h3 className="text-xl font-serif font-bold text-neutral-800 mb-6 text-center">
              Tous les services en un coup d'œil
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((cat, i) => {
                const Icon = iconMap[cat.icon] || FileText;
                return (
                  <button
                    key={i}
                    onClick={() => {
                      setActiveCategorie(i);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="card p-6 text-left hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-lg bg-senegal-green/10 flex items-center justify-center mb-4">
                      <Icon size={24} className="text-senegal-green" />
                    </div>
                    <h4 className="font-serif font-bold text-neutral-800 mb-2">{cat.categorie}</h4>
                    <ul className="text-sm text-neutral-500 space-y-1">
                      {cat.items.map((item, j) => (
                        <li key={j} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-senegal-green" />
                          {item.nom}
                        </li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
