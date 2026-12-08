import { useState } from "react";
import {
  Lightbulb,
  Send,
  CheckCircle,
  ChevronDown,
  AlertCircle,
  Users,
  TreePalm,
  Wrench,
  BookOpen,
  Leaf,
  Heart,
  Zap,
  MessageSquare,
} from "lucide-react";

const categories = [
  { value: "", label: "-- Choisissez un thème --", icon: null },
  { value: "voirie", label: "Voirie & Infrastructures", icon: Wrench },
  { value: "education", label: "Éducation & Jeunesse", icon: BookOpen },
  { value: "environnement", label: "Environnement & Propreté", icon: Leaf },
  { value: "sante", label: "Santé & Hygiène", icon: Heart },
  { value: "social", label: "Action Sociale", icon: Users },
  { value: "sport", label: "Sports & Loisirs", icon: Zap },
  { value: "agriculture", label: "Agriculture & Économie locale", icon: TreePalm },
  { value: "autre", label: "Autre suggestion", icon: MessageSquare },
];

const ideeExemples = [
  { emoji: "💡", texte: "Installer des lampadaires solaires au quartier Bading" },
  { emoji: "🌳", texte: "Créer un espace vert et de détente au centre-ville" },
  { emoji: "📚", texte: "Organiser des cours du soir pour les adultes" },
  { emoji: "🚿", texte: "Améliorer l'accès à l'eau potable à Moricounda" },
  { emoji: "♻️", texte: "Mettre en place un programme de collecte des déchets" },
  { emoji: "⚽", texte: "Rénover le stade municipal de Néma" },
];

export default function BoiteAIdees() {
  const [form, setForm] = useState({
    prenom: "",
    nom: "",
    email: "",
    telephone: "",
    quartier: "",
    categorie: "",
    titre: "",
    message: "",
    anonyme: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const quartiers = ["Néma", "Moricounda", "Escale", "Mansacounda", "Bading", "Hors commune"];

  const validate = () => {
    const newErrors = {};
    if (!form.anonyme && !form.prenom.trim()) newErrors.prenom = "Le prénom est requis";
    if (!form.anonyme && !form.nom.trim()) newErrors.nom = "Le nom est requis";
    if (!form.anonyme && !form.email.trim()) newErrors.email = "L'email est requis";
    if (!form.anonyme && form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Email invalide";
    if (!form.categorie) newErrors.categorie = "Choisissez un thème";
    if (!form.message.trim()) newErrors.message = "Votre idée est requise";
    if (form.message.trim().length < 20) newErrors.message = "Décrivez votre idée en au moins 20 caractères";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      prenom: "", nom: "", email: "", telephone: "", quartier: "",
      categorie: "", titre: "", message: "", anonyme: false,
    });
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="bg-neutral-50 min-h-screen">
        {/* Hero */}
        <section className="relative h-64 md:h-72 flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-senegal-green to-senegal-green/80" />
          <div className="absolute inset-0 z-0 opacity-10"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
          />
          <div className="container-mairie relative z-10">
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-white">Boîte à Idées</h1>
            <p className="text-white/80 mt-2 text-lg">Votre voix compte pour Tanaff</p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 z-10">
            <div className="tricolor-bar">
              <div className="w-1/3 bg-senegal-green" />
              <div className="w-1/3 bg-senegal-yellow" />
              <div className="w-1/3 bg-senegal-red" />
            </div>
          </div>
        </section>

        <div className="container-mairie py-20 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-senegal-green/10 flex items-center justify-center mb-6 animate-bounce-slow">
            <CheckCircle size={48} className="text-senegal-green" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-neutral-800 mb-4">
            Merci pour votre contribution ! 🎉
          </h2>
          <p className="text-neutral-500 text-lg max-w-xl mb-2">
            Votre idée a bien été transmise à la mairie de Tanaff. Elle sera examinée lors de la prochaine réunion du conseil municipal.
          </p>
          <p className="text-neutral-400 text-sm mb-8">
            Vous recevrez une réponse par email dans un délai de <strong>15 jours ouvrables</strong>.
          </p>
          <div className="bg-senegal-green/5 border border-senegal-green/20 rounded-2xl p-6 max-w-md mb-8">
            <p className="text-sm text-neutral-600 leading-relaxed">
              📋 Votre suggestion sera traitée conformément aux procédures de la commune. 
              Les meilleures idées peuvent être intégrées dans le <strong>Plan de Développement Communal</strong>.
            </p>
          </div>
          <button
            onClick={handleReset}
            className="btn-primary"
          >
            <Lightbulb size={18} />
            Soumettre une autre idée
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-neutral-50">
      {/* Hero */}
      <section className="relative h-80 md:h-96 flex items-center overflow-visible pt-20">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-senegal-green to-senegal-green/80" />
        <div
          className="absolute inset-0 z-0 opacity-10"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
        />
        
        {/* Bonnet de Père Noël animé - VERSION TRÈS VISIBLE */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-30">
          <div className="relative">
            {/* Conteneur du bonnet avec animation bounce */}
            <div className="relative w-32 h-32" style={{ animation: 'bounceSlow 3s ease-in-out infinite' }}>
              
              {/* Triangle rouge du bonnet */}
              <div 
                className="absolute w-28 h-28 bg-gradient-to-br from-red-500 via-red-600 to-red-800 shadow-2xl"
                style={{ 
                  clipPath: 'polygon(50% 0%, 10% 90%, 90% 90%)',
                  transform: 'rotate(-15deg)',
                  transformOrigin: 'center bottom',
                  filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.5))',
                  animation: 'wiggle 2.5s ease-in-out infinite'
                }}
              >
                {/* Reflet sur le bonnet */}
                <div className="absolute top-6 left-6 w-8 h-8 bg-white/30 rounded-full blur-md"></div>
              </div>
              
              {/* Bordure blanche pelucheuse */}
              <div 
                className="absolute bottom-6 left-2 right-2 h-5 bg-white rounded-full shadow-xl"
                style={{ 
                  transform: 'rotate(-15deg)',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.3), inset 0 2px 4px rgba(0,0,0,0.1)'
                }}
              ></div>
              
              {/* Pompon blanc au bout */}
              <div 
                className="absolute -top-2 right-4 w-10 h-10 bg-white rounded-full shadow-2xl"
                style={{ 
                  animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.4), 0 0 20px rgba(255,255,255,0.8)'
                }}
              ></div>
              
            </div>
            
            {/* Texte Joyeux Noël optionnel */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
              <span className="text-xs font-bold text-white drop-shadow-lg">🎄 Joyeuses Fêtes 🎄</span>
            </div>
          </div>
        </div>

        <div className="container-mairie relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Lightbulb size={22} className="text-senegal-yellow" />
            </div>
            <span className="text-senegal-yellow text-sm font-medium uppercase tracking-wider">Participation citoyenne</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white">Boîte à Idées</h1>
          <p className="text-white/80 mt-2 text-lg">Proposez vos idées pour améliorer la vie à Tanaff</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="tricolor-bar">
            <div className="w-1/3 bg-senegal-green" />
            <div className="w-1/3 bg-senegal-yellow" />
            <div className="w-1/3 bg-senegal-red" />
          </div>
        </div>
      </section>

      {/* Bandeau info */}
      <div className="bg-senegal-yellow/10 border-b border-senegal-yellow/30">
        <div className="container-mairie py-3 flex items-center gap-3">
          <AlertCircle size={18} className="text-senegal-yellow flex-shrink-0" />
          <p className="text-sm text-neutral-700">
            Chaque idée soumise est lue et étudiée par le conseil municipal. Les meilleures suggestions sont intégrées dans le Plan de Développement Communal.
          </p>
        </div>
      </div>

      <div className="container-mairie py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Colonne gauche — Exemples d'idées */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <span className="text-sm font-medium text-senegal-green uppercase tracking-wider mb-2 block">Inspirations</span>
              <h2 className="text-2xl font-serif font-bold text-neutral-800 mb-1">Exemples d'idées</h2>
              <p className="text-neutral-500 text-sm">Voici des exemples de suggestions qui ont été soumises par des habitants :</p>
            </div>

            <div className="space-y-3">
              {ideeExemples.map((idee, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, message: idee.texte }))}
                  className="w-full text-left p-4 rounded-xl bg-white border border-neutral-200 hover:border-senegal-green/40 hover:bg-senegal-green/5 transition-all duration-200 group"
                >
                  <span className="text-lg mr-2">{idee.emoji}</span>
                  <span className="text-sm text-neutral-600 group-hover:text-senegal-green transition-colors">{idee.texte}</span>
                </button>
              ))}
            </div>

            {/* Comment ça marche */}
            <div className="bg-white rounded-2xl border border-neutral-200 p-6">
              <h3 className="font-serif font-bold text-neutral-800 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-senegal-green text-white text-xs flex items-center justify-center font-bold">?</span>
                Comment ça marche ?
              </h3>
              <ol className="space-y-3 text-sm text-neutral-600">
                {[
                  "Remplissez le formulaire avec votre idée",
                  "Votre suggestion est transmise à la mairie",
                  "Le conseil municipal l'examine lors de sa séance",
                  "Vous recevez une réponse dans 15 jours ouvrables",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-senegal-green/10 text-senegal-green text-xs flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Colonne droite — Formulaire */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-8">
              <h2 className="text-2xl font-serif font-bold text-neutral-800 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-senegal-green/10 flex items-center justify-center">
                  <Send size={20} className="text-senegal-green" />
                </div>
                Soumettez votre idée
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>

                {/* Soumission anonyme */}
                <div className="flex items-center gap-3 p-4 rounded-xl bg-neutral-50 border border-neutral-200">
                  <input
                    type="checkbox"
                    id="anonyme"
                    name="anonyme"
                    checked={form.anonyme}
                    onChange={handleChange}
                    className="w-4 h-4 accent-senegal-green cursor-pointer"
                  />
                  <label htmlFor="anonyme" className="text-sm text-neutral-600 cursor-pointer">
                    <strong className="text-neutral-800">Soumettre anonymement</strong> — Vos coordonnées ne seront pas collectées
                  </label>
                </div>

                {/* Informations personnelles */}
                {!form.anonyme && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-neutral-700 uppercase tracking-wide">Vos coordonnées</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="prenom">
                          Prénom <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="prenom"
                          name="prenom"
                          type="text"
                          value={form.prenom}
                          onChange={handleChange}
                          placeholder="Votre prénom"
                          className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-senegal-green/30 ${
                            errors.prenom ? "border-red-400 bg-red-50" : "border-neutral-200 focus:border-senegal-green"
                          }`}
                        />
                        {errors.prenom && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.prenom}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="nom">
                          Nom <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="nom"
                          name="nom"
                          type="text"
                          value={form.nom}
                          onChange={handleChange}
                          placeholder="Votre nom de famille"
                          className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-senegal-green/30 ${
                            errors.nom ? "border-red-400 bg-red-50" : "border-neutral-200 focus:border-senegal-green"
                          }`}
                        />
                        {errors.nom && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.nom}</p>}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="email">
                          Email <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="votre@email.com"
                          className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-senegal-green/30 ${
                            errors.email ? "border-red-400 bg-red-50" : "border-neutral-200 focus:border-senegal-green"
                          }`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.email}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="telephone">
                          Téléphone <span className="text-neutral-400 font-normal">(optionnel)</span>
                        </label>
                        <input
                          id="telephone"
                          name="telephone"
                          type="tel"
                          value={form.telephone}
                          onChange={handleChange}
                          placeholder="+221 77 000 00 00"
                          className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-senegal-green/30 focus:border-senegal-green transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="quartier">
                        Votre quartier <span className="text-neutral-400 font-normal">(optionnel)</span>
                      </label>
                      <div className="relative">
                        <select
                          id="quartier"
                          name="quartier"
                          value={form.quartier}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-senegal-green/30 focus:border-senegal-green transition-colors appearance-none bg-white"
                        >
                          <option value="">-- Sélectionnez votre quartier --</option>
                          {quartiers.map((q) => (
                            <option key={q} value={q}>{q}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Votre idée */}
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-neutral-700 uppercase tracking-wide">Votre idée</h3>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="categorie">
                      Thème concerné <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="categorie"
                        name="categorie"
                        value={form.categorie}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-senegal-green/30 transition-colors appearance-none bg-white ${
                          errors.categorie ? "border-red-400 bg-red-50" : "border-neutral-200 focus:border-senegal-green"
                        }`}
                      >
                        {categories.map((c) => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                    </div>
                    {errors.categorie && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.categorie}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="titre">
                      Titre de l'idée <span className="text-neutral-400 font-normal">(optionnel)</span>
                    </label>
                    <input
                      id="titre"
                      name="titre"
                      type="text"
                      value={form.titre}
                      onChange={handleChange}
                      placeholder="Résumez votre idée en quelques mots..."
                      maxLength={80}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-senegal-green/30 focus:border-senegal-green transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="message">
                      Décrivez votre idée <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder="Décrivez votre idée en détail. Plus vous êtes précis, plus il sera facile de l'évaluer et de la mettre en œuvre..."
                      className={`w-full px-4 py-3 rounded-xl border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-senegal-green/30 transition-colors ${
                        errors.message ? "border-red-400 bg-red-50" : "border-neutral-200 focus:border-senegal-green"
                      }`}
                    />
                    <div className="flex items-center justify-between mt-1">
                      {errors.message
                        ? <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={12} />{errors.message}</p>
                        : <span />
                      }
                      <span className={`text-xs ml-auto ${form.message.length < 20 ? "text-neutral-400" : "text-senegal-green"}`}>
                        {form.message.length} caractères
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bouton soumettre */}
                <button
                  type="submit"
                  disabled={loading}
                  id="submit-boite-idees"
                  className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Soumettre mon idée
                    </>
                  )}
                </button>

                <p className="text-xs text-neutral-400 text-center">
                  Vos données personnelles sont traitées conformément à la loi sénégalaise n°2008-12 sur la protection des données personnelles.
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
