import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, AlertCircle, LogIn, ArrowLeft, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { commune } from '../data/commune';
import { asset } from '../utils/asset';
import { isSupabaseConfigured } from '../lib/supabase';

export default function LoginAgent() {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(email, password);
      if (result.success) {
        navigate('/admin');
      } else {
        setError(result.error || 'Identifiants incorrects');
      }
    } catch (err) {
      setError('Erreur lors de la connexion');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-700 to-green-800 relative overflow-hidden">
      {/* Motif de fond décoratif */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      {/* Contenu */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Bouton retour */}
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-colors font-medium"
          >
            <ArrowLeft size={20} />
            <span>Retour à l'accueil</span>
          </Link>

          {/* Carte de connexion */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* En-tête avec logo */}
            <div className="bg-gradient-to-br from-green-600 to-green-700 px-8 py-10 text-white text-center">
              <div className="inline-flex items-center justify-center mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-white/20 rounded-full blur-xl"></div>
                  <img 
                    src={asset("/images/logo-tanaff.jpg")} 
                    alt="Logo Tanaff" 
                    className="relative w-28 h-28 rounded-full border-4 border-white shadow-xl object-cover"
                  />
                </div>
              </div>
              
              <h1 className="text-2xl font-bold mb-2">
                Espace Administration
              </h1>
              <p className="text-green-50 text-sm font-medium">
                {commune.nomComplet}
              </p>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-green-100 text-xs">
                <Shield size={16} />
                <span>Connexion sécurisée</span>
              </div>
            </div>

            {/* Formulaire */}
            <div className="p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Message d'erreur */}
                {error && (
                  <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start gap-3">
                    <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-red-800 text-sm font-medium">Erreur de connexion</p>
                      <p className="text-red-600 text-xs mt-1">{error}</p>
                    </div>
                  </div>
                )}

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Adresse email
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <Mail size={20} />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="votre.email@tanaff.sn"
                      required
                      disabled={loading}
                      className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all disabled:bg-gray-50 disabled:cursor-not-allowed text-gray-800 placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* Mot de passe */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <Lock size={20} />
                    </div>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••"
                      required
                      disabled={loading}
                      className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all disabled:bg-gray-50 disabled:cursor-not-allowed text-gray-800"
                    />
                  </div>
                </div>

                {/* Bouton de connexion */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-6"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Connexion en cours...</span>
                    </>
                  ) : (
                    <>
                      <LogIn size={20} />
                      <span>Se connecter</span>
                    </>
                  )}
                </button>
              </form>

              {/* Info de test (mode local sans Supabase) */}
              {!isSupabaseConfigured && (
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl">
                <p className="text-xs font-bold text-blue-800 mb-2 flex items-center gap-2">
                  <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
                  Accès de test
                </p>
                <div className="space-y-1">
                  <p className="text-xs text-blue-700">
                    <span className="font-medium">Email:</span>{' '}
                    <code className="bg-white px-2 py-0.5 rounded text-blue-900 font-mono">admin@tanaff.sn</code>
                  </p>
                  <p className="text-xs text-blue-700">
                    <span className="font-medium">Mot de passe:</span>{' '}
                    <code className="bg-white px-2 py-0.5 rounded text-blue-900 font-mono">admin123</code>
                  </p>
                </div>
              </div>
              )}
            </div>

            {/* Pied de page */}
            <div className="bg-gray-50 px-8 py-5 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-600">
                Besoin d'aide ? Contactez le service technique
              </p>
              <p className="text-xs text-gray-500 mt-1">
                📞 +221 33 994 10 15 • 📧 contact@mairie-tanaff.sn
              </p>
            </div>
          </div>

          {/* Sécurité */}
          <div className="mt-6 text-center">
            <p className="text-white/80 text-sm flex items-center justify-center gap-2">
              <Shield size={16} />
              <span>Connexion cryptée SSL/TLS • Vos données sont protégées</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
