# 🔍 Debug Authentification - Étapes à suivre

## Problème identifié

Vous avez des erreurs **403** sur les requêtes Supabase, ce qui signifie que vous n'êtes **PAS authentifié** ou que la session n'est pas correctement envoyée.

## ✅ Étapes de résolution OBLIGATOIRES

### 1. Vérifier si vous êtes sur la bonne page de connexion

**URL correcte de connexion :**
👉 https://davysenghor.github.io/mairie/#/admin

**PAS :**
- ❌ https://davysenghor.github.io/mairie/admin (sans #)
- ❌ https://davysenghor.github.io/mairie/#/admin/actualites (directement)

### 2. Se connecter avec un compte Supabase valide

**Important :** Vous devez vous connecter avec un email/mot de passe créé dans **Supabase Auth**, PAS dans la table `agents`.

#### Comment créer un utilisateur Supabase :

**Option A : Via le Dashboard Supabase**
1. Allez dans **Authentication** → **Users**
2. Cliquez sur **Add user** → **Create new user**
3. Entrez un email et un mot de passe
4. Cliquez sur **Create user**
5. **Confirmez l'email** (désactivez la confirmation si nécessaire)

**Option B : Via SQL**
```sql
-- Créer un utilisateur de test
-- Remplacez par votre email et mot de passe
INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at
)
VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'admin@tanaff.sn',
  crypt('admin123', gen_salt('bf')),
  now(),
  now(),
  now()
);
```

**OU plus simple (recommandé) :**
1. Allez sur votre Dashboard Supabase
2. **Authentication** → **Configuration** → **Email Auth**
3. Désactivez **"Confirm email"** temporairement
4. Utilisez le formulaire de connexion de votre site

### 3. Test dans la console du navigateur

Après vous être connecté, ouvrez la console (F12) et tapez :

```javascript
// Test 1 : Vérifier la session
const { data } = await supabase.auth.getSession()
console.log("Session:", data.session)
console.log("User:", data.session?.user?.email)
```

**Résultat attendu :**
```javascript
Session: {
  access_token: "ey...",
  user: {
    id: "...",
    email: "admin@tanaff.sn",
    ...
  }
}
User: "admin@tanaff.sn"
```

**Si session est null :**
❌ Vous n'êtes PAS connecté → Reconnectez-vous

### 4. Test d'accès direct à la base

Une fois connecté, testez l'accès à la table :

```javascript
// Test 2 : Tester l'accès à actualites
const { data, error } = await supabase
  .from('actualites')
  .select('*')
  .limit(5)

console.log("Données:", data)
console.log("Erreur:", error)
```

**Résultat attendu :**
- `data` contient un tableau d'actualités
- `error` est `null`

**Si vous avez une erreur 403 :**
```javascript
// Erreur: { code: "42501", message: "permission denied for table actualites" }
```
→ Le problème vient des politiques Supabase

### 5. Vérifier les politiques Supabase

Dans Supabase SQL Editor :

```sql
-- Vérifier les politiques actuelles
SELECT 
  schemaname,
  tablename,
  policyname,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE tablename = 'actualites'
ORDER BY policyname;
```

**Vous devriez voir :**
```
anon_read_visible_actualites | {anon} | SELECT
auth_read_all_actualites | {authenticated} | SELECT
auth_insert_actualites | {authenticated} | INSERT
auth_update_actualites | {authenticated} | UPDATE
auth_delete_actualites | {authenticated} | DELETE
```

**Si vous ne voyez RIEN ou des politiques différentes**, exécutez ce script :

```sql
-- NETTOYER et RECRÉER les politiques
DROP POLICY IF EXISTS "anon_read_visible_actualites" ON public.actualites;
DROP POLICY IF EXISTS "auth_read_all_actualites" ON public.actualites;
DROP POLICY IF EXISTS "auth_insert_actualites" ON public.actualites;
DROP POLICY IF EXISTS "auth_update_actualites" ON public.actualites;
DROP POLICY IF EXISTS "auth_delete_actualites" ON public.actualites;
DROP POLICY IF EXISTS "Lecture publique actualites visibles" ON public.actualites;
DROP POLICY IF EXISTS "Admin acces complet actualites" ON public.actualites;
DROP POLICY IF EXISTS "Public read access for visible actualites" ON public.actualites;
DROP POLICY IF EXISTS "Full access for authenticated users - actualites" ON public.actualites;
DROP POLICY IF EXISTS "enable_all_for_authenticated_users" ON public.actualites;
DROP POLICY IF EXISTS "enable_read_for_anon_visible" ON public.actualites;

-- Politique simple et permissive pour authenticated
CREATE POLICY "authenticated_all_access"
ON public.actualites
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Lecture publique pour anon
CREATE POLICY "anon_read_visible"
ON public.actualites
FOR SELECT
TO anon
USING (visible = true);

-- S'assurer que RLS est activé
ALTER TABLE public.actualites ENABLE ROW LEVEL SECURITY;

-- Répéter pour AGENDA
DROP POLICY IF EXISTS "anon_read_visible_agenda" ON public.agenda;
DROP POLICY IF EXISTS "auth_read_all_agenda" ON public.agenda;
DROP POLICY IF EXISTS "auth_insert_agenda" ON public.agenda;
DROP POLICY IF EXISTS "auth_update_agenda" ON public.agenda;
DROP POLICY IF EXISTS "auth_delete_agenda" ON public.agenda;
DROP POLICY IF EXISTS "enable_all_for_authenticated_users" ON public.agenda;
DROP POLICY IF EXISTS "enable_read_for_anon_visible" ON public.agenda;

CREATE POLICY "authenticated_all_access"
ON public.agenda
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "anon_read_visible"
ON public.agenda
FOR SELECT
TO anon
USING (visible = true);

ALTER TABLE public.agenda ENABLE ROW LEVEL SECURITY;

-- Répéter pour DOCUMENTS
DROP POLICY IF EXISTS "anon_read_visible_documents" ON public.documents;
DROP POLICY IF EXISTS "auth_read_all_documents" ON public.documents;
DROP POLICY IF EXISTS "auth_insert_documents" ON public.documents;
DROP POLICY IF EXISTS "auth_update_documents" ON public.documents;
DROP POLICY IF EXISTS "auth_delete_documents" ON public.documents;
DROP POLICY IF EXISTS "enable_all_for_authenticated_users" ON public.documents;
DROP POLICY IF EXISTS "enable_read_for_anon_visible" ON public.documents;

CREATE POLICY "authenticated_all_access"
ON public.documents
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "anon_read_visible"
ON public.documents
FOR SELECT
TO anon
USING (visible = true);

ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
```

### 6. Après avoir exécuté le script SQL

1. Dans la console du navigateur :
```javascript
localStorage.clear()
location.href = "https://davysenghor.github.io/mairie/#/admin"
```

2. Reconnectez-vous avec votre compte Supabase

3. Allez sur : https://davysenghor.github.io/mairie/#/admin/actualites

## 🎯 Checklist de vérification

Cochez au fur et à mesure :

- [ ] Je suis sur l'URL avec `#` : https://davysenghor.github.io/mairie/#/admin
- [ ] J'ai créé un utilisateur dans Supabase Authentication
- [ ] J'ai exécuté le script SQL de nettoyage des politiques
- [ ] Je vois 2 politiques par table dans `pg_policies`
- [ ] J'ai vidé le localStorage et rechargé la page
- [ ] Je me suis reconnecté avec mon compte Supabase
- [ ] `supabase.auth.getSession()` retourne une session valide (pas null)
- [ ] Le test `supabase.from('actualites').select('*')` fonctionne dans la console
- [ ] La page admin/actualites se charge sans erreur 403

## 📸 Si ça ne marche toujours pas

Envoyez-moi :

1. **Capture d'écran** de la console avec le résultat de :
   ```javascript
   await supabase.auth.getSession()
   ```

2. **Capture d'écran** du résultat de la requête SQL :
   ```sql
   SELECT policyname, roles FROM pg_policies WHERE tablename = 'actualites';
   ```

3. **Capture d'écran** de Supabase Dashboard → Authentication → Users (montrez qu'il y a au moins 1 utilisateur)

4. **L'URL exacte** que vous utilisez

5. **Le message d'erreur exact** dans la console

---

**Le problème vient à 99% du fait que vous n'êtes pas authentifié avec un compte Supabase Auth valide !** 🎯
