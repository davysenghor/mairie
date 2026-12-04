const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { body, validationResult } = require('express-validator');
const demandesController = require('../controllers/demandesController');
const { authenticateToken } = require('../middleware/auth');
const { requirePermission } = require('../middleware/permissions');

// Configuration de Multer pour l'upload de fichiers
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads/demandes');
    
    // Créer le dossier s'il n'existe pas
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, 'doc-' + uniqueSuffix + ext);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Type de fichier non autorisé. Formats acceptés: JPG, PNG, PDF, DOC, DOCX'), false);
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB max par fichier
  },
  fileFilter: fileFilter
});

// Validation rules
const validateDemande = [
  body('type_document').notEmpty().withMessage('Le type de document est requis'),
  body('nom_complet').trim().notEmpty().withMessage('Le nom complet est requis'),
  body('telephone').matches(/^(77|78|76|70|75)\d{7}$/).withMessage('Numéro de téléphone invalide'),
  body('email').isEmail().withMessage('Email invalide'),
  body('quartier').notEmpty().withMessage('Le quartier est requis'),
];

// Routes

/**
 * POST /api/demandes
 * Créer une nouvelle demande de document
 */
router.post('/', upload.array('fichiers', 5), validateDemande, demandesController.creerDemande);

/**
 * GET /api/demandes/admin/all
 * Récupérer toutes les demandes (pour l'interface agent)
 * Query params: statut, date_debut, date_fin, limit, offset
 * IMPORTANT: Cette route doit être AVANT /:numero_suivi
 * Requiert: permission canViewAll
 */
router.get('/admin/all', authenticateToken, requirePermission('canViewAll'), demandesController.getToutesDemandes);

/**
 * GET /api/demandes/admin/stats
 * Récupérer les statistiques des demandes
 * Requiert: permission canViewStats
 */
router.get('/admin/stats', authenticateToken, requirePermission('canViewStats'), demandesController.getStatistiques);

/**
 * GET /api/demandes/user/:telephone
 * Récupérer toutes les demandes d'un utilisateur par téléphone
 */
router.get('/user/:telephone', demandesController.getDemandesParTelephone);

/**
 * GET /api/demandes/:numero_suivi/verify
 * Vérifier l'authenticité d'un document via QR code
 */
router.get('/:numero_suivi/verify', demandesController.verifierDocument);

/**
 * GET /api/demandes/:numero_suivi
 * Récupérer une demande par son numéro de suivi
 * IMPORTANT: Cette route doit être APRÈS les routes spécifiques
 */
router.get('/:numero_suivi', demandesController.getDemandeParNumero);

/**
 * PUT /api/demandes/:id/statut
 * Mettre à jour le statut d'une demande (pour agents)
 * Requiert: permission canChangeStatus
 */
router.put('/:id/statut', authenticateToken, requirePermission('canChangeStatus'), demandesController.updateStatut);

module.exports = router;
