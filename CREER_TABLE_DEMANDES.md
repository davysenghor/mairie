# ⚡ Créer la table DEMANDES dans Supabase

## 🎯 Solution rapide (2 minutes)

### Étape 1 : Ouvrir SQL Editor
1. Allez sur https://supabase.com
2. Ouvrez votre projet
3. Cliquez **SQL Editor** (menu gauche)

### Étape 2 : Exécuter le script
1. Ouvrez le fichier **`create_demandes_table.sql`**
2. **Copiez TOUT le contenu**
3. Collez dans SQL Editor
4. Cliquez **Run** (ou Ctrl+Enter)

### Étape 3 : Vérifier
Vous devriez voir :
```
✅ Table demandes créée avec succès
✅ Demandes de test créées
=== TABLE DEMANDES CONFIGURÉE ===
```

---

## 📋 Ce que le script fait

### 1. Crée la table `demandes`
```sql
CREATE TABLE demandes (
  id UUID PRIMARY KEY,
  numero_suivi TEXT UNIQUE NOT NULL,
  type_document TEXT NOT NULL,
  nom_complet TEXT NOT NULL,
  telephone TEXT NOT NULL,
  statut TEXT DEFAULT 'en_attente',
  ...
);
```

### 2. Crée les index pour performances
- Index sur `telephone` (recherche par téléphone)
- Index sur `numero_suivi` (suivi de demande)
- Index sur `statut` (filtrage par statut)
- Index sur `created_at` (tri par date)

### 3. Désactive RLS et accorde permissions
```sql
ALTER TABLE demandes DISABLE ROW LEVEL SECURITY;
GRANT ALL ON demandes TO anon, authenticated;
```

### 4. Crée un trigger pour `updated_at`
Met à jour automatiquement la date de modification.

### 5. Crée 3 demandes de test
- 1 demande en attente
- 1 demande en traitement
- 1 demande prête

---

## 🔍 Structure de la table

| Colonne | Type | Description |
|---------|------|-------------|
| `id` | UUID | ID unique (auto-généré) |
| `numero_suivi` | TEXT | Numéro de suivi (ex: TAN-20241210-001) |
| `type_document` | TEXT | Type de document demandé |
| `nom_complet` | TEXT | Nom du demandeur |
| `date_naissance` | DATE | Date de naissance |
| `lieu_naissance` | TEXT | Lieu de naissance |
| `nom_pere` | TEXT | Nom du père |
| `nom_mere` | TEXT | Nom de la mère |
| `adresse` | TEXT | Adresse |
| `telephone` | TEXT | Téléphone (obligatoire) |
| `email` | TEXT | Email |
| `statut` | TEXT | Statut (en_attente, en_traitement, pret, livre, annule) |
| `motif` | TEXT | Motif de la demande |
| `piece_identite` | TEXT | Pièce d'identité (URL) |
| `created_at` | TIMESTAMP | Date de création |
| `updated_at` | TIMESTAMP | Date de modification |

---

## ✅ Après l'exécution

### Dans Supabase
1. Allez dans **Table Editor**
2. Vous verrez la table **`demandes`**
3. Elle contient 3 demandes de test

### Sur le site
1. Allez sur https://davysenghor.github.io/mairie/agent/login
2. Connectez-vous
3. Cliquez **Demandes**
4. Vous verrez les 3 demandes de test ! ✅

---

## 🧪 Test des fonctionnalités

### Voir les demandes
```
Dashboard > Demandes
✅ Liste des 3 demandes
✅ Filtrer par statut
✅ Voir les détails
```

### Changer le statut
```
Cliquez sur une demande
Changez le statut (dropdown)
✅ Mise à jour dans Supabase
✅ Affichage instantané
```

---

## 📊 États possibles

| Statut | Description | Couleur |
|--------|-------------|---------|
| `en_attente` | Demande reçue, pas encore traitée | 🟡 Jaune |
| `en_traitement` | Demande en cours de traitement | 🔵 Bleu |
| `pret` | Document prêt à récupérer | 🟢 Vert |
| `livre` | Document récupéré | 🟣 Violet |
| `annule` | Demande annulée | 🔴 Rouge |

---

## 🔄 Workflow typique

```
1. Citoyen fait une demande sur le site
   ↓
2. Demande créée avec statut "en_attente"
   ↓
3. Admin voit la demande dans le dashboard
   ↓
4. Admin change le statut en "en_traitement"
   ↓
5. Document préparé → statut "pret"
   ↓
6. Citoyen récupère → statut "livre"
```

---

## 🆘 Si vous avez déjà des demandes dans localStorage

Les demandes stockées dans localStorage ne seront pas automatiquement transférées vers Supabase.

**Pour migrer manuellement :**

1. Ouvrez la console (F12)
2. Exécutez :
```javascript
const demandes = JSON.parse(localStorage.getItem('demandes') || '[]');
console.log('Demandes localStorage:', demandes);
// Copiez les données et insérez-les manuellement dans Supabase
```

Ou continuez avec les nouvelles demandes dans Supabase uniquement.

---

## 📝 Ajouter une demande manuellement

Dans SQL Editor :
```sql
INSERT INTO demandes (numero_suivi, type_document, nom_complet, telephone, statut)
VALUES (
  'TAN-20241210-004',
  'Acte de naissance',
  'Votre Nom',
  '+221771234567',
  'en_attente'
);
```

---

## 🔐 Sécurité

**RLS désactivé** pour simplifier le développement.

**En production, vous devriez :**
```sql
-- Réactiver RLS
ALTER TABLE demandes ENABLE ROW LEVEL SECURITY;

-- Policy : admins voient toutes les demandes
CREATE POLICY "Admins can view all" ON demandes
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM agents 
      WHERE agents.id = auth.uid() 
      AND agents.role = 'administrateur'
    )
  );

-- Policy : admins peuvent modifier
CREATE POLICY "Admins can update" ON demandes
  FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM agents 
      WHERE agents.id = auth.uid() 
      AND agents.role = 'administrateur'
    )
  );
```

---

## ✅ Checklist

- [ ] Ouvrir Supabase > SQL Editor
- [ ] Copier `create_demandes_table.sql`
- [ ] Exécuter (Run)
- [ ] Vérifier message "✅ Table créée"
- [ ] Aller dans Table Editor
- [ ] Voir la table `demandes`
- [ ] Voir les 3 demandes de test
- [ ] Tester sur le site
- [ ] Vérifier que les demandes s'affichent
- [ ] Tester le changement de statut

---

## 🎉 Résultat

**Après l'exécution du script :**

✅ Table `demandes` créée  
✅ 3 demandes de test ajoutées  
✅ Dashboard affiche les demandes  
✅ Changement de statut fonctionne  
✅ Tout stocké dans Supabase  
✅ Plus d'erreur "Erreur lors du chargement"  

---

**Exécutez `create_demandes_table.sql` maintenant et tout fonctionnera ! 🚀**
