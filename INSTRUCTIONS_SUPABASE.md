# Instructions Supabase - Dashboard Admin

## 🎯 Objectif

Connecter le dashboard admin à Supabase pour :
- ✅ Profil utilisateur (nom, email, photo)
- ✅ Préférences (notifications, langue, mode sombre)
- ✅ Notifications en temps réel
- ✅ Recherche globale dans toutes les tables

---

## 📋 Étape 1 : Exécuter le SQL

1. **Connectez-vous à Supabase** : https://supabase.com
2. **Allez dans votre projet** (votre base de données actuelle)
3. **Ouvrez SQL Editor** (menu gauche)
4. **Créez une nouvelle query**
5. **Copiez-collez le contenu du fichier** `supabase_admin_complete.sql`
6. **Exécutez** (bouton Run ou Ctrl+Enter)

✅ Cela va créer :
- Table `agents` (profils utilisateurs)
- Table `user_preferences` (préférences)
- Table `notifications` (notifications)
- Indexes pour les performances
- Triggers automatiques

---

## 📋 Étape 2 : Créer votre agent admin

Une fois le SQL exécuté, vous devez créer votre profil admin dans la table `agents`.

### Option A : Avec Supabase Auth (recommandé)

Si vous utilisez déjà Supabase Auth pour la connexion :

1. Allez dans **Authentication** > **Users** dans Supabase Dashboard
2. Trouvez votre utilisateur et **copiez son UUID**
3. Dans **SQL Editor**, exécutez :

```sql
INSERT INTO agents (id, nom, email, role)
VALUES (
  'VOTRE_UUID_ICI'::UUID,
  'Votre Nom',
  'votre.email@tanaff.sn',
  'administrateur'
)
ON CONFLICT (id) DO NOTHING;
```

Remplacez :
- `VOTRE_UUID_ICI` par l'UUID de votre utilisateur
- `Votre Nom` par votre nom complet
- `votre.email@tanaff.sn` par votre email

### Option B : Sans Supabase Auth (mode test local)

Si vous utilisez le mode test local (`admin@tanaff.sn`), la photo et les préférences seront sauvegardées en localStorage.

---

## 📋 Étape 3 : Tester les fonctionnalités

### ✅ 1. Profil
- Cliquez sur ⚙️ Réglages → Profil → Modifier mes informations
- Changez votre nom/email/téléphone
- Enregistrez → Les données sont sauvegardées dans Supabase

### ✅ 2. Photo de profil
- Cliquez sur ⚙️ Réglages → Profil → Changer ma photo
- Choisissez une image (max 2MB)
- Enregistrez → La photo est uploadée dans Supabase Storage
- Elle s'affiche immédiatement dans le sidebar

### ✅ 3. Mot de passe
- Cliquez sur ⚙️ Réglages → Sécurité → Changer mon mot de passe
- Entrez ancien et nouveau mot de passe
- Enregistrez → Supabase Auth met à jour le mot de passe

### ✅ 4. Préférences
- Cliquez sur ⚙️ Réglages → Préférences
- Activez/désactivez les options (notifications sonores, emails, etc.)
- Enregistrez → Les préférences sont sauvegardées dans Supabase

### ✅ 5. Notifications
- Les notifications sont chargées depuis la table `notifications`
- Marquer comme lu → Met à jour `read = true`
- Supprimer → Supprime de la base de données
- Le badge rouge montre le nombre de notifications non lues

### ✅ 6. Recherche globale
- Tapez dans la barre de recherche
- Résultats en temps réel depuis :
  - Actualités (titre, contenu)
  - Documents (titre, description)
  - Agenda (titre, description)
  - Demandes (type, nom complet)

---

## 🔧 Configuration du Storage (pour les photos)

Pour que l'upload de photos fonctionne :

1. Dans Supabase Dashboard, allez dans **Storage**
2. Vérifiez que le bucket `mairie-public` existe
3. S'il n'existe pas, créez-le :
   - Nom : `mairie-public`
   - Public : ✅ Oui
4. Créez un dossier `photos` dans le bucket

---

## 📊 Créer des notifications de test

Pour tester les notifications, exécutez dans SQL Editor :

```sql
-- Remplacez VOTRE_UUID par votre ID utilisateur
INSERT INTO notifications (user_id, type, title, message, link)
VALUES 
  ('VOTRE_UUID'::UUID, 'demande', 'Nouvelle demande', 'Une nouvelle demande d''acte de naissance a été soumise', '/admin/dashboard'),
  ('VOTRE_UUID'::UUID, 'actualite', 'Actualité publiée', 'L''actualité "Journée de salubrité" a été publiée', '/admin/actualites'),
  ('VOTRE_UUID'::UUID, 'document', 'Document ajouté', 'Un nouveau document a été ajouté à la bibliothèque', '/admin/documents'),
  ('VOTRE_UUID'::UUID, 'system', 'Bienvenue', 'Bienvenue sur le nouveau dashboard admin !', '/admin');
```

---

## 🎨 Structure des tables

### Table `agents`
```
id              UUID (PK)
nom             TEXT
email           TEXT (UNIQUE)
telephone       TEXT
role            TEXT
photo_url       TEXT
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

### Table `user_preferences`
```
id                      UUID (PK)
user_id                 UUID (FK → agents.id)
sound_notifications     BOOLEAN
email_notifications     BOOLEAN
dark_mode               BOOLEAN
language                TEXT
created_at              TIMESTAMP
updated_at              TIMESTAMP
```

### Table `notifications`
```
id          UUID (PK)
user_id     UUID (FK → agents.id)
type        TEXT (demande, actualite, document, system)
title       TEXT
message     TEXT
link        TEXT
read        BOOLEAN
created_at  TIMESTAMP
```

---

## 🚀 Prochaines étapes

### Notifications automatiques

Pour créer des notifications automatiquement quand quelque chose se passe :

**Exemple : Notification lors d'une nouvelle demande**

```sql
CREATE OR REPLACE FUNCTION notify_new_demande()
RETURNS TRIGGER AS $$
BEGIN
  -- Envoyer une notification à tous les admins
  INSERT INTO notifications (user_id, type, title, message, link)
  SELECT 
    id,
    'demande',
    'Nouvelle demande',
    'Une nouvelle demande de ' || NEW.type_document || ' a été soumise par ' || NEW.nom_complet,
    '/admin/dashboard'
  FROM agents
  WHERE role = 'administrateur';
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Créer le trigger
CREATE TRIGGER trigger_notify_new_demande
  AFTER INSERT ON demandes
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_demande();
```

**De même pour actualités, documents, etc.**

---

## 🛠️ Mode fallback (sans Supabase)

Si Supabase n'est pas configuré (pas de `VITE_SUPABASE_URL`), le système utilise automatiquement **localStorage** :
- Photo → `localStorage.getItem('userPhoto')`
- Préférences → `localStorage.getItem('user_preferences')`
- Notifications → `localStorage.getItem('notifications')`

✅ Le code fonctionne en mode dégradé, sans base de données.

---

## 📞 Support

Questions ? Problèmes ?
- Vérifiez que le SQL s'est exécuté sans erreur
- Vérifiez que votre UUID agent est correct
- Vérifiez que le bucket `mairie-public` existe
- Consultez la console navigateur (F12) pour les erreurs

---

## ✅ Résumé rapide

1. ✅ Exécuter `supabase_admin_complete.sql`
2. ✅ Créer votre agent admin avec votre UUID
3. ✅ Créer le bucket `mairie-public` dans Storage
4. ✅ Tester profil, photo, préférences, notifications
5. ✅ (Optionnel) Créer des notifications de test
6. ✅ (Optionnel) Ajouter des triggers pour notifications auto

**Le dashboard est maintenant connecté à Supabase ! 🎉**
