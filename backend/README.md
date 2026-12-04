# 🏛️ Backend API - Mairie de Tanaff

## 📖 Description

API REST Node.js/Express pour la gestion des demandes de documents administratifs de la Mairie de Tanaff.

## 🚀 Démarrage rapide

```bash
# Installation
cd backend
npm install

# Créer le fichier .env
cp .env.example .env

# Initialiser la base de données
npm run init-db

# Créer les agents (si pas déjà fait)
npm run create-team

# Démarrer en mode développement
npm run dev

# Démarrer en production
npm start
```

Le serveur démarre sur **http://localhost:5000**

## 🗄️ Base de données

### Prérequis
- **MySQL 8.0+** (WampServer recommandé sous Windows)
- Base de données: `mairie_tanaff`
- User: `root` (pas de mot de passe en local)

### Tables

| Table | Description |
|-------|-------------|
| `users` | Citoyens utilisant le site |
| `agents` | Agents de la mairie |
| `demandes` | Demandes de documents |
| `paiements` | Historique des paiements |
| `notifications` | Notifications SMS/Email |
| `logs` | Journal d'audit |

### Scripts

```bash
# Initialiser la base (crée tables + admin)
npm run init-db

# Créer les 6 agents spécialisés
npm run create-team

# Lister tous les agents
npm run list-agents
```

## 🔐 Authentification

### JWT Token
- **Expiration:** 24 heures
- **Secret:** Défini dans `.env` (`JWT_SECRET`)
- **Header:** `Authorization: Bearer <token>`

### Connexion
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@mairie-tanaff.sn",
  "password": "admin123"
}
```

**Réponse:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "agent": {
    "id": 1,
    "nom": "Admin Principal",
    "email": "admin@mairie-tanaff.sn",
    "role": "ADMIN"
  }
}
```

## 📡 Routes API

### 🔓 Routes publiques

#### Créer une demande
```http
POST /api/demandes
Content-Type: multipart/form-data

{
  "type_document": "Extrait de naissance",
  "nom_complet": "Mamadou Diallo",
  "telephone": "771234567",
  "email": "mamadou@example.com",
  "quartier": "Mansacounda",
  "adresse": "Rue 10",
  "motif": "Pour inscription scolaire",
  "fichiers": [File, File] // Optionnel
}
```

#### Suivre une demande
```http
GET /api/demandes/:numero_suivi
```

#### Récupérer les demandes d'un utilisateur
```http
GET /api/demandes/user/:telephone
```

### 🔒 Routes protégées (Agents)

#### Toutes les demandes
```http
GET /api/demandes/admin/all
Authorization: Bearer <token>

Query params:
  ?statut=en_attente
  &date_debut=2024-01-01
  &date_fin=2024-12-31
  &limit=50
  &offset=0
```

**Permission requise:** `canViewAll`

#### Statistiques
```http
GET /api/demandes/admin/stats
Authorization: Bearer <token>
```

**Permission requise:** `canViewStats`

**Réponse:**
```json
{
  "success": true,
  "stats": {
    "par_statut": [
      { "statut": "en_attente", "count": 15 },
      { "statut": "en_traitement", "count": 8 }
    ],
    "par_type": [
      { "type_document": "Extrait de naissance", "count": 45 }
    ],
    "par_mois": [
      { "mois": "2024-10", "count": 120 }
    ],
    "paiements": [
      { "paiement_statut": "paye", "count": 80, "total": 240000 }
    ],
    "delai_moyen_jours": 3.5,
    "aujourdhui": 12,
    "en_retard": 5
  }
}
```

#### Changer le statut
```http
PUT /api/demandes/:id/statut
Authorization: Bearer <token>
Content-Type: application/json

{
  "statut": "pret",
  "notes_agent": "Document traité et signé",
  "agent_id": 1
}
```

**Permission requise:** `canChangeStatus`

**Statuts valides:**
- `en_attente` - Demande reçue
- `en_traitement` - En cours de traitement
- `pret` - Document prêt à retirer
- `livre` - Document récupéré
- `annule` - Demande annulée

#### Confirmer un paiement
```http
POST /api/paiements/:demande_id/confirmer
Authorization: Bearer <token>
```

**Permission requise:** `canConfirmPayment`

## 👥 Système de permissions

Voir [PERMISSIONS.md](./PERMISSIONS.md) pour les détails complets.

**Résumé des rôles:**

| Rôle | Permissions principales |
|------|------------------------|
| ADMIN | Tous les droits |
| PRD | Lecture + Statistiques |
| APP_FLOW | Lecture + Statistiques |
| UX_UI_DESIGN | Lecture + Gestion documents |
| BACKEND_SCHEMA_TRD | Lecture + Statistiques |
| IMPLEMENTATION_PLAN | Lecture + Statuts + Statistiques |
| DEVELOPMENT_TESTING | Lecture + Édition + Statuts + Statistiques |

## 📧 Notifications

### Configuration
Variables dans `.env`:

```env
# Email (Brevo/SendinBlue recommandé)
EMAIL_HOST=smtp-relay.brevo.com
EMAIL_PORT=587
EMAIL_USER=votre-email@mairie.sn
EMAIL_PASS=votre-api-key

# SMS (Orange API Senegal)
SMS_API_KEY=votre-api-key
SMS_SENDER=MAIRIE
```

### Déclencheurs
- **Création de demande:** Email + SMS de confirmation
- **Statut "prêt":** Email + SMS pour venir retirer
- **Statut "livré":** Email de remerciement

## 📁 Structure du projet

```
backend/
├── config/
│   ├── database.js       # Connexion MySQL
│   └── email.js          # Configuration email
├── controllers/
│   ├── authController.js
│   ├── demandesController.js
│   └── paiementsController.js
├── middleware/
│   ├── auth.js           # Vérification JWT
│   └── permissions.js    # Gestion permissions
├── routes/
│   ├── auth.js
│   ├── demandes.js
│   └── paiements.js
├── scripts/
│   ├── init-db.js        # Créer les tables
│   ├── create-team-agents.js
│   └── list-agents.js
├── utils/
│   ├── helpers.js        # Fonctions utilitaires
│   └── notifications.js  # SMS/Email
├── uploads/              # Fichiers uploadés
├── .env                  # Configuration
├── server.js             # Point d'entrée
└── package.json
```

## 🧪 Tests

```bash
# Tests unitaires (à venir)
npm test

# Tests d'intégration
npm run test:integration
```

## 🔧 Variables d'environnement

```env
# Base de données
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=mairie_tanaff
DB_PORT=3306

# JWT
JWT_SECRET=mairie_tanaff_secret_key_2024_super_secure_random_string
JWT_EXPIRES_IN=24h

# API
PORT=5000
NODE_ENV=development

# Email (Brevo)
EMAIL_HOST=smtp-relay.brevo.com
EMAIL_PORT=587
EMAIL_USER=votre-email@mairie.sn
EMAIL_PASS=votre-api-key
EMAIL_FROM=noreply@mairie-tanaff.sn

# SMS (Orange API)
SMS_API_KEY=votre-api-key
SMS_API_URL=https://api.orange.com/smsmessaging/v1/
SMS_SENDER=MAIRIE
```

## 🐛 Dépannage

### MySQL ne démarre pas
```bash
# Windows - Démarrer le service MySQL
Start-Service wampmysqld64

# Vérifier que MySQL écoute sur le port 3306
netstat -an | findstr 3306
```

### Erreur "Port 5000 already in use"
```bash
# Trouver le processus
netstat -ano | findstr :5000

# Arrêter le processus (remplacer PID)
taskkill /F /PID <PID>
```

### Token JWT invalide
- Vérifier que `JWT_SECRET` est défini dans `.env`
- Token expiré après 24h → se reconnecter
- Clear localStorage côté frontend

### Erreur upload de fichiers
- Vérifier que le dossier `uploads/demandes` existe
- Taille max: 5MB par fichier
- Formats acceptés: JPG, PNG, PDF, DOC, DOCX

## 📊 Monitoring

### Logs
Les actions critiques sont enregistrées dans la table `logs`:

```sql
SELECT * FROM logs 
WHERE action = 'creation_demande' 
ORDER BY created_at DESC 
LIMIT 10;
```

### Métriques
- Nombre de demandes par jour
- Délai moyen de traitement
- Taux de satisfaction (à implémenter)

## 🚀 Déploiement

### Production
1. Configurer le serveur (Ubuntu 20.04+ recommandé)
2. Installer Node.js 18+, MySQL 8+
3. Cloner le repo
4. Créer `.env` avec les vraies credentials
5. Initialiser la base de données
6. Utiliser PM2 pour la gestion des processus

```bash
# Installation PM2
npm install -g pm2

# Démarrer
pm2 start server.js --name mairie-api

# Auto-restart au reboot
pm2 startup
pm2 save
```

### Nginx (Reverse Proxy)
```nginx
server {
    listen 80;
    server_name api.mairie-tanaff.sn;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 📞 Support

- **Email:** dev@mairie-tanaff.sn
- **Téléphone:** +221 33 XXX XX XX

---

**Version:** 1.0.0  
**Dernière mise à jour:** Octobre 2026
