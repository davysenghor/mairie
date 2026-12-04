const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const authController = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');
const { getAgentPermissions } = require('../middleware/permissions');

// Validation rules
const validateLogin = [
  body('email').isEmail().withMessage('Email invalide'),
  body('password').notEmpty().withMessage('Mot de passe requis'),
];

/**
 * POST /api/auth/login
 * Connexion agent
 */
router.post('/login', validateLogin, authController.login);

/**
 * GET /api/auth/verify
 * Vérifier que le token est valide
 */
router.get('/verify', authenticateToken, authController.verify);

/**
 * GET /api/auth/permissions
 * Récupérer les permissions de l'agent connecté
 */
router.get('/permissions', authenticateToken, (req, res) => {
  const permissions = getAgentPermissions(req.agent);
  res.json({
    success: true,
    permissions,
    role: req.agent.role
  });
});

/**
 * POST /api/auth/logout
 * Déconnexion (optionnel - le client gère surtout)
 */
router.post('/logout', authenticateToken, authController.logout);

module.exports = router;
