# 🔐 Système de Permissions - Mairie de Tanaff

## Vue d'ensemble

Le système de permissions contrôle ce que chaque agent peut faire dans l'interface d'administration. Les permissions sont définies par rôle dans `backend/middleware/permissions.js`.

## 📋 Permissions disponibles

| Permission | Description |
|-----------|-------------|
| `canViewAll` | Voir toutes les demandes |
| `canEditAll` | Modifier toutes les demandes |
| `canDelete` | Supprimer des demandes |
| `canManageAgents` | Gérer les comptes agents |
| `canManageDocuments` | Gérer les documents administratifs |
| `canViewStats` | Voir les statistiques et graphiques |
| `canChangeStatus` | Changer le statut des demandes |
| `canConfirmPayment` | Confirmer les paiements |

## 👥 Rôles et leurs permissions

### 🔑 ADMIN (Administrateur)
**Accès complet** à toutes les fonctionnalités.

```javascript
{
  canViewAll: ✅
  canEditAll: ✅
  canDelete: ✅
  canManageAgents: ✅
  canManageDocuments: ✅
  canViewStats: ✅
  canChangeStatus: ✅
  canConfirmPayment: ✅
}
```

**Utilisation:** Gestion complète du système.

---

### 📄 PRD (Product Requirements Document)
**Lecture seule** + statistiques.

```javascript
{
  canViewAll: ✅
  canEditAll: ❌
  canDelete: ❌
  canManageAgents: ❌
  canManageDocuments: ❌
  canViewStats: ✅
  canChangeStatus: ❌
  canConfirmPayment: ❌
}
```

**Utilisation:** Analyse des demandes, collecte de données, génération de rapports.

---

### 🔄 APP_FLOW (Application Flow)
**Lecture seule** + statistiques.

```javascript
{
  canViewAll: ✅
  canEditAll: ❌
  canDelete: ❌
  canManageAgents: ❌
  canManageDocuments: ❌
  canViewStats: ✅
  canChangeStatus: ❌
  canConfirmPayment: ❌
}
```

**Utilisation:** Comprendre les flux utilisateurs, analyser les parcours.

---

### 🎨 UX_UI_DESIGN (UX/UI Design)
**Gestion des documents** + lecture.

```javascript
{
  canViewAll: ✅
  canEditAll: ❌
  canDelete: ❌
  canManageAgents: ❌
  canManageDocuments: ✅
  canViewStats: ❌
  canChangeStatus: ❌
  canConfirmPayment: ❌
}
```

**Utilisation:** Upload et gestion des documents administratifs (PDF, formulaires).

---

### 🗄️ BACKEND_SCHEMA_TRD (Backend Schema + TRD)
**Lecture** + statistiques.

```javascript
{
  canViewAll: ✅
  canEditAll: ❌
  canDelete: ❌
  canManageAgents: ❌
  canManageDocuments: ❌
  canViewStats: ✅
  canChangeStatus: ❌
  canConfirmPayment: ❌
}
```

**Utilisation:** Analyse de la structure des données, optimisations techniques.

---

### 📋 IMPLEMENTATION_PLAN (Implementation Plan)
**Changement de statut** + lecture + statistiques.

```javascript
{
  canViewAll: ✅
  canEditAll: ❌
  canDelete: ❌
  canManageAgents: ❌
  canManageDocuments: ❌
  canViewStats: ✅
  canChangeStatus: ✅
  canConfirmPayment: ❌
}
```

**Utilisation:** Suivi de l'exécution des demandes, gestion des workflows.

---

### 🧪 DEVELOPMENT_TESTING (Development & Testing)
**Édition complète** (sauf suppression, agents, paiements).

```javascript
{
  canViewAll: ✅
  canEditAll: ✅
  canDelete: ❌
  canManageAgents: ❌
  canManageDocuments: ❌
  canViewStats: ✅
  canChangeStatus: ✅
  canConfirmPayment: ❌
}
```

**Utilisation:** Tests fonctionnels, modification des demandes pour scénarios de test.

---

## 🔧 Utilisation des permissions

### Backend (API Routes)

```javascript
const { requirePermission } = require('../middleware/permissions');

// Protéger une route
router.get('/admin/all', 
  authenticateToken, 
  requirePermission('canViewAll'), 
  controller.getToutesDemandes
);
```

### Frontend (React)

```jsx
import { useAuth } from '../contexts/AuthContext';

function MonComposant() {
  const { hasPermission } = useAuth();

  if (hasPermission('canChangeStatus')) {
    return <SelectStatut />;
  }
  
  return <SpanStatut />;
}
```

## 📍 Routes protégées

| Route | Permission requise |
|-------|-------------------|
| `GET /api/demandes/admin/all` | `canViewAll` |
| `GET /api/demandes/admin/stats` | `canViewStats` |
| `PUT /api/demandes/:id/statut` | `canChangeStatus` |
| `POST /api/paiements/:id/confirmer` | `canConfirmPayment` |

## 🎯 Exemples de cas d'usage

### Scénario 1: Agent UX/UI veut uploader un formulaire
✅ **Autorisé** - Il a `canManageDocuments`

### Scénario 2: Agent PRD veut changer un statut
❌ **Refusé** - Il n'a pas `canChangeStatus`

### Scénario 3: Agent DEVELOPMENT_TESTING veut tester les changements de statut
✅ **Autorisé** - Il a `canChangeStatus`

### Scénario 4: Agent APP_FLOW veut voir les statistiques
✅ **Autorisé** - Il a `canViewStats`

## 🚀 Ajouter une nouvelle permission

1. **Ajouter dans `permissions.js`:**
```javascript
ADMIN: {
  // ...autres permissions
  canExportData: true
}
```

2. **Créer le middleware:**
```javascript
router.get('/export', 
  authenticateToken,
  requirePermission('canExportData'),
  controller.exportData
);
```

3. **Utiliser dans le frontend:**
```jsx
{hasPermission('canExportData') && (
  <button onClick={exportData}>Exporter</button>
)}
```

## 📊 Matrice complète des permissions

| Rôle | View | Edit | Delete | Agents | Docs | Stats | Status | Payment |
|------|------|------|--------|--------|------|-------|--------|---------|
| ADMIN | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| PRD | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| APP_FLOW | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| UX_UI | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| BACKEND | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| IMPLEMENTATION | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ |
| DEV_TEST | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ |

## 🔒 Sécurité

- **Double vérification:** Backend ET Frontend
- **Token JWT:** Authentification requise pour toutes les routes admin
- **Expiration:** Tokens expirent après 24h
- **Logs:** Toutes les actions sensibles sont enregistrées dans la table `logs`

## 🐛 Dépannage

### Erreur 403 "Permission refusée"
- Vérifier le rôle de l'agent dans la base de données
- Vérifier que la permission existe dans `permissions.js`
- Vérifier que le token est valide

### Permission non détectée côté frontend
- Recharger les permissions: `logout()` puis `login()`
- Vérifier `/api/auth/permissions` dans les Dev Tools

---

**📅 Dernière mise à jour:** Octobre 2026  
**👨‍💻 Maintenu par:** Équipe Mairie de Tanaff
