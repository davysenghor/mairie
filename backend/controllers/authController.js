const { query } = require('../config/database');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { validationResult } = require('express-validator');

/**
 * POST /api/auth/login
 * Connexion agent
 */
exports.login = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // Récupérer l'agent par email
    const sql = `
      SELECT id, nom_complet, email, telephone, role, password_hash, actif
      FROM agents
      WHERE email = ? AND actif = TRUE
    `;

    const results = await query(sql, [email]);

    if (results.length === 0) {
      console.log(`❌ Tentative de connexion - Agent non trouvé: ${email}`);
      return res.status(401).json({
        success: false,
        error: 'Email ou mot de passe incorrect'
      });
    }

    const agent = results[0];

    // Vérifier le mot de passe
    const passwordMatch = await bcrypt.compare(password, agent.password_hash);
    if (!passwordMatch) {
      console.log(`❌ Tentative de connexion - Mauvais mot de passe: ${email}`);
      return res.status(401).json({
        success: false,
        error: 'Email ou mot de passe incorrect'
      });
    }

    // Générer le JWT
    const token = jwt.sign(
      {
        id: agent.id,
        email: agent.email,
        nom_complet: agent.nom_complet,
        role: agent.role
      },
      process.env.JWT_SECRET || 'mairie_tanaff_secret_key_2024_super_secure_random_string',
      { expiresIn: '24h' } // Token valide 24h
    );

    // Mettre à jour dernière connexion
    await query(
      'UPDATE agents SET derniere_connexion = NOW() WHERE id = ?',
      [agent.id]
    );

    console.log(`✅ Connexion réussie: ${agent.nom_complet} (${email})`);

    // Enregistrer un log
    await query(`
      INSERT INTO logs (agent_id, action, details, ip_address)
      VALUES (?, 'connexion_agent', ?, ?)
    `, [
      agent.id,
      JSON.stringify({ email }),
      req.ip
    ]);

    res.json({
      success: true,
      token,
      agent: {
        id: agent.id,
        nom_complet: agent.nom_complet,
        email: agent.email,
        role: agent.role
      }
    });

  } catch (error) {
    console.error('❌ Erreur connexion:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la connexion'
    });
  }
};

/**
 * GET /api/auth/verify
 * Vérifier que le token est valide
 */
exports.verify = async (req, res) => {
  try {
    // Le middleware authenticateToken a déjà vérifié le token
    const agent = req.agent;

    // Récupérer les infos fraîches depuis la BD
    const sql = `
      SELECT id, nom_complet, email, telephone, role, actif
      FROM agents
      WHERE id = ?
    `;

    const results = await query(sql, [agent.id]);

    if (results.length === 0 || !results[0].actif) {
      return res.status(401).json({
        success: false,
        error: 'Agent non trouvé ou désactivé'
      });
    }

    res.json({
      success: true,
      agent: results[0]
    });

  } catch (error) {
    console.error('❌ Erreur vérification:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la vérification'
    });
  }
};

/**
 * POST /api/auth/logout
 * Déconnexion (surtout pour les logs)
 */
exports.logout = async (req, res) => {
  try {
    const agent = req.agent;

    // Enregistrer un log
    await query(`
      INSERT INTO logs (agent_id, action, details, ip_address)
      VALUES (?, 'deconnexion_agent', ?, ?)
    `, [
      agent.id,
      JSON.stringify({ email: agent.email }),
      req.ip
    ]);

    console.log(`👋 Déconnexion: ${agent.nom_complet}`);

    res.json({
      success: true,
      message: 'Déconnexion réussie'
    });

  } catch (error) {
    console.error('❌ Erreur déconnexion:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la déconnexion'
    });
  }
};
