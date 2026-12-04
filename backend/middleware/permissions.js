/**
 * Middleware de gestion des permissions par rôle
 */

const PERMISSIONS = {
  ADMIN: {
    canViewAll: true,
    canEditAll: true,
    canDelete: true,
    canManageAgents: true,
    canManageDocuments: true,
    canViewStats: true,
    canChangeStatus: true,
    canConfirmPayment: true
  },
  
  PRD: {
    canViewAll: true,
    canEditAll: false,
    canDelete: false,
    canManageAgents: false,
    canManageDocuments: false,
    canViewStats: true,
    canChangeStatus: false,
    canConfirmPayment: false
  },
  
  APP_FLOW: {
    canViewAll: true,
    canEditAll: false,
    canDelete: false,
    canManageAgents: false,
    canManageDocuments: false,
    canViewStats: true,
    canChangeStatus: false,
    canConfirmPayment: false
  },
  
  UX_UI_DESIGN: {
    canViewAll: true,
    canEditAll: false,
    canDelete: false,
    canManageAgents: false,
    canManageDocuments: true,
    canViewStats: false,
    canChangeStatus: false,
    canConfirmPayment: false
  },
  
  BACKEND_SCHEMA_TRD: {
    canViewAll: true,
    canEditAll: false,
    canDelete: false,
    canManageAgents: false,
    canManageDocuments: false,
    canViewStats: true,
    canChangeStatus: false,
    canConfirmPayment: false
  },
  
  IMPLEMENTATION_PLAN: {
    canViewAll: true,
    canEditAll: false,
    canDelete: false,
    canManageAgents: false,
    canManageDocuments: false,
    canViewStats: true,
    canChangeStatus: true,
    canConfirmPayment: false
  },
  
  DEVELOPMENT_TESTING: {
    canViewAll: true,
    canEditAll: true,
    canDelete: false,
    canManageAgents: false,
    canManageDocuments: false,
    canViewStats: true,
    canChangeStatus: true,
    canConfirmPayment: false
  }
};

/**
 * Vérifie si l'agent a une permission spécifique
 */
function hasPermission(agent, permission) {
  if (!agent || !agent.role) return false;
  
  // Normaliser le rôle en majuscules pour la comparaison
  const normalizedRole = agent.role.toUpperCase();
  const rolePermissions = PERMISSIONS[normalizedRole];
  
  if (!rolePermissions) {
    console.warn(`⚠️ Rôle inconnu: ${agent.role} (normalisé: ${normalizedRole})`);
    return false;
  }
  
  return rolePermissions[permission] === true;
}

/**
 * Middleware pour exiger une permission spécifique
 */
function requirePermission(permission) {
  return (req, res, next) => {
    if (!req.agent) {
      return res.status(401).json({
        success: false,
        error: 'Non authentifié'
      });
    }

    if (!hasPermission(req.agent, permission)) {
      return res.status(403).json({
        success: false,
        error: `Permission refusée: ${permission} requise`,
        role: req.agent.role
      });
    }

    next();
  };
}

/**
 * Middleware pour exiger un des rôles spécifiés
 */
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.agent) {
      return res.status(401).json({
        success: false,
        error: 'Non authentifié'
      });
    }

    if (!roles.includes(req.agent.role)) {
      return res.status(403).json({
        success: false,
        error: `Rôle insuffisant. Rôles autorisés: ${roles.join(', ')}`,
        currentRole: req.agent.role
      });
    }

    next();
  };
}

/**
 * Récupère les permissions d'un agent
 */
function getAgentPermissions(agent) {
  if (!agent || !agent.role) return {};
  const normalizedRole = agent.role.toUpperCase();
  return PERMISSIONS[normalizedRole] || {};
}

module.exports = {
  hasPermission,
  requirePermission,
  requireRole,
  getAgentPermissions,
  PERMISSIONS
};
