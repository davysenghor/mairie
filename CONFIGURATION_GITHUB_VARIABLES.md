# 🔧 Configuration des variables GitHub

## ✅ Ce que vous devez faire MAINTENANT

### Étape 1 : Allez sur GitHub

Ouvrez ce lien dans votre navigateur :
👉 **https://github.com/davysenghor/mairie/settings/variables/actions**

### Étape 2 : Vérifiez si les variables existent

Vous devriez voir 2 variables :
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Étape 3 : Modifiez ou créez les variables

#### Si elles existent déjà :

1. Cliquez sur le crayon ✏️ à côté de `VITE_SUPABASE_URL`
2. Remplacez la valeur par : `https://xjrnodkztaggdetcfhqs.supabase.co`
3. Cliquez sur **Update variable**

4. Cliquez sur le crayon ✏️ à côté de `VITE_SUPABASE_ANON_KEY`
5. Remplacez la valeur par : `sb_publishable_TjuQwtyQ9OWUNvE63gQVUQ_64NC06Sq`
6. Cliquez sur **Update variable**

#### Si elles n'existent PAS :

1. Cliquez sur **New repository variable**
2. Name : `VITE_SUPABASE_URL`
3. Value : `https://xjrnodkztaggdetcfhqs.supabase.co`
4. Cliquez sur **Add variable**

5. Cliquez à nouveau sur **New repository variable**
6. Name : `VITE_SUPABASE_ANON_KEY`
7. Value : `sb_publishable_TjuQwtyQ9OWUNvE63gQVUQ_64NC06Sq`
8. Cliquez sur **Add variable**

### Étape 4 : Re-déployer

Une fois les variables configurées, il faut re-déployer le site :

**Option A : Push automatique (je le fais)**
- Je vais pousser un petit changement pour déclencher le déploiement

**Option B : Manuel**
1. Allez sur : https://github.com/davysenghor/mairie/actions
2. Cliquez sur le workflow "Déploiement sur GitHub Pages"
3. Cliquez sur "Run workflow"
4. Cliquez sur le bouton vert "Run workflow"

### Étape 5 : Attendez le déploiement

1. Allez sur : https://github.com/davysenghor/mairie/actions
2. Attendez que le workflow soit vert ✅ (environ 2-3 minutes)

### Étape 6 : Testez !

Allez sur : **https://davysenghor.github.io/mairie/#/admin/actualites**

Essayez d'ajouter une actualité. Ça devrait fonctionner ! 🎉

---

## 🎯 Résumé des valeurs à configurer

```
VITE_SUPABASE_URL = https://xjrnodkztaggdetcfhqs.supabase.co
VITE_SUPABASE_ANON_KEY = sb_publishable_TjuQwtyQ9OWUNvE63gQVUQ_64NC06Sq
```

---

## ✅ Après configuration

Une fois les variables GitHub configurées et le déploiement terminé :

✅ Le site public fonctionnera
✅ Vous pourrez ajouter/modifier/supprimer des actualités
✅ Les données seront synchronisées sur tous les appareils
✅ Visible par tous les visiteurs

---

**Configurez les variables maintenant et dites-moi quand c'est fait !** 🚀
