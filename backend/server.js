require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const path = require('path');

// Import des routes
const demandesRoutes = require('./routes/demandes');
const authRoutes = require('./routes/auth');
const paiementsRoutes = require('./routes/paiements');

const app = express();
const PORT = process.env.PORT || 5000;

// Sécurité
app.use(helmet());
app.use(compression());

// Rate limiting (limiter les requêtes pour éviter les abus)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // limite de 1000 requêtes par IP (dev mode)
  message: 'Trop de requêtes depuis cette adresse IP, veuillez réessayer plus tard.',
  skip: (req) => {
    // Ne pas appliquer le rate limit en développement local
    return process.env.NODE_ENV === 'development';
  }
});
app.use('/api/', limiter);

// CORS - Autoriser les requêtes depuis le frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Middleware pour parser le JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir les fichiers uploadés (images, PDFs, etc.)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/demandes', demandesRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/paiements', paiementsRoutes);

// Route de test
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'API Mairie de Tanaff est opérationnelle',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV
  });
});

// Route 404
app.use((req, res) => {
  res.status(404).json({
    error: 'Route non trouvée',
    path: req.path
  });
});

// Gestionnaire d'erreurs global
app.use((err, req, res, next) => {
  console.error('Erreur:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Erreur interne du serveur',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur API démarré sur le port ${PORT}`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`🌍 Environnement: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;
