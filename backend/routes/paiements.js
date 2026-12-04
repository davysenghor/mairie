const express = require('express');
const router = express.Router();
const { query } = require('../config/database');

/**
 * POST /api/paiements/initier
 * Initier un paiement mobile
 */
router.post('/initier', async (req, res) => {
  try {
    const { demande_id, montant, mode_paiement, telephone } = req.body;

    // Validation
    if (!demande_id || !montant || !mode_paiement) {
      return res.status(400).json({
        success: false,
        error: 'Paramètres manquants'
      });
    }

    // Vérifier que la demande existe
    const demandes = await query('SELECT * FROM demandes WHERE id = ?', [demande_id]);
    if (demandes.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Demande non trouvée'
      });
    }

    // Générer un ID de transaction
    const transaction_id = `PAY-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // En développement, simuler le paiement
    if (process.env.NODE_ENV === 'development') {
      // Enregistrer le paiement
      await query(`
        INSERT INTO paiements (demande_id, montant, mode_paiement, transaction_id, statut)
        VALUES (?, ?, ?, ?, 'succes')
      `, [demande_id, montant, mode_paiement, transaction_id]);

      // Mettre à jour la demande
      await query(`
        UPDATE demandes 
        SET paiement_statut = 'paye', transaction_id = ?
        WHERE id = ?
      `, [transaction_id, demande_id]);

      return res.json({
        success: true,
        transaction_id,
        statut: 'succes',
        message: 'Paiement simulé avec succès (mode développement)'
      });
    }

    // En production, intégrer avec l'API Orange Money ou Wave
    // TODO: Implémenter l'intégration réelle
    
    res.json({
      success: true,
      transaction_id,
      message: 'Paiement initié'
    });

  } catch (error) {
    console.error('Erreur paiement:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de l\'initiation du paiement'
    });
  }
});

/**
 * POST /api/paiements/webhook
 * Webhook pour recevoir les confirmations de paiement
 */
router.post('/webhook', async (req, res) => {
  try {
    // Traiter la notification de paiement
    const { transaction_id, statut } = req.body;

    console.log('Webhook paiement reçu:', req.body);

    // Mettre à jour le paiement
    await query(`
      UPDATE paiements 
      SET statut = ?, date_confirmation = NOW(), reponse_api = ?
      WHERE transaction_id = ?
    `, [statut, JSON.stringify(req.body), transaction_id]);

    // Si succès, mettre à jour la demande
    if (statut === 'succes') {
      await query(`
        UPDATE demandes 
        SET paiement_statut = 'paye'
        WHERE transaction_id = ?
      `, [transaction_id]);
    }

    res.json({ success: true });

  } catch (error) {
    console.error('Erreur webhook:', error);
    res.status(500).json({ success: false });
  }
});

/**
 * GET /api/paiements/:transaction_id
 * Vérifier le statut d'un paiement
 */
router.get('/:transaction_id', async (req, res) => {
  try {
    const { transaction_id } = req.params;

    const paiements = await query(`
      SELECT p.*, d.numero_suivi, d.type_document
      FROM paiements p
      JOIN demandes d ON p.demande_id = d.id
      WHERE p.transaction_id = ?
    `, [transaction_id]);

    if (paiements.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Paiement non trouvé'
      });
    }

    res.json({
      success: true,
      data: paiements[0]
    });

  } catch (error) {
    console.error('Erreur récupération paiement:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la récupération du paiement'
    });
  }
});

module.exports = router;
