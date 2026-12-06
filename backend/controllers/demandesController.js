const { query } = require('../config/database');
const { validationResult } = require('express-validator');
const { genererNumeroSuivi, calculerMontant } = require('../utils/helpers');
const { envoyerEmail, envoyerSMS } = require('../utils/notifications');

/**
 * Créer une nouvelle demande de document
 */
exports.creerDemande = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      type_document,
      nom_complet,
      telephone,
      email,
      adresse,
      quartier,
      motif,
      mode_paiement,
      mode_retrait
    } = req.body;

    // Générer un numéro de suivi unique
    const numero_suivi = await genererNumeroSuivi();

    // Calculer le montant selon le type de document
    const { montant, paiement_statut } = calculerMontant(type_document);

    // Traiter les fichiers uploadés
    const pieces_jointes = req.files ? req.files.map(file => ({
      nom: file.originalname,
      chemin: `/uploads/demandes/${file.filename}`, // Chemin relatif pour le téléchargement
      taille: file.size,
      type: file.mimetype
    })) : [];

    // Insérer la demande dans la base de données
    const sql = `
      INSERT INTO demandes (
        numero_suivi, nom_complet, telephone, email, type_document,
        quartier, adresse, motif, montant, paiement_statut,
        mode_paiement, mode_retrait, pieces_jointes, statut
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'en_attente')
    `;

    const result = await query(sql, [
      numero_suivi,
      nom_complet,
      telephone,
      email,
      type_document,
      quartier,
      adresse || null,
      motif || null,
      montant,
      paiement_statut,
      mode_paiement || 'especes',
      mode_retrait || 'mairie',
      JSON.stringify(pieces_jointes)
    ]);

    const demande_id = result.insertId;

    // Enregistrer un log
    await query(`
      INSERT INTO logs (action, entite, entite_id, details, ip_address)
      VALUES (?, ?, ?, ?, ?)
    `, [
      'creation_demande',
      'demandes',
      demande_id,
      JSON.stringify({ type_document, numero_suivi }),
      req.ip
    ]);

    // Réponse succès immédiate sans attendre les notifications externes
    res.status(201).json({
      success: true,
      message: 'Demande créée avec succès',
      data: {
        id: demande_id,
        numero_suivi,
        type_document,
        montant,
        statut: 'en_attente',
        date_demande: new Date()
      }
    });

    // Envoyer les notifications (SMS et Email) en arrière-plan
    Promise.allSettled([
      envoyerEmail({
        to: email,
        subject: `Confirmation de demande - ${numero_suivi}`,
        html: `
          <h2>Bonjour ${nom_complet},</h2>
          <p>Votre demande de <strong>${type_document}</strong> a bien été enregistrée.</p>
          <p><strong>Numéro de suivi :</strong> <span style="font-size: 24px; color: #00853D; font-weight: bold;">${numero_suivi}</span></p>
          <p>Vous recevrez une notification lorsque votre document sera prêt.</p>
          <hr>
          <p><small>Mairie de Tanaff - Région de Sédhiou</small></p>
        `
      }),
      envoyerSMS({
        to: telephone,
        message: `Mairie Tanaff: Votre demande de ${type_document} est enregistrée. Numéro de suivi: ${numero_suivi}. Vous serez notifié quand votre document sera prêt.`
      })
    ]).catch((notifError) => {
      console.error('Erreur notification:', notifError);
    });

  } catch (error) {
    console.error('Erreur création demande:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la création de la demande',
      message: error.message
    });
  }
};

/**
 * Récupérer une demande par son numéro de suivi
 */
exports.getDemandeParNumero = async (req, res) => {
  try {
    const { numero_suivi } = req.params;

    const sql = `
      SELECT 
        id, numero_suivi, nom_complet, telephone, email, type_document,
        statut, date_demande, date_traitement, date_livraison,
        montant, paiement_statut, mode_paiement, mode_retrait,
        notes_agent, document_genere_path
      FROM demandes 
      WHERE numero_suivi = ?
    `;

    const results = await query(sql, [numero_suivi]);

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Demande non trouvée',
        numero_suivi
      });
    }

    res.json({
      success: true,
      data: results[0]
    });

  } catch (error) {
    console.error('Erreur récupération demande:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la récupération de la demande'
    });
  }
};

/**
 * Récupérer toutes les demandes d'un utilisateur
 */
exports.getDemandesParTelephone = async (req, res) => {
  try {
    const { telephone } = req.params;

    const sql = `
      SELECT 
        id, numero_suivi, type_document, statut,
        date_demande, montant, paiement_statut
      FROM demandes 
      WHERE telephone = ?
      ORDER BY date_demande DESC
    `;

    const results = await query(sql, [telephone]);

    res.json({
      success: true,
      count: results.length,
      data: results
    });

  } catch (error) {
    console.error('Erreur récupération demandes:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la récupération des demandes'
    });
  }
};

/**
 * Récupérer toutes les demandes (pour interface agent)
 */
exports.getToutesDemandes = async (req, res) => {
  try {
    const { statut, date_debut, date_fin, limit = 50, offset = 0 } = req.query;

    let sql = `
      SELECT 
        id, numero_suivi, nom_complet, telephone, email, type_document,
        statut, date_demande, montant, paiement_statut, mode_paiement,
        adresse, quartier, motif, pieces_jointes
      FROM demandes 
      WHERE 1=1
    `;
    const params = [];

    if (statut) {
      sql += ' AND statut = ?';
      params.push(statut);
    }

    if (date_debut) {
      sql += ' AND date_demande >= ?';
      params.push(date_debut);
    }

    if (date_fin) {
      sql += ' AND date_demande <= ?';
      params.push(date_fin);
    }

    sql += ' ORDER BY date_demande DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const results = await query(sql, params);

    // Compter le total
    const countSql = `SELECT COUNT(*) as total FROM demandes WHERE 1=1 ${statut ? 'AND statut = ?' : ''}`;
    const countResult = await query(countSql, statut ? [statut] : []);

    res.json({
      success: true,
      count: results.length,
      total: countResult[0].total,
      data: results
    });

  } catch (error) {
    console.error('Erreur récupération demandes:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la récupération des demandes'
    });
  }
};

/**
 * Mettre à jour le statut d'une demande
 */
exports.updateStatut = async (req, res) => {
  try {
    const { id } = req.params;
    const { statut, notes_agent, agent_id } = req.body;

    const statutsValides = ['en_attente', 'en_traitement', 'pret', 'livre', 'annule'];
    if (!statutsValides.includes(statut)) {
      return res.status(400).json({
        success: false,
        error: 'Statut invalide'
      });
    }

    // Récupérer la demande actuelle
    const demandeActuelle = await query('SELECT * FROM demandes WHERE id = ?', [id]);
    if (demandeActuelle.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Demande non trouvée'
      });
    }

    const demande = demandeActuelle[0];

    // Mettre à jour le statut
    const updateSql = `
      UPDATE demandes 
      SET statut = ?, 
          notes_agent = ?,
          agent_id = ?,
          date_traitement = CASE WHEN ? = 'en_traitement' THEN NOW() ELSE date_traitement END,
          date_livraison = CASE WHEN ? = 'livre' THEN NOW() ELSE date_livraison END
      WHERE id = ?
    `;

    await query(updateSql, [
      statut,
      notes_agent || null,
      agent_id || null,
      statut,
      statut,
      id
    ]);

    res.json({
      success: true,
      message: 'Statut mis à jour avec succès',
      data: { id, statut }
    });

    // Envoyer notification si document prêt en arrière-plan
    if (statut === 'pret') {
      Promise.allSettled([
        envoyerSMS({
          to: demande.telephone,
          message: `Mairie Tanaff: Votre ${demande.type_document} (${demande.numero_suivi}) est PRÊT. Venez le retirer à la mairie. Horaires: Lun-Ven 08h00-13h00 / 15h00-17h00, Sam fermé.`
        }),
        envoyerEmail({
          to: demande.email,
          subject: `Document prêt - ${demande.numero_suivi}`,
          html: `
            <h2>Bonjour ${demande.nom_complet},</h2>
            <p>Bonne nouvelle ! Votre <strong>${demande.type_document}</strong> est maintenant prêt.</p>
            <p><strong>Numéro de suivi :</strong> ${demande.numero_suivi}</p>
            <p>Vous pouvez venir le retirer à la mairie aux horaires d'ouverture :</p>
            <ul>
              <li>Lundi - Vendredi : 08h00 - 13h00 / 15h00 - 17h00</li>
              <li>Samedi : Fermé (jour non ouvrable)</li>
            </ul>
            <p>N'oubliez pas votre numéro de suivi et une pièce d'identité.</p>
            <hr>
            <p><small>Mairie de Tanaff - Quartier Mansacounda</small></p>
          `
        })
      ]).catch((notifError) => {
        console.error('Erreur notification:', notifError);
      });
    }

  } catch (error) {
    console.error('Erreur mise à jour statut:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la mise à jour du statut'
    });
  }
};

/**
 * Vérifier l'authenticité d'un document
 */
exports.verifierDocument = async (req, res) => {
  try {
    const { numero_suivi } = req.params;

    const sql = `
      SELECT 
        numero_suivi, type_document, nom_complet, date_demande,
        statut, qr_code
      FROM demandes 
      WHERE numero_suivi = ? AND statut IN ('pret', 'livre')
    `;

    const results = await query(sql, [numero_suivi]);

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        authentique: false,
        message: 'Document non trouvé ou pas encore délivré'
      });
    }

    res.json({
      success: true,
      authentique: true,
      data: {
        numero_suivi: results[0].numero_suivi,
        type_document: results[0].type_document,
        nom_beneficiaire: results[0].nom_complet,
        date_emission: results[0].date_demande,
        statut: results[0].statut
      }
    });

  } catch (error) {
    console.error('Erreur vérification document:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la vérification'
    });
  }
};


/**
 * Récupérer les statistiques des demandes
 */
exports.getStatistiques = async (req, res) => {
  try {
    const [
      statsStatut,
      statsType,
      statsMois,
      statsPaiements,
      delaiMoyen,
      demandesAujourdhui,
      demandesEnRetard
    ] = await Promise.all([
      query(`
        SELECT statut, COUNT(*) as count 
        FROM demandes 
        GROUP BY statut
      `),
      query(`
        SELECT type_document, COUNT(*) as count 
        FROM demandes 
        GROUP BY type_document
        ORDER BY count DESC
      `),
      query(`
        SELECT 
          DATE_FORMAT(date_demande, '%Y-%m') as mois,
          COUNT(*) as count
        FROM demandes
        WHERE date_demande >= DATE_SUB(NOW(), INTERVAL 12 MONTH)
        GROUP BY mois
        ORDER BY mois ASC
      `),
      query(`
        SELECT paiement_statut, COUNT(*) as count, SUM(montant) as total
        FROM demandes
        GROUP BY paiement_statut
      `),
      query(`
        SELECT 
          AVG(DATEDIFF(date_traitement, date_demande)) as delai_moyen_jours
        FROM demandes
        WHERE date_traitement IS NOT NULL
      `),
      query(`
        SELECT COUNT(*) as count
        FROM demandes
        WHERE DATE(date_demande) = CURDATE()
      `),
      query(`
        SELECT COUNT(*) as count
        FROM demandes
        WHERE statut = 'en_attente' 
          AND DATEDIFF(NOW(), date_demande) > 7
      `)
    ]);

    res.json({
      success: true,
      stats: {
        par_statut: statsStatut,
        par_type: statsType,
        par_mois: statsMois,
        paiements: statsPaiements,
        delai_moyen_jours: delaiMoyen[0]?.delai_moyen_jours || 0,
        aujourdhui: demandesAujourdhui[0]?.count || 0,
        en_retard: demandesEnRetard[0]?.count || 0
      }
    });

  } catch (error) {
    console.error('Erreur récupération statistiques:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la récupération des statistiques'
    });
  }
};
