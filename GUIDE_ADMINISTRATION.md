# Guide d'administration - Tableau de bord Agent

## 📋 Accès au tableau de bord

**URL:** `http://localhost:5173/admin`

Le tableau de bord permet aux agents de la mairie de gérer toutes les demandes de documents administratifs soumises en ligne par les citoyens.

---

## 🎯 Fonctionnalités principales

### 1. Vue d'ensemble des demandes
- **Statistiques en temps réel** par statut
- **Filtres** pour afficher uniquement certains types de demandes
- **Tableau complet** avec toutes les informations essentielles

### 2. Gestion des statuts

Chaque demande peut avoir l'un des statuts suivants :

| Statut | Description | Action requise |
|--------|-------------|----------------|
| 🟡 **En attente** | Demande reçue, pas encore traitée | Commencer le traitement |
| 🔵 **En cours** | Demande en cours de traitement | Continuer le traitement |
| 🟢 **Prêt** | Document prêt à être retiré | Informer le citoyen |
| 🟣 **Récupéré** | Document retiré par le citoyen | Archivage |
| 🔴 **Annulé** | Demande annulée | - |

**Pour changer le statut:**
- Cliquez sur le menu déroulant dans la colonne "Statut"
- Sélectionnez le nouveau statut
- Le changement est immédiat et une notification est envoyée au citoyen

---

### 3. Gestion des paiements

**Mode de paiement:** Espèces au retrait (paiement en ligne retiré du système)

**Workflow:**
1. Le citoyen soumet sa demande en ligne (sans payer)
2. L'agent traite la demande
3. Quand le document est prêt (statut "Prêt"), le citoyen vient à la mairie
4. Le citoyen paie en espèces au guichet
5. L'agent clique sur le bouton "À payer (X FCFA)" pour marquer comme payé
6. Le document est remis au citoyen
7. L'agent change le statut à "Récupéré"

**Tarifs par défaut:**
- Extrait de naissance: 500 FCFA
- Certificat de résidence: 1000 FCFA
- Attestation d'indigence: Gratuit
- Permis d'inhumer: 2000 FCFA
- Autres documents: Variable

---

### 4. Consultation des détails

**Pour voir les détails complets d'une demande:**
1. Cliquez sur "Voir détails" dans la dernière colonne
2. Une fenêtre s'ouvre avec:
   - Informations du demandeur (nom, téléphone, email, adresse)
   - Détails du document demandé
   - Filiation (si applicable)
   - Informations de paiement
   - Motif de la demande

---

## 🔄 Workflow complet d'une demande

### Étape 1: Nouvelle demande
```
Citoyen soumet demande → Statut: "En attente"
Notification SMS/Email envoyée au citoyen avec numéro de suivi
```

### Étape 2: Traitement
```
Agent voit la demande dans le tableau de bord
Agent change le statut → "En cours"
Agent prépare le document
```

### Étape 3: Document prêt
```
Agent change le statut → "Prêt"
Notification SMS/Email envoyée au citoyen
Citoyen informé qu'il peut venir retirer
```

### Étape 4: Retrait et paiement
```
Citoyen se présente à la mairie
Citoyen paie en espèces (montant affiché)
Agent clique sur "Marquer comme payé"
Agent remet le document
Agent change le statut → "Récupéré"
```

---

## 🎨 Interface utilisateur

### Filtres rapides
Boutons en haut de page pour filtrer par statut:
- **Toutes** - Affiche toutes les demandes
- **En attente** - Uniquement les nouvelles demandes
- **En cours** - Demandes en traitement
- **Prêt** - Documents prêts à retirer
- **Récupéré** - Demandes complétées
- **Annulé** - Demandes annulées

Le nombre de demandes pour chaque statut est affiché entre parenthèses.

### Tableau des demandes
Colonnes affichées:
1. **N° Suivi** - Numéro unique (ex: TAN-20240126-ABCD12)
2. **Demandeur** - Nom et téléphone
3. **Type de document** - Type demandé
4. **Date** - Date de la demande
5. **Statut** - Menu déroulant pour changer
6. **Paiement** - Statut et bouton pour marquer payé
7. **Actions** - Bouton "Voir détails"

---

## 💡 Bonnes pratiques

### Pour les agents

1. **Vérifier quotidiennement** les nouvelles demandes (statut "En attente")
2. **Traiter par ordre d'arrivée** (date la plus ancienne d'abord)
3. **Changer le statut immédiatement** quand le document est prêt
4. **Vérifier les pièces jointes** avant de traiter
5. **Confirmer le paiement** uniquement après réception des espèces
6. **Archiver** en changeant le statut à "Récupéré"

### Communication avec les citoyens

- **Automatique:** SMS et emails sont envoyés automatiquement à chaque changement de statut
- **Numéro de suivi:** Les citoyens peuvent suivre leur demande sur le site avec leur numéro
- **Délais:** Informer le citoyen du délai estimé si nécessaire

---

## 🔧 Dépannage

### Problème: Le tableau est vide
- **Solution:** Vérifier que le backend est lancé (`cd backend && npm run dev`)
- Vérifier la connexion à la base de données MySQL

### Problème: Impossible de changer le statut
- **Solution:** Vérifier les permissions de l'agent
- Vérifier la connexion API (ouvrir la console développeur)

### Problème: Paiement ne se confirme pas
- **Solution:** Vérifier que la demande est bien au statut "Prêt" ou "Récupéré"
- Rafraîchir la page

---

## 📞 Support technique

Pour toute question ou problème technique:
- **Email:** support@mairie-tanaff.sn
- **Téléphone:** +221 XX XXX XX XX

---

## 🚀 Prochaines fonctionnalités

Fonctionnalités prévues pour les prochaines versions:
- [ ] Export des demandes en Excel/PDF
- [ ] Statistiques avancées et graphiques
- [ ] Gestion multi-agents avec permissions
- [ ] Notifications push en temps réel
- [ ] Historique complet des actions
- [ ] Recherche avancée dans les demandes
- [ ] Intégration paiement mobile (Orange Money/Wave)

---

**Version:** 1.0  
**Dernière mise à jour:** Janvier 2024  
**Mairie de Tanaff** - Région de Sédhiou, Sénégal
