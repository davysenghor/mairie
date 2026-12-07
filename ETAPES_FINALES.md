# ✅ Étapes finales pour compléter le déploiement

## 📦 Ce qui a été fait automatiquement

✅ Code modifié et commité sur GitHub
✅ Poussé vers le dépôt distant (origin/main)
✅ GitHub Actions va déployer automatiquement sur GitHub Pages

## ⏳ En cours...

Le déploiement automatique est en cours via GitHub Actions. Pour suivre la progression :

1. Allez sur : https://github.com/davysenghor/mairie/actions
2. Cherchez le workflow "Déploiement sur GitHub Pages"
3. Cliquez sur le dernier build (commit: "fix: correction erreur permission denied...")
4. Attendez que les deux jobs soient verts ✅ (environ 2-3 minutes)

## 🔧 Action REQUISE : Configurer Supabase

**IMPORTANT** : Le site sera déployé mais les corrections ne fonctionneront pas tant que vous n'aurez pas exécuté le script SQL dans Supabase.

### Étape 1 : Vérifier les variables d'environnement GitHub

1. Allez sur : https://github.com/davysenghor/mairie/settings/variables/actions
2. Vérifiez que ces variables existent :
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Si elles n'existent pas, créez-les avec vos informations Supabase

### Étape 2 : Exécuter le script SQL dans Supabase

**C'est l'étape CRITIQUE pour corriger l'erreur de permission !**

1. **Ouvrir Supabase Dashboard**
   - URL : https://app.supabase.com
   - Connectez-vous et sélectionnez votre projet

2. **Aller dans SQL Editor**
   - Menu de gauche → SQL Editor
   - Cliquez sur "New query"

3. **Copier le script SQL**
   - Ouvrez le fichier `supabase-fix-policies.sql` dans votre projet
   - Copiez TOUT le contenu (Ctrl+A, Ctrl+C)

4. **Exécuter le script**
   - Collez dans l'éditeur SQL de Supabase
   - Cliquez sur "Run" (ou Ctrl+Enter)
   - Vous devriez voir : "Success. No rows returned"

5. **Vérifier que ça a fonctionné**
   ```sql
   -- Copiez et exécutez cette requête pour vérifier
   SELECT tablename, policyname, roles
   FROM pg_policies
   WHERE tablename IN ('actualites', 'agenda', 'documents')
   ORDER BY tablename, policyname;
   ```
   
   Vous devriez voir environ 15 politiques (5 par table).

## 🧪 Tester le déploiement

Une fois GitHub Actions terminé ET le script SQL exécuté :

### Test 1 : Site public
- Allez sur : https://davysenghor.github.io/mairie/
- Vérifiez que le site se charge
- Vérifiez que les actualités s'affichent

### Test 2 : Connexion admin
- Allez sur : https://davysenghor.github.io/mairie/#/admin
- Connectez-vous avec vos identifiants Supabase
- Vérifiez la redirection vers le dashboard

### Test 3 : Gestion des actualités (LE TEST PRINCIPAL)
- Allez sur : https://davysenghor.github.io/mairie/#/admin/actualites
- **AVANT le script SQL** : Vous verrez l'erreur "permission denied"
- **APRÈS le script SQL** : Vous verrez la liste des actualités
- Essayez de créer une nouvelle actualité
- Essayez de modifier une actualité existante
- Essayez de supprimer une actualité

### Test 4 : Autres pages admin
- Agenda : https://davysenghor.github.io/mairie/#/admin/agenda
- Documents : https://davysenghor.github.io/mairie/#/admin/documents
- Tout devrait fonctionner sans erreur de permission

## ❌ Si ça ne marche toujours pas

### Problème : "permission denied" persiste

**Solution 1 : Vérifier que vous êtes connecté**
```javascript
// Dans la console du navigateur (F12)
await supabase.auth.getSession()
// Devrait retourner un objet session, pas null
```

**Solution 2 : Vider le cache**
- Ctrl + Shift + R (rafraîchissement forcé)
- Ou : Outils de développement → Application → Clear storage

**Solution 3 : Vérifier les politiques**
```sql
-- Dans Supabase SQL Editor
SELECT * FROM pg_policies WHERE tablename = 'actualites';
-- Doit montrer 5 politiques
```

**Solution 4 : Logs Supabase**
- Dashboard Supabase → Logs → API Logs
- Cherchez les erreurs 403 ou "policy"

### Problème : Variables d'environnement manquantes

Si le build GitHub Actions échoue :
1. Allez dans Settings → Secrets and variables → Actions → Variables
2. Ajoutez `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`
3. Re-déclenchez le déploiement : Actions → Re-run failed jobs

## 📋 Checklist finale

Cochez au fur et à mesure :

- [ ] GitHub Actions a terminé avec succès (statut vert)
- [ ] Script SQL exécuté dans Supabase sans erreur
- [ ] Variables d'environnement configurées sur GitHub
- [ ] Site public accessible et fonctionne
- [ ] Connexion admin fonctionne
- [ ] Page admin/actualites se charge sans "permission denied"
- [ ] Peut créer une actualité
- [ ] Peut modifier une actualité
- [ ] Peut supprimer une actualité
- [ ] Agenda admin fonctionne
- [ ] Documents admin fonctionne

## 🎉 Succès !

Une fois toutes les cases cochées, votre site est correctement déployé avec la correction de l'erreur de permission !

## 📞 Support

En cas de problème persistant :
- Consultez `README_PERMISSION_FIX.md` pour des détails
- Consultez `SUPABASE_TROUBLESHOOTING.md` pour le dépannage
- Vérifiez les logs GitHub Actions
- Vérifiez les logs Supabase

---

**Prochaine étape** : Exécuter le script SQL dans Supabase ! 🚀
