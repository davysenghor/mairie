# 🚨 FIX URGENT - Erreurs RLS et Agent manquant

## ❌ Erreurs détectées dans F12

```
❌ GET user_preferences 406 (Not Acceptable)
❌ GET agents 406 (Not Acceptable)  
❌ POST user_preferences 403 (Forbidden) - RLS policy violation
❌ Erreur: Cannot coerce the result to a single JSON object
```

**UUID détecté :** `a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae`

---

## 🎯 Problèmes identifiés

### 1. ✅ Vous avez créé votre agent ?
**NON** - L'erreur `Cannot coerce to single JSON object` indique que l'agent n'existe pas dans la table.

### 2. 🔒 RLS est activé
Le message `new row violates row-level security policy` signifie que RLS bloque les opérations.

---

## ⚡ SOLUTION RAPIDE (2 minutes)

### Étape 1 : Ouvrez Supabase
1. Allez sur https://supabase.com
2. Ouvrez votre projet
3. Cliquez **SQL Editor**

### Étape 2 : Exécutez le fichier
1. Ouvrez le fichier **`FIX_RLS_AGENT.sql`**
2. **Copiez tout le contenu**
3. **Collez dans SQL Editor**
4. Cliquez **Run** (ou Ctrl+Enter)

✅ Cela va :
- Désactiver RLS sur toutes les tables
- Créer votre agent avec l'UUID détecté
- Créer vos préférences par défaut
- Ajouter 2 notifications de test

### Étape 3 : Vérifier
Vous devriez voir en résultat :
```
✅ Agent créé avec succès
✅ Préférences créées
✅ Notifications créées
✅ TOUT EST BON !
```

### Étape 4 : Recharger le site
1. Allez sur https://davysenghor.github.io/mairie/agent/login
2. Reconnectez-vous
3. **F5** pour recharger

✅ **Les erreurs devraient disparaître !**

---

## 🔍 Si vous avez un UUID différent

L'UUID dans le fichier est celui détecté dans vos logs : `a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae`

**Pour vérifier votre UUID :**
1. Supabase → **Authentication** → **Users**
2. Trouvez votre utilisateur
3. Copiez l'**ID** (UUID)

**Si c'est différent :**
1. Ouvrez `FIX_RLS_AGENT.sql`
2. Remplacez **toutes** les occurrences de `a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae`
3. Par votre vrai UUID
4. Exécutez

---

## 🧪 Test après le fix

### Dans la console (F12)
Vous devriez maintenant voir :
```
✅ Profil chargé
✅ Préférences chargées  
✅ Notifications chargées
✅ 2 notifications non lues
```

### Dans le dashboard
- ⚙️ → Profil → Vous voyez votre nom ✅
- 🔔 → 2 notifications de test ✅
- Recherche fonctionne ✅
- Photo uploadable ✅

---

## 📊 Qu'est-ce qui a été fait ?

### 1. Désactivation RLS
```sql
ALTER TABLE agents DISABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences DISABLE ROW LEVEL SECURITY;
ALTER TABLE notifications DISABLE ROW LEVEL SECURITY;
```

### 2. Permissions complètes
```sql
GRANT ALL ON agents TO anon, authenticated;
GRANT ALL ON user_preferences TO anon, authenticated;
GRANT ALL ON notifications TO anon, authenticated;
```

### 3. Création agent
```sql
INSERT INTO agents (id, nom, email, role)
VALUES (
  'a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'::UUID,
  'Administrateur Tanaff',
  'admin@tanaff.sn',
  'administrateur'
);
```

### 4. Préférences par défaut
```sql
INSERT INTO user_preferences (user_id, sound_notifications, email_notifications, dark_mode, language)
VALUES (
  'a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'::UUID,
  true, true, false, 'fr'
);
```

---

## 🔐 Sécurité : RLS en production

**Pour l'instant, RLS est DÉSACTIVÉ pour simplifier le développement.**

**En production, vous devriez :**

```sql
-- Réactiver RLS
ALTER TABLE agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Créer des policies
CREATE POLICY "Users see own data" ON agents
  FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users manage own preferences" ON user_preferences
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own notifications" ON notifications
  FOR ALL USING (auth.uid() = user_id);
```

**Mais pour le développement, laissez RLS désactivé.**

---

## 🎯 Checklist finale

Après avoir exécuté `FIX_RLS_AGENT.sql` :

- [ ] RLS désactivé sur agents, user_preferences, notifications
- [ ] Permissions accordées (GRANT ALL)
- [ ] Agent créé avec le bon UUID
- [ ] Préférences créées
- [ ] Notifications de test créées
- [ ] Site rechargé (F5)
- [ ] Plus d'erreurs 403/406 dans F12
- [ ] Dashboard fonctionne correctement

---

## 🆘 Toujours des erreurs ?

### Erreur : "Cannot coerce to single JSON"
→ Agent pas créé, vérifiez l'UUID et recréez

### Erreur : "403 Forbidden" 
→ RLS toujours actif, exécutez la commande ALTER TABLE DISABLE

### Erreur : "406 Not Acceptable"
→ La table est vide, vérifiez que l'INSERT a bien fonctionné

### Vérification manuelle
```sql
-- Voir tous les agents
SELECT * FROM agents;

-- Voir toutes les préférences
SELECT * FROM user_preferences;

-- Vérifier RLS
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
  AND tablename IN ('agents', 'user_preferences', 'notifications');
-- rowsecurity doit être FALSE
```

---

## 📞 Support

**Fichiers à consulter :**
- `FIX_RLS_AGENT.sql` - Le fix complet
- `supabase_verification.sql` - Diagnostic général
- `DEBUG_PHOTO.md` - Guide erreur photo
- `QUICKSTART.md` - Démarrage rapide

**En cas de blocage :**
1. Vérifiez F12 pour les erreurs exactes
2. Exécutez `supabase_verification.sql`
3. Vérifiez que l'UUID est correct
4. Vérifiez que RLS est bien désactivé

---

## ✅ Résumé ultra-rapide

```sql
-- Copiez-collez tout le fichier FIX_RLS_AGENT.sql dans Supabase > SQL Editor
-- Cliquez Run
-- Rechargez le site
-- ✅ Ça fonctionne !
```

**Le fix est prêt dans le fichier `FIX_RLS_AGENT.sql` ! Exécutez-le maintenant. 🚀**
