import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import ContactForm from "../components/ContactForm";
import { commune } from "../data/commune";
import { asset } from "../utils/asset";

export default function Contact() {
  return (
    <div className="bg-neutral-50">
      <section className="relative h-56 md:h-64 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={asset("/images/tanaff-landscape.jpg")}
            alt="Contact Mairie de Tanaff"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-900/50" />
        </div>
        <div className="container-mairie relative z-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white">Contact & Localisation</h1>
          <p className="text-white/80 mt-2 text-lg">Entrez en relation avec la mairie de Tanaff</p>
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="section-title">Coordonnées de la mairie</h2>
              <p className="section-subtitle">N'hésitez pas à nous contacter pour toute demande</p>

              <div className="space-y-4">
                <div className="card p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-senegal-green/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-senegal-green" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-neutral-800 mb-1">Adresse</h3>
                    <p className="text-sm text-neutral-600">{commune.adresse}</p>
                    <p className="text-sm text-neutral-600">{commune.codePostal}, {commune.region}</p>
                  </div>
                </div>

                <div className="card p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-senegal-green/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-senegal-green" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-neutral-800 mb-1">Téléphone</h3>
                    <p className="text-sm text-neutral-600">{commune.telephone}</p>
                    <p className="text-sm text-neutral-600">{commune.telephone2}</p>
                  </div>
                </div>

                <div className="card p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-senegal-green/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-senegal-green" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-neutral-800 mb-1">Email</h3>
                    <p className="text-sm text-neutral-600 break-all">{commune.email}</p>
                  </div>
                </div>

                <div className="card p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-senegal-green/10 flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-senegal-green" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-serif font-bold text-neutral-800 mb-2">Horaires d'ouverture</h3>
                    <div className="space-y-2">
                      {commune.horaires.map((horaire, i) => (
                        <div key={i} className="flex items-center justify-between text-sm border-b border-neutral-100 pb-2 last:border-0">
                          <span className="text-neutral-600 font-medium">{horaire.jour}</span>
                          <span className={`${
                            horaire.heure.startsWith("Fermé")
                              ? "text-senegal-red font-medium"
                              : "text-neutral-500"
                          }`}>
                            {horaire.heure}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 card overflow-hidden">
                <div className="bg-senegal-green/5 p-8 flex flex-col items-center justify-center text-center min-h-[260px]">
                  <Navigation size={48} className="text-senegal-green/40 mb-3" />
                  <h3 className="font-serif font-bold text-neutral-700 mb-1">Carte de localisation</h3>
                  <p className="text-sm text-neutral-400 max-w-xs">
                    {commune.adresse}<br />
                    {commune.region}, Sénégal
                  </p>
                  <a
                    href="https://www.google.com/maps/search/Tanaff+S%C3%A9n%C3%A9gal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary mt-4 text-sm"
                  >
                    Ouvrir dans Google Maps
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h2 className="section-title">Envoyez-nous un message</h2>
              <p className="section-subtitle">Remplissez le formulaire ci-dessous, nous vous répondrons rapidement</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
