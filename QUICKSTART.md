# 🚀 Démarrage Rapide

## Installation et Lancement en 3 Minutes

### 1. Installation des Dépendances

```bash
npm install
```

### 2. Lancer l'Application en Développement

```bash
npm run dev
```

L'application sera disponible sur: **http://localhost:5173**

### 3. Build pour Production

```bash
npm run build
npm run preview
```

---

## 📱 Utilisation Immédiate

L'application est **prête à l'emploi** avec des données de démonstration:

### ✅ Projets Pré-chargés
- Forage Puits 1 - Cotonou (Complété)
- Forage Mini - Abomey (En cours)

### ✅ Équipes Pré-chargées
- Jean Dupont (Chef de projet)
- Marie Sow (Foreur)

### ✅ Équipements Pré-chargés
- Perceuse Hydraulique Pro
- Générateur 50 kVA

### ✅ Dépenses Pré-chargées
- Carburant (15,000 FCFA)
- Salaires équipe (50,000 FCFA)

---

## 🎯 Premier Pas: Créer un Nouveau Projet

1. **Ouvrir l'onglet "Projets"**
2. **Cliquer sur "Nouveau Projet"**
3. **Remplir le formulaire:**
   - Nom: "Forage Test"
   - Lieu: "Ma Ville"
   - Client: "Mon Client"
   - Profondeur: 50 m
   - Diamètre: 6 cm
   - Budget: 200,000 FCFA
4. **Cliquer "Enregistrer"**

Voilà! Votre premier projet est créé et apparaît dans le tableau.

---

## 📊 Explorer le Tableau de Bord

1. **Cliquer sur "Tableau de bord"** (premier onglet)
2. **Observer les statistiques:**
   - Nombre de projets
   - État des projets et équipements
   - Budgets et dépenses
   - Aperçu des projets récents

---

## 👥 Ajouter un Membre d'Équipe

1. **Aller à "Équipes"**
2. **Cliquer "Ajouter Membre"**
3. **Remplir les informations:**
   - Nom complet
   - Rôle (Chef de projet, Foreur, etc.)
   - Email
   - Téléphone
   - Projets assignés
4. **Enregistrer**

---

## 🔧 Enregistrer un Équipement

1. **Aller à "Équipements"**
2. **Cliquer "Ajouter Équipement"**
3. **Compléter le formulaire:**
   - Nom de l'équipement
   - Type (Perceuse, Générateur, etc.)
   - Statut (Disponible, En utilisation, etc.)
   - Date d'acquisition
   - Coût d'acquisition
   - Localisation actuelle
   - Projet assigné (optionnel)
4. **Enregistrer**

---

## 💸 Enregistrer une Dépense

1. **Aller à "Dépenses"**
2. **Cliquer "Ajouter Dépense"**
3. **Remplir les détails:**
   - Projet concerné
   - Description
   - Montant en FCFA
   - Catégorie (Salaires, Transport, etc.)
   - Date
4. **Enregistrer**

Les dépenses s'ajoutent automatiquement au projet et mettent à jour le budget utilisé.

---

## 🎨 Interface: Sections Principales

### En-tête (Header)
- Logo du GIE
- Titre de l'application

### Barre de Navigation
- Onglets pour naviguer entre les sections:
  - 📊 Tableau de bord
  - 🏗️ Projets
  - 👥 Équipes
  - 🔧 Équipements
  - 💸 Dépenses

### Contenu Principal
- Affichage de la section sélectionnée
- Boutons d'action (Ajouter, Modifier, Supprimer)
- Listes ou cartes des données

---

## 🔄 Modifier une Donnée

### Pour un Projet:
1. Cliquer le bouton "Modifier" sur la fiche
2. Modifier les champs nécessaires
3. Cliquer "Enregistrer"

### Pour une Équipe:
1. Cliquer "Modifier" sur la carte
2. Mettre à jour les informations
3. Cliquer "Enregistrer"

### Pour un Équipement:
1. Cliquer le bouton "Modifier" dans la ligne du tableau
2. Changer le statut, la localisation, etc.
3. Cliquer "Enregistrer"

---

## ❌ Supprimer une Donnée

1. **Cliquer le bouton "Supprimer"** sur l'élément
2. **Confirmer la suppression** dans le dialogue
3. **L'élément est supprimé**

⚠️ **Attention**: Les suppressions sont permanentes!

---

## 📈 Analyser les Données

### Budget par Projet
- **Tableau de bord**: Voir les budgets totaux
- **Onglet Projets**: Voir la progression budgétaire de chaque projet
- **Onglet Dépenses**: Analyser les dépenses par projet

### Statuts des Équipements
- **Tableau de bord**: Voir combien d'équipements sont dans chaque état
- **Onglet Équipements**: Lister tous les équipements avec leur statut

### Répartition des Dépenses
- **Onglet Dépenses**: Voir les dépenses par catégorie et par projet

---

## 🌐 Déploiement en Ligne

### Option Rapide (Gratuite): Netlify

1. Pousser le code sur GitHub
2. Aller sur [netlify.com](https://netlify.com)
3. Cliquer "New site from Git"
4. Sélectionner votre repository
5. Configurer:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Cliquer "Deploy"

✅ Votre application est en ligne!

Pour plus de détails: Voir `DEPLOYMENT.md`

---

## 💾 Conservation des Données

**Actuellement**: Les données sont stockées en mémoire et disparaissent au rechargement.

Pour persister les données:
1. Utiliser `localStorage` (données navigateur)
2. Intégrer un backend Django avec MySQL (voir `DJANGO_SETUP.md`)
3. Utiliser une base de données cloud (Firebase, etc.)

---

## 📚 Documentation Complète

- **README.md**: Vue d'ensemble du projet
- **FEATURES.md**: Toutes les fonctionnalités détaillées
- **DJANGO_SETUP.md**: Configuration Django + MySQL
- **DEPLOYMENT.md**: Guide de déploiement en production
- **QUICKSTART.md**: Ce fichier (démarrage rapide)

---

## 🐛 Troubleshooting

### L'application ne démarre pas
```bash
# Réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Les styles ne s'affichent pas correctement
```bash
# Reconstruire les styles Tailwind
npm run build
```

### Les données disparaissent au rechargement
✅ C'est normal! Les données sont en mémoire. Voir "Conservation des Données" ci-dessus.

---

## 💡 Conseils d'Utilisation

### ✅ À Faire
- Mettre à jour régulièrement le statut des projets
- Enregistrer les dépenses rapidement (le même jour)
- Consulter le tableau de bord régulièrement
- Assigner les équipements correctement aux projets

### ❌ À Éviter
- Laisser des projets sans dépenses enregistrées
- Oublier de marquer les équipements comme maintenus
- Ne pas mettre à jour le statut des projets
- Perdre les données en ne sauvegardant pas (utiliser Django)

---

## 🎓 Cas d'Usage Exemple

### Semaine Type:

**Lundi - Lancement Nouveau Projet**
1. Créer un nouveau projet "Forage Ouémé"
2. Assigner Jean Dupont comme chef de projet
3. Réserver la perceuse principale

**Mercredi - Suivi des Dépenses**
1. Enregistrer les salaires de l'équipe (75,000 FCFA)
2. Enregistrer le carburant (20,000 FCFA)
3. Vérifier le budget restant

**Vendredi - Analyse**
1. Consulter le tableau de bord
2. Voir l'état des 4 projets en cours
3. Analyser les dépenses totales

---

## 🚀 Prochaines Étapes

1. **Installation**: `npm install` ✅
2. **Lancement**: `npm run dev` ✅
3. **Exploration**: Parcourir tous les onglets
4. **Création**: Ajouter vos propres données
5. **Sauvegarde**: Mettre en place une base de données (Django)
6. **Déploiement**: Publier en ligne (Netlify)

---

## 📞 Support

Pour plus d'informations:
- Consultez les autres fichiers de documentation
- Explorez le code source dans `src/`
- Référez-vous aux comentaires dans les fichiers

---

**Bonne utilisation! 🎉**

Pour des questions ou améliorations, n'hésitez pas à contribuer!

**Version**: 1.0.0  
**Date**: 2024
