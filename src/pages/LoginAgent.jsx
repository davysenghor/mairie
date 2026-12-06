import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, AlertCircle, LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { commune } from '../data/commune';
import { asset } from '../utils/asset';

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
        setError(result.error || 'Erreur de connexion');
      }
    } catch (err) {
      setError('Erreur lors de la connexion');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-senegal-green to-senegal-green/80 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Carte de connexion */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* En-tête */}
          <div className="bg-gradient-to-r from-senegal-green to-senegal-green/90 px-6 py-8 text-white">
            <div className="flex items-center justify-center mb-4">
              <img 
                src={asset("/images/logo-tanaff.jpg")} 
                alt="Logo" 
                className="w-20 h-20 rounded-full border-4 border-white"
              />
            </div>
            <h1 className="text-2xl font-bold text-center">{commune.nomComplet}</h1>
            <p className="text-sm text-white/90 text-center mt-2">Espace agents - Connexion sécurisée</p>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Message d'erreur */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Adresse email
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@mairie-tanaff.sn"
                  required
                  disabled={loading}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-senegal-green focus:ring-2 focus:ring-senegal-green/20 transition-all disabled:bg-gray-50"
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  disabled={loading}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-senegal-green focus:ring-2 focus:ring-senegal-green/20 transition-all disabled:bg-gray-50"
                />
              </div>
            </div>

            {/* Bouton de connexion */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-senegal-green to-senegal-green/90 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <LogIn size={18} />
              {loading ? 'Connexion en cours...' : 'Se connecter'}
            </button>

            {/* Info de test */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-700 font-medium mb-1">Accès de test :</p>
              <p className="text-xs text-blue-600">Email : <code className="bg-white px-1 rounded">admin@mairie-tanaff.sn</code></p>
              <p className="text-xs text-blue-600">Mot de passe : <code className="bg-white px-1 rounded">admin123</code></p>
            </div>
          </form>

          {/* Pied de page */}
          <div className="bg-gray-50 px-8 py-4 border-t border-gray-200">
            <p className="text-center text-sm text-gray-600">
              Vous êtes citoyen ? 
              <Link to="/" className="text-senegal-green font-medium hover:underline ml-1">
                Retour à l'accueil
              </Link>
            </p>
          </div>
        </div>

        {/* Info de sécurité */}
        <div className="mt-6 text-center text-white/80 text-sm">
          <p>🔒 Connexion sécurisée • Vos données sont protégées</p>
        </div>
      </div>
    </div>
  );
}
