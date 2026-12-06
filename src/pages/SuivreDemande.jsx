import { useState } from "react";
import { Search, Package, Clock, CheckCircle, XCircle, Info, Phone, Mail } from "lucide-react";
import { getDemandeParNumero } from "../config/api";

const STATUTS = {
  en_attente: {
    label: "En attente",
    icon: Clock,
    color: "text-yellow-600",
    bg: "bg-yellow-50",
    border: "border-yellow-200"
  },
  en_traitement: {
    label: "En traitement",
    icon: Package,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200"
  },
  pret: {
    label: "Prêt au retrait",
    icon: CheckCircle,
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200"
  },
  livre: {
    label: "Livré",
    icon: CheckCircle,
    color: "text-green-700",
    bg: "bg-green-100",
    border: "border-green-300"
  },
  annule: {
    label: "Annulé",
    icon: XCircle,
    color: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200"
  }
};

export default function SuivreDemande() {
  const [numeroSuivi, setNumeroSuivi] = useState("");
  const [demande, setDemande] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState("");

  const rechercherDemande = async (e) => {
    e.preventDefault();
    
    if (!numeroSuivi.trim()) {
      setErreur("Veuillez entrer un numéro de suivi");
      return;
    }

    setLoading(true);
    setErreur("");
    setDemande(null);

    try {
      const data = await getDemandeParNumero(numeroSuivi.trim());
      
      if (data.success) {
        setDemande(data.data);
      } else {
        setErreur(data.error || "Demande non trouvée");
      }
    } catch (error) {
      console.error("Erreur recherche:", error);
      setErreur("Impossible de trouver cette demande. Vérifiez le numéro de suivi.");
    } finally {
      setLoading(false);
    }
  };

  const statutInfo = demande ? STATUTS[demande.statut] : null;
  const StatutIcon = statutInfo ? statutInfo.icon : Clock;

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Header */}
      <header className="relative h-48 md:h-56 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-senegal-green to-senegal-green/80" />
        <div className="container-mairie relative z-10">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-white">
            Suivre ma demande
          </h1>
          <p className="text-white/90 mt-2 text-lg">
            Entrez votre numéro de suivi pour consulter l'état de votre demande
          </p>
        </div>
      </header>

      <div className="section-padding">
        <div className="container-mairie max-w-3xl">
          {/* Formulaire de recherche */}
          <form onSubmit={rechercherDemande} className="mb-8">
            <div className="bg-white rounded-2xl shadow-lg border border-neutral-200 p-6 md:p-8">
              <label className="block text-sm font-medium text-neutral-700 mb-3">
                Numéro de suivi
              </label>
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    value={numeroSuivi}
                    onChange={(e) => setNumeroSuivi(e.target.value)}
                    placeholder="Ex: TNF-2026-1234"
                    className="w-full pl-12 pr-4 py-4 border-2 border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-senegal-green focus:border-transparent text-lg"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary px-8 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Recherche..." : "Rechercher"}
                </button>
              </div>
              
              {erreur && (
                <p className="text-red-600 text-sm mt-3 flex items-center gap-2">
                  <XCircle size={16} />
                  {erreur}
                </p>
              )}
            </div>
          </form>

          {/* Résultat */}
          {demande && (
            <div className="animate-fade-in space-y-6">
              {/* Statut principal */}
              <div className={`${statutInfo.bg} border-2 ${statutInfo.border} rounded-2xl p-8 text-center`}>
                <div className={`w-20 h-20 rounded-full ${statutInfo.bg} border-2 ${statutInfo.border} flex items-center justify-center mx-auto mb-4`}>
                  <StatutIcon size={40} className={statutInfo.color} />
                </div>
                <h2 className={`text-2xl font-serif font-bold ${statutInfo.color} mb-2`}>
                  {statutInfo.label}
                </h2>
                <p className="text-neutral-600">
                  Demande n° <span className="font-mono font-bold">{demande.numero_suivi}</span>
                </p>
              </div>

              {/* Informations de la demande */}
              <div className="bg-white rounded-2xl shadow-lg border border-neutral-200 p-6 md:p-8">
                <h3 className="text-xl font-serif font-bold text-neutral-800 mb-6">
                  Détails de la demande
                </h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between py-3 border-b border-neutral-100">
                    <span className="text-neutral-600">Document demandé</span>
                    <span className="font-semibold text-neutral-800">{demande.type_document}</span>
                  </div>
                  
                  <div className="flex justify-between py-3 border-b border-neutral-100">
                    <span className="text-neutral-600">Date de demande</span>
                    <span className="font-medium text-neutral-800">
                      {new Date(demande.date_demande).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  
                  <div className="flex justify-between py-3 border-b border-neutral-100">
                    <span className="text-neutral-600">Montant</span>
                    <span className="font-bold text-senegal-green text-lg">
                      {demande.montant === 0 ? 'Gratuit' : `${demande.montant} FCFA`}
                    </span>
                  </div>
                  
                  <div className="flex justify-between py-3">
                    <span className="text-neutral-600">Paiement</span>
                    <span className={`font-medium px-3 py-1 rounded-full text-sm ${
                      demande.paiement_statut === 'paye' 
                        ? 'bg-green-100 text-green-700'
                        : demande.paiement_statut === 'gratuit'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {demande.paiement_statut === 'paye' 
                        ? 'Payé' 
                        : demande.paiement_statut === 'gratuit'
                        ? 'Gratuit'
                        : 'En attente'}
                    </span>
                  </div>
                </div>

                {demande.notes_agent && (
                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-neutral-800 mb-2 flex items-center gap-2">
                      <Info size={16} className="text-blue-600" />
                      Note de la mairie
                    </h4>
                    <p className="text-sm text-neutral-700">{demande.notes_agent}</p>
                  </div>
                )}
              </div>

              {/* Timeline */}
              <div className="bg-white rounded-2xl shadow-lg border border-neutral-200 p-6 md:p-8">
                <h3 className="text-xl font-serif font-bold text-neutral-800 mb-6">
                  Suivi de traitement
                </h3>
                
                <div className="relative space-y-6">
                  {/* Ligne verticale */}
                  <div className="absolute left-4 top-6 bottom-6 w-0.5 bg-neutral-200" />
                  
                  {/* Demande créée */}
                  <div className="relative flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-senegal-green flex items-center justify-center flex-shrink-0 relative z-10">
                      <CheckCircle size={16} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-800">Demande créée</h4>
                      <p className="text-sm text-neutral-500">
                        {new Date(demande.date_demande).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>

                  {/* En traitement */}
                  <div className="relative flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 relative z-10 ${
                      demande.statut === 'en_attente' 
                        ? 'bg-neutral-200' 
                        : 'bg-senegal-green'
                    }`}>
                      {demande.statut === 'en_attente' ? (
                        <Clock size={16} className="text-neutral-400" />
                      ) : (
                        <CheckCircle size={16} className="text-white" />
                      )}
                    </div>
                    <div>
                      <h4 className={`font-semibold ${
                        demande.statut === 'en_attente' ? 'text-neutral-400' : 'text-neutral-800'
                      }`}>
                        En traitement
                      </h4>
                      {demande.date_traitement && (
                        <p className="text-sm text-neutral-500">
                          {new Date(demande.date_traitement).toLocaleDateString('fr-FR')}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Prêt */}
                  <div className="relative flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 relative z-10 ${
                      ['pret', 'livre'].includes(demande.statut)
                        ? 'bg-senegal-green' 
                        : 'bg-neutral-200'
                    }`}>
                      {['pret', 'livre'].includes(demande.statut) ? (
                        <CheckCircle size={16} className="text-white" />
                      ) : (
                        <Clock size={16} className="text-neutral-400" />
                      )}
                    </div>
                    <div>
                      <h4 className={`font-semibold ${
                        ['pret', 'livre'].includes(demande.statut) ? 'text-neutral-800' : 'text-neutral-400'
                      }`}>
                        Prêt au retrait
                      </h4>
                      {demande.statut === 'pret' && (
                        <p className="text-sm text-green-600 font-medium">Vous pouvez venir retirer votre document</p>
                      )}
                    </div>
                  </div>

                  {/* Livré */}
                  <div className="relative flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 relative z-10 ${
                      demande.statut === 'livre' ? 'bg-senegal-green' : 'bg-neutral-200'
                    }`}>
                      {demande.statut === 'livre' ? (
                        <CheckCircle size={16} className="text-white" />
                      ) : (
                        <Clock size={16} className="text-neutral-400" />
                      )}
                    </div>
                    <div>
                      <h4 className={`font-semibold ${
                        demande.statut === 'livre' ? 'text-neutral-800' : 'text-neutral-400'
                      }`}>
                        Document retiré
                      </h4>
                      {demande.date_livraison && (
                        <p className="text-sm text-neutral-500">
                          {new Date(demande.date_livraison).toLocaleDateString('fr-FR')}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action si document prêt */}
              {demande.statut === 'pret' && (
                <div className="bg-gradient-to-r from-senegal-green to-emerald-600 rounded-2xl p-8 text-white text-center">
                  <CheckCircle size={64} className="mx-auto mb-4" />
                  <h3 className="text-2xl font-serif font-bold mb-3">
                    Votre document est prêt !
                  </h3>
                  <p className="text-white/90 mb-6 max-w-lg mx-auto">
                    Vous pouvez venir le retirer à la mairie aux horaires d'ouverture. 
                    N'oubliez pas votre numéro de suivi et une pièce d'identité.
                  </p>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 max-w-md mx-auto">
                    <p className="text-sm mb-2"><strong>Horaires :</strong></p>
                    <p className="text-sm">Lundi - Vendredi : 08h00 - 13h00 / 15h00 - 17h00</p>
                    <p className="text-sm">Samedi : Fermé (jour non ouvrable)</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Aide */}
          <div className="mt-8 p-6 bg-white border border-neutral-200 rounded-xl">
            <h3 className="font-semibold text-neutral-800 mb-3 flex items-center gap-2">
              <Info size={18} className="text-senegal-green" />
              Besoin d'aide ?
            </h3>
            <p className="text-sm text-neutral-600 mb-3">
              Si vous avez des questions sur votre demande, contactez-nous :
            </p>
            <div className="flex flex-col sm:flex-row gap-4 text-sm">
              <a
                href="tel:+221339941015"
                className="flex items-center gap-2 text-senegal-green hover:underline"
              >
                <Phone size={16} />
                +221 33 994 10 15
              </a>
              <a
                href="mailto:contact@mairie-tanaff.sn"
                className="flex items-center gap-2 text-senegal-green hover:underline"
              >
                <Mail size={16} />
                contact@mairie-tanaff.sn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
