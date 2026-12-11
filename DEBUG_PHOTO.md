# 🐛 Debug : Erreur Upload Photo

## ❌ Erreur rencontrée
```
Erreur lors de l'upload de la photo: Cannot coerce the result to a single JSON object
```

## ✅ Problème résolu !

Cette erreur survenait quand :
1. L'utilisateur n'existe pas dans la table `agents`
2. La fonction essayait de faire `.single()` sur un résultat vide

**Fix appliqué :**
- Retrait de `.single()` dans `updateAgentProfile()`
- Retrait de l'appel `updateAgentProfile()` dans `uploadAgentPhoto()`
- Upload direct avec UPDATE simple

---

## 🔍 Diagnostic : Vérifier votre configuration

### Étape 1 : Vérifier que vous avez un agent dans la table

Exécutez dans **Supabase > SQL Editor** :

```sql
-- Vérifier votre UUID utilisateur
SELECT auth.uid() as my_uuid;

-- Vérifier si vous existez dans agents
SELECT * FROM agents WHERE id = auth.uid();
```

**Résultats possibles :**

#### ✅ Si vous voyez une ligne
```
id                  | nom         | email           | role
abc-123-def-456     | Votre Nom   | admin@tanaff.sn | administrateur
```
👍 **Vous êtes bon !** L'upload devrait fonctionner.

#### ❌ Si vous ne voyez RIEN
```
(0 rows)
```
👎 **Vous n'existez pas dans agents !** Créez votre agent (voir ci-dessous).

---

## 🛠️ Solution : Créer votre agent

### Option 1 : Avec votre UUID Supabase Auth

Si vous utilisez Supabase Auth pour la connexion :

```sql
-- 1. Récupérer votre UUID
SELECT auth.uid() as my_uuid;
-- Copiez le résultat (ex: abc-123-def-456)

-- 2. Créer votre agent
INSERT INTO agents (id, nom, email, role)
VALUES (
  auth.uid(), -- Utilise automatiquement votre UUID
  'Votre Nom Complet',
  'admin@tanaff.sn',
  'administrateur'
)
ON CONFLICT (id) DO NOTHING;
```

### Option 2 : Avec un UUID manuel

Si vous connaissez votre UUID :

```sql
INSERT INTO agents (id, nom, email, role)
VALUES (
  'VOTRE_UUID_ICI'::UUID,
  'Votre Nom Complet',
  'admin@tanaff.sn',
  'administrateur'
)
ON CONFLICT (id) DO NOTHING;
```

**Remplacez :**
- `VOTRE_UUID_ICI` par votre UUID (voir Authentication > Users)
- `Votre Nom Complet` par votre nom
- `admin@tanaff.sn` par votre email

---

## 🔄 Après création de l'agent

### 1. Vérifier la création
```sql
SELECT * FROM agents WHERE email = 'admin@tanaff.sn';
```

Vous devriez voir votre agent.

### 2. Tester l'upload photo
1. Allez sur https://davysenghor.github.io/mairie/agent/login
2. Connectez-vous
3. Cliquez ⚙️ → Changer ma photo
4. Choisissez une image
5. Cliquez **Enregistrer**

✅ **Ça devrait fonctionner maintenant !**

---

## 🗂️ Vérifier le Storage

### Étape 1 : Vérifier que le bucket existe

Dans **Supabase > Storage** :
- Bucket `mairie-public` existe ? ✅
- Il est **public** ? ✅
- Dossier `photos` existe ? ✅

### Étape 2 : Créer le bucket si nécessaire

```sql
-- Créer le bucket (si pas déjà fait via UI)
INSERT INTO storage.buckets (id, name, public)
VALUES ('mairie-public', 'mairie-public', true)
ON CONFLICT (id) DO NOTHING;
```

### Étape 3 : Vérifier les permissions

```sql
-- Autoriser l'upload pour tous (anon et authenticated)
INSERT INTO storage.policies (name, bucket_id, definition, type, command)
VALUES (
  'Allow public uploads',
  'mairie-public',
  '(true)',
  'permissive',
  'INSERT'
)
ON CONFLICT DO NOTHING;

-- Autoriser la lecture publique
INSERT INTO storage.policies (name, bucket_id, definition, type, command)
VALUES (
  'Allow public read',
  'mairie-public',
  '(true)',
  'permissive',
  'SELECT'
)
ON CONFLICT DO NOTHING;
```

---

## 🧪 Test manuel de l'upload

Exécutez ce script dans la console navigateur (F12) :

```javascript
// Test 1 : Vérifier que supabase est configuré
console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL);
console.log('Supabase configuré:', window.supabase ? 'Oui' : 'Non');

// Test 2 : Vérifier l'utilisateur connecté
const user = await window.supabase.auth.getUser();
console.log('User ID:', user.data.user?.id);

// Test 3 : Vérifier l'agent dans la table
const { data: agent } = await window.supabase
  .from('agents')
  .select('*')
  .eq('id', user.data.user?.id)
  .single();
console.log('Agent:', agent);

// Test 4 : Vérifier le bucket
const { data: buckets } = await window.supabase.storage.listBuckets();
console.log('Buckets:', buckets);
```

---

## 📝 Logs utiles

Après l'upload, vérifiez dans la console :

### ✅ Succès
```
Photo uploadée vers: photos/abc-123-1234567890.jpg
URL publique: https://xxx.supabase.co/storage/v1/object/public/mairie-public/photos/abc-123-1234567890.jpg
Photo mise à jour avec succès !
```

### ⚠️ Warning (non bloquant)
```
Photo uploadée mais profil non mis à jour. Créez votre agent dans la table agents.
```
→ La photo est quand même uploadée, mais pas liée à votre profil. Créez votre agent.

### ❌ Erreur Storage
```
Error: Bucket not found
```
→ Créez le bucket `mairie-public`

### ❌ Erreur Permission
```
Error: new row violates row-level security policy
```
→ Désactivez RLS ou configurez les policies

---

## 🔒 Si RLS est activé

```sql
-- Désactiver RLS (développement)
ALTER TABLE agents DISABLE ROW LEVEL SECURITY;
ALTER TABLE storage.objects DISABLE ROW LEVEL SECURITY;

-- OU configurer les policies (production)
CREATE POLICY "Users can update own profile" ON agents
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can upload photos" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'mairie-public');
```

---

## 📊 Checklist complète

- [ ] SQL exécuté (`supabase_admin_complete.sql`)
- [ ] Agent créé dans table `agents`
- [ ] UUID correct (depuis Supabase Auth)
- [ ] Bucket `mairie-public` existe
- [ ] Bucket est **public**
- [ ] Dossier `photos` existe
- [ ] RLS désactivé OU policies configurées
- [ ] Variables env configurées :
  - [ ] `VITE_SUPABASE_URL`
  - [ ] `VITE_SUPABASE_ANON_KEY`

---

## 🎯 Résumé

**Problème principal :** Pas d'agent dans la table `agents`

**Solution :**
```sql
INSERT INTO agents (id, nom, email, role)
VALUES (
  auth.uid(),
  'Votre Nom',
  'admin@tanaff.sn',
  'administrateur'
);
```

**Après ça, l'upload devrait fonctionner ! ✅**

---

## 📞 Toujours bloqué ?

1. Vérifiez la console navigateur (F12)
2. Exécutez `supabase_verification.sql`
3. Vérifiez Supabase > Logs pour voir les erreurs
4. Assurez-vous que le build est déployé (GitHub Pages)

Le fix a été déployé sur : https://davysenghor.github.io/mairie 🚀
