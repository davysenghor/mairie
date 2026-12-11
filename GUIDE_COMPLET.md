# 📘 Guide Complet - Dashboard Admin Supabase

## 🎯 Vue d'ensemble

Ce guide explique comment configurer complètement le dashboard administrateur avec Supabase pour gérer :
- ✅ **Profil utilisateur** (nom, email, téléphone, photo)
- ✅ **Notifications** en temps réel depuis la base de données
- ✅ **Préférences** (notifications sonores, emails, mode sombre, langue)
- ✅ **Recherche globale** dans toutes les sections (actualités, documents, agenda, demandes)
- ✅ **Mot de passe** via Supabase Auth

---

## 🚀 Installation rapide (5 étapes)

### Étape 1 : Exécuter le SQL principal
1. Connectez-vous à [Supabase](https://supabase.com)
2. Ouvrez **SQL Editor**
3. Copiez le contenu de `supabase_admin_complete.sql`
4. Exécutez (Run)

✅ Cela crée : `agents`, `user_preferences`, `notifications` + indexes + triggers

---

### Étape 2 : Créer votre profil admin

**Si vous utilisez Supabase Auth :**

1. Allez dans **Authentication** > **Users**
2. Copiez votre UUID utilisateur
3. Exécutez dans SQL Editor :

```sql
INSERT INTO agents (id, nom, email, role)
VALUES (
  'VOTRE_UUID'::UUID,
  'Votre Nom Complet',
  'admin@tanaff.sn',
  'administrateur'
);
```

**Si vous utilisez le mode test local :**
- Pas besoin de créer d'agent
- Les données seront stockées en localStorage

---

### Étape 3 : Configurer le Storage

1. Allez dans **Storage**
2. Vérifiez que le bucket `mairie-public` existe
3. S'il n'existe pas :
   - Cliquez **New bucket**
   - Nom : `mairie-public`
   - Public : ✅ **Oui**
4. Créez un dossier `photos` dans le bucket

---

### Étape 4 : Ajouter des données de test (optionnel)

1. Ouvrez `supabase_demo_data.sql`
2. Remplacez **tous les** `VOTRE_UUID_ICI` par votre vrai UUID
3. Exécutez dans SQL Editor

✅ Cela crée :
- 6 notifications de test (3 non lues, 3 lues)
- Vos préférences par défaut
- Des triggers pour notifications automatiques

---

### Étape 5 : Tester sur le site

1. Allez sur : https://davysenghor.github.io/mairie/agent/login
2. Connectez-vous avec vos identifiants
3. Testez toutes les fonctionnalités :

#### ✅ Profil
- Cliquez ⚙️ → Profil → Modifier mes informations
- Changez nom/email/téléphone
- **Enregistrer** → Vérifie dans Supabase que les données ont été mises à jour

#### ✅ Photo
- Cliquez ⚙️ → Profil → Changer ma photo
- Choisissez une image (max 2MB)
- **Enregistrer** → La photo s'affiche dans le sidebar
- Vérifiez dans Storage > mairie-public > photos

#### ✅ Mot de passe
- Cliquez ⚙️ → Sécurité → Changer mon mot de passe
- Entrez ancien et nouveau mot de passe
- **Enregistrer** → Supabase Auth met à jour

#### ✅ Préférences
- Cliquez ⚙️ → Préférences
- Activez/désactivez les options
- Changez la langue
- **Enregistrer** → Vérifie dans table `user_preferences`

#### ✅ Notifications
- Cliquez sur l'icône 🔔
- Badge rouge = nombre de non lues
- Cliquez ✓ pour marquer comme lu
- Cliquez 🗑️ pour supprimer
- Vérifie dans table `notifications`

#### ✅ Recherche
- Tapez dans la barre de recherche
- Résultats en temps réel depuis toutes les tables
- Cliquez sur un résultat → Redirige vers la page

---

## 📊 Structure de la base de données

### Table `agents`
Stocke les profils des utilisateurs admin

| Colonne       | Type      | Description                           |
|---------------|-----------|---------------------------------------|
| `id`          | UUID (PK) | ID utilisateur (depuis Supabase Auth) |
| `nom`         | TEXT      | Nom complet                           |
| `email`       | TEXT      | Email (unique)                        |
| `telephone`   | TEXT      | Numéro de téléphone                   |
| `role`        | TEXT      | Role (administrateur, agent, etc.)    |
| `photo_url`   | TEXT      | URL de la photo de profil             |
| `created_at`  | TIMESTAMP | Date de création                      |
| `updated_at`  | TIMESTAMP | Dernière mise à jour                  |

---

### Table `user_preferences`
Stocke les préférences utilisateur

| Colonne                | Type      | Description                       |
|------------------------|-----------|-----------------------------------|
| `id`                   | UUID (PK) | ID de la préférence               |
| `user_id`              | UUID (FK) | ID utilisateur → agents.id        |
| `sound_notifications`  | BOOLEAN   | Notifications sonores activées    |
| `email_notifications`  | BOOLEAN   | Notifications emails activées     |
| `dark_mode`            | BOOLEAN   | Mode sombre activé                |
| `language`             | TEXT      | Langue (fr, wo, en)               |
| `created_at`           | TIMESTAMP | Date de création                  |
| `updated_at`           | TIMESTAMP | Dernière mise à jour              |

**Contrainte :** Un seul enregistrement par utilisateur (`UNIQUE(user_id)`)

---

### Table `notifications`
Stocke les notifications admin

| Colonne       | Type      | Description                                     |
|---------------|-----------|-------------------------------------------------|
| `id`          | UUID (PK) | ID de la notification                           |
| `user_id`     | UUID (FK) | ID utilisateur → agents.id                      |
| `type`        | TEXT      | Type (demande, actualite, document, system)     |
| `title`       | TEXT      | Titre court                                     |
| `message`     | TEXT      | Message complet                                 |
| `link`        | TEXT      | Lien vers la ressource                          |
| `read`        | BOOLEAN   | Lu ou non                                       |
| `created_at`  | TIMESTAMP | Date de création                                |

**Indexes :**
- `idx_notifications_user_id` sur `user_id`
- `idx_notifications_read` sur `read`
- `idx_notifications_created_at` sur `created_at DESC`

---

## 🔄 Triggers automatiques

### 1. Création automatique des préférences

Quand un nouvel agent est créé, ses préférences par défaut sont créées automatiquement :

```sql
CREATE TRIGGER trigger_create_preferences
  AFTER INSERT ON agents
  FOR EACH ROW
  EXECUTE FUNCTION create_default_preferences();
```

---

### 2. Mise à jour automatique de `updated_at`

Les tables `agents` et `user_preferences` mettent à jour automatiquement `updated_at` :

```sql
CREATE TRIGGER trigger_agents_updated_at
  BEFORE UPDATE ON agents
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();
```

---

### 3. Notifications automatiques (depuis `supabase_demo_data.sql`)

Quand quelque chose est créé, tous les admins reçoivent une notification :

#### Nouvelle demande
```sql
CREATE TRIGGER trigger_notify_new_demande
  AFTER INSERT ON demandes
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_demande();
```

#### Nouvelle actualité
```sql
CREATE TRIGGER trigger_notify_new_actualite
  AFTER INSERT ON actualites
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_actualite();
```

#### Nouveau document
```sql
CREATE TRIGGER trigger_notify_new_document
  AFTER INSERT ON documents
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_document();
```

#### Nouvel événement
```sql
CREATE TRIGGER trigger_notify_new_event
  AFTER INSERT ON agenda
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_event();
```

---

## 🛠️ Fonctions utiles

### Supprimer les vieilles notifications (30+ jours)

```sql
SELECT cleanup_old_notifications();
```

### Marquer toutes les notifications comme lues

```sql
SELECT mark_all_read('VOTRE_UUID'::UUID);
```

### Compter les notifications non lues d'un utilisateur

```sql
SELECT COUNT(*) FROM notifications 
WHERE user_id = 'VOTRE_UUID'::UUID 
AND read = false;
```

### Créer une notification manuellement

```sql
INSERT INTO notifications (user_id, type, title, message, link)
VALUES (
  'VOTRE_UUID'::UUID,
  'system',
  'Test',
  'Ceci est une notification de test',
  '/admin'
);
```

---

## 🎨 Personnalisation

### Ajouter un nouveau type de notification

1. Ajoutez le type dans votre code frontend
2. Créez un trigger similaire aux existants
3. Exemple pour les réalisations :

```sql
CREATE OR REPLACE FUNCTION notify_new_realisation()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO notifications (user_id, type, title, message, link)
  SELECT 
    id,
    'realisation',
    'Réalisation ajoutée',
    'La réalisation "' || NEW.titre || '" a été ajoutée',
    '/admin/realisations'
  FROM agents
  WHERE role = 'administrateur';
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_notify_new_realisation
  AFTER INSERT ON realisations
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_realisation();
```

---

### Ajouter une nouvelle préférence

1. Ajoutez la colonne dans `user_preferences` :

```sql
ALTER TABLE user_preferences 
ADD COLUMN notification_push BOOLEAN DEFAULT false;
```

2. Mettez à jour le code frontend dans `src/services/supabaseAdmin.js`
3. Ajoutez l'option dans le panneau Réglages

---

## 🔐 Sécurité

### Row Level Security (RLS)

Actuellement, RLS est **désactivé** pour simplifier :

```sql
ALTER TABLE agents DISABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences DISABLE ROW LEVEL SECURITY;
ALTER TABLE notifications DISABLE ROW LEVEL SECURITY;
```

**Pour activer RLS en production :**

```sql
-- Activer RLS
ALTER TABLE agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Policy : Les agents peuvent voir/modifier leur propre profil
CREATE POLICY "Users can view own profile" ON agents
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON agents
  FOR UPDATE USING (auth.uid() = id);

-- Policy : Les utilisateurs peuvent voir/modifier leurs propres préférences
CREATE POLICY "Users can manage own preferences" ON user_preferences
  FOR ALL USING (auth.uid() = user_id);

-- Policy : Les utilisateurs peuvent voir/gérer leurs propres notifications
CREATE POLICY "Users can manage own notifications" ON notifications
  FOR ALL USING (auth.uid() = user_id);
```

---

## 🐛 Dépannage

### ❌ "Permission denied for table agents"

**Solution :** RLS est probablement activé. Exécutez :

```sql
ALTER TABLE agents DISABLE ROW LEVEL SECURITY;
GRANT ALL ON agents TO anon, authenticated;
```

---

### ❌ Les notifications ne s'affichent pas

1. Vérifiez que vous avez créé des notifications :
```sql
SELECT * FROM notifications WHERE user_id = 'VOTRE_UUID'::UUID;
```

2. Vérifiez que l'UUID est correct dans AuthContext
3. Ouvrez la console (F12) pour voir les erreurs

---

### ❌ La photo ne s'upload pas

1. Vérifiez que le bucket `mairie-public` existe
2. Vérifiez qu'il est **public**
3. Vérifiez que le dossier `photos` existe
4. Taille max : 2MB

---

### ❌ La recherche ne retourne rien

1. Vérifiez que vous avez des données dans les tables
2. La recherche nécessite minimum 2 caractères
3. Vérifiez la console pour les erreurs SQL

---

## 📈 Optimisations futures

### 1. Real-time notifications avec Supabase Realtime

```javascript
// Dans AdminLayout.jsx
useEffect(() => {
  const subscription = supabase
    .channel('notifications')
    .on('postgres_changes', 
      { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'notifications',
        filter: `user_id=eq.${agent.id}`
      }, 
      (payload) => {
        setNotifications(prev => [payload.new, ...prev]);
        setUnreadCount(prev => prev + 1);
        // Jouer un son si sound_notifications activé
      }
    )
    .subscribe();

  return () => subscription.unsubscribe();
}, [agent]);
```

---

### 2. Pagination des notifications

```javascript
const loadMoreNotifications = async (offset) => {
  const { data } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', agent.id)
    .order('created_at', { ascending: false })
    .range(offset, offset + 19); // 20 par page
  
  return data;
};
```

---

### 3. Statistiques du dashboard

```sql
-- Créer une vue pour les stats
CREATE VIEW admin_stats AS
SELECT 
  (SELECT COUNT(*) FROM demandes WHERE statut = 'en_attente') as demandes_attente,
  (SELECT COUNT(*) FROM actualites WHERE visible = true) as actualites_publiees,
  (SELECT COUNT(*) FROM agenda WHERE date >= CURRENT_DATE) as evenements_futurs,
  (SELECT COUNT(*) FROM documents) as total_documents,
  (SELECT COUNT(*) FROM realisations) as total_realisations,
  (SELECT COUNT(*) FROM galerie) as total_photos;
```

---

## ✅ Checklist finale

- [ ] SQL `supabase_admin_complete.sql` exécuté
- [ ] Agent admin créé avec UUID correct
- [ ] Bucket `mairie-public` créé et public
- [ ] Dossier `photos` créé dans le bucket
- [ ] Données de test ajoutées (optionnel)
- [ ] Connexion au dashboard réussie
- [ ] Profil modifié et sauvegardé
- [ ] Photo uploadée et affichée
- [ ] Mot de passe changé
- [ ] Préférences sauvegardées
- [ ] Notifications affichées et gérées
- [ ] Recherche fonctionne
- [ ] Site déployé sur GitHub Pages

---

## 📞 Support

Questions ? Vérifiez :
1. Console navigateur (F12) pour les erreurs JavaScript
2. Supabase > Logs pour les erreurs SQL
3. Network tab pour voir les requêtes HTTP

**Fichiers importants :**
- `src/services/supabaseAdmin.js` - Toutes les fonctions Supabase
- `src/components/AdminLayout.jsx` - Interface du dashboard
- `supabase_admin_complete.sql` - Structure de la base
- `supabase_demo_data.sql` - Données de test + triggers

---

## 🎉 Conclusion

Votre dashboard admin est maintenant **complètement connecté à Supabase** !

**Ce qui fonctionne :**
✅ Profil utilisateur stocké en BDD  
✅ Photo uploadée dans Storage  
✅ Notifications en temps réel  
✅ Préférences persistantes  
✅ Recherche globale dans toutes les tables  
✅ Mot de passe via Supabase Auth  
✅ Triggers automatiques pour nouvelles données  

**Prochaines étapes suggérées :**
- Activer RLS pour la sécurité
- Ajouter Supabase Realtime pour notifications live
- Créer des statistiques du dashboard
- Ajouter pagination pour les notifications
- Créer des rapports Excel exportables

Bon travail ! 🚀
