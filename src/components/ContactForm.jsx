import { useState } from "react";
import { Send, CheckCircle2, User, Mail, Phone, MessageSquare } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    sujet: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ nom: "", email: "", telephone: "", sujet: "", message: "" });
    }, 4000);
  };

  if (submitted) {
    return (
      <div className="card p-8 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-senegal-green/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={32} className="text-senegal-green" />
        </div>
        <h3 className="text-xl font-serif font-bold text-neutral-800 mb-2">Message envoyé !</h3>
        <p className="text-neutral-500 text-sm">
          Votre message a bien été reçu. Les services de la mairie vous répondront dans les meilleurs délais.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 md:p-8 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1.5">
            Nom complet *
          </label>
          <div className="relative">
            <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              name="nom"
              required
              value={formData.nom}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-300 focus:border-senegal-green focus:ring-2 focus:ring-senegal-green/20 outline-none transition-all text-sm"
              placeholder="Votre nom et prénom"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1.5">
            Téléphone
          </label>
          <div className="relative">
            <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="tel"
              name="telephone"
              value={formData.telephone}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-300 focus:border-senegal-green focus:ring-2 focus:ring-senegal-green/20 outline-none transition-all text-sm"
              placeholder="+221 ..."
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1.5">
            Email *
          </label>
          <div className="relative">
            <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-300 focus:border-senegal-green focus:ring-2 focus:ring-senegal-green/20 outline-none transition-all text-sm"
              placeholder="votre.email@exemple.sn"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1.5">
            Sujet *
          </label>
          <input
            type="text"
            name="sujet"
            required
            value={formData.sujet}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 focus:border-senegal-green focus:ring-2 focus:ring-senegal-green/20 outline-none transition-all text-sm"
            placeholder="Objet de votre demande"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 mb-1.5">
          Message *
        </label>
        <div className="relative">
          <MessageSquare size={18} className="absolute left-3 top-3.5 text-neutral-400" />
          <textarea
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={handleChange}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-300 focus:border-senegal-green focus:ring-2 focus:ring-senegal-green/20 outline-none transition-all text-sm resize-none"
            placeholder="Décrivez votre demande..."
          />
        </div>
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        <Send size={18} />
        Envoyer le message
      </button>
    </form>
  );
}
