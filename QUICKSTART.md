# ⚡ QuickStart - 5 minutes pour démarrer

## 🚀 Intégration Supabase en 3 étapes

### ✅ Étape 1 : Exécuter le SQL (2 minutes)

1. Ouvrez [Supabase](https://supabase.com) → SQL Editor
2. Copiez le contenu de **`supabase_admin_complete.sql`**
3. Cliquez **Run**

---

### ✅ Étape 2 : Créer votre agent (1 minute)

1. Allez dans **Authentication** > **Users**
2. Copiez votre **UUID**
3. Exécutez dans SQL Editor :

```sql
INSERT INTO agents (id, nom, email, role)
VALUES (
  'VOTRE_UUID'::UUID,
  'Votre Nom',
  'admin@tanaff.sn',
  'administrateur'
);
```

---

### ✅ Étape 3 : Configurer Storage (1 minute)

1. **Storage** → Vérifiez que `mairie-public` existe et est **public**
2. Créez un dossier **`photos`**

---

### 🎉 C'est tout !

Allez sur https://davysenghor.github.io/mairie/agent/login et testez :

- ⚙️ → Profil → Modifier informations ✅
- ⚙️ → Changer photo ✅
- ⚙️ → Changer mot de passe ✅
- ⚙️ → Préférences ✅
- 🔔 → Notifications ✅
- 🔍 → Recherche ✅

---

## 📚 Documentation complète

| Besoin | Fichier |
|--------|---------|
| Guide débutant | `INSTRUCTIONS_SUPABASE.md` |
| Doc technique | `GUIDE_COMPLET.md` |
| Vue d'ensemble | `README_SUPABASE.md` |
| Résumé | `RECAPITULATIF_COMPLET.md` |

---

## 🆘 Problème ?

1. Ouvrez la console (F12)
2. Exécutez `supabase_verification.sql` pour diagnostic
3. Consultez la section Dépannage dans `GUIDE_COMPLET.md`

---

## 🎯 Données de test (optionnel)

Pour ajouter des notifications de test :

1. Ouvrez `supabase_demo_data.sql`
2. Remplacez `VOTRE_UUID_ICI` par votre UUID
3. Exécutez dans SQL Editor

Cela crée :
- 6 notifications de test
- Triggers pour notifications automatiques
- Préférences par défaut

---

## ✅ Ce qui fonctionne maintenant

| Fonctionnalité | Avant | Maintenant |
|----------------|-------|------------|
| Profil | ❌ localStorage | ✅ Supabase |
| Photo | ❌ Base64 | ✅ Storage |
| Notifications | ❌ Simulées | ✅ BDD réelle |
| Préférences | ❌ localStorage | ✅ Supabase |
| Recherche | ❌ Menu | ✅ Toutes tables |
| Password | ❌ Simulé | ✅ Auth |

---

**C'est parti ! 🚀**
