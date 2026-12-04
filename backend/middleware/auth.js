const jwt = require('jsonwebtoken');

/**
 * Middleware pour vérifier le JWT
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer TOKEN"

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Token manquant'
    });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'mairie_tanaff_secret_key_2024_super_secure_random_string', (err, agent) => {
    if (err) {
      console.error('Erreur vérification JWT:', err.message);
      return res.status(403).json({
        success: false,
        error: 'Token invalide ou expiré'
      });
    }

    req.agent = agent;
    next();
  });
}

module.exports = { authenticateToken };
