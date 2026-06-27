# Gestion GIE - Mini Forages 💧

[![Build Status](https://github.com/dakarecho/gie-forage/actions/workflows/deploy.yml/badge.svg)](https://github.com/dakarecho/gie-forage/actions)
[![Netlify Status](https://api.netlify.com/api/v1/badges/YOUR_SITE_ID/deploy-status)](https://app.netlify.com/sites/gie-forage/deploys)
![Version](https://img.shields.io/badge/version-1.2.0-blue)
![React](https://img.shields.io/badge/React-19.2-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6)
![License](https://img.shields.io/badge/license-MIT-green)

> **Système ERP complet pour GIE spécialisé dans les mini forages**  
> **Repository**: https://github.com/dakarecho/gie-forage.git  
> **Démo Live**: https://gie-forage.netlify.app *(après déploiement)*

Une application web complète de gestion opérationnelle, commerciale et comptable pour un Groupement d'Intérêt Économique (GIE) spécialisé dans la création de mini forages.

## 🎯 Fonctionnalités

### 1. **Gestion des Projets**
- Créer, modifier et supprimer des projets de forage
- Suivre le statut des projets (Planification, En cours, Complété, En attente)
- Gérer le budget et les dépenses de chaque projet
- Enregistrer les spécifications techniques (profondeur, diamètre)
- Assigner des clients et des descriptions détaillées

### 2. **Gestion des Équipes**
- Ajouter et gérer les membres de l'équipe
- Définir les rôles (Chef de projet, Foreur, Technicien, etc.)
- Contacts (email, téléphone)
- Assigner les membres aux projets

### 3. **Gestion des Équipements**
- Inventaire complet des équipements
- Suivi du statut (Disponible, En utilisation, En maintenance, Endommagé)
- Historique d'acquisition et coûts
- Localisation actuelle des équipements
- Assignation aux projets

### 4. **Suivi des Dépenses**
- Enregistrer les dépenses par projet
- Catégoriser les dépenses (Salaires, Équipements, Matériaux, Transport, etc.)
- Visualiser les dépenses par catégorie et projet
- Comparer les dépenses au budget prévu

### 5. **Tableau de Bord**
- Vue d'ensemble des statistiques clés
- État des projets (complétés, en cours, etc.)
- État des équipements
- Analyse financière (budget, dépenses, moyennes)
- Aperçu des projets récents

## 🛠️ Technologies Utilisées

- **Frontend**: React 19.2.6
- **Build Tool**: Vite 7.3.2
- **Styling**: Tailwind CSS 4.1.17
- **State Management**: Zustand
- **Icons**: Lucide React
- **Language**: TypeScript 5.9.3

## 📦 Installation et Lancement

### Installation des dépendances
```bash
npm install
```

### Développement
```bash
npm run dev
```

### Build pour la production
```bash
npm run build
```

### Aperçu de la build
```bash
npm run preview
```

## 📊 Structure de l'Application

```
src/
├── components/
│   ├── Header.tsx           # En-tête de l'application
│   ├── Navigation.tsx       # Barre de navigation
│   ├── ProjectsTab.tsx      # Onglet projets
│   ├── TeamsTab.tsx         # Onglet équipes
│   ├── EquipmentTab.tsx     # Onglet équipements
│   ├── ExpensesTab.tsx      # Onglet dépenses
│   ├── DashboardTab.tsx     # Tableau de bord
│   ├── Modal.tsx            # Composant modal réutilisable
│   ├── ProjectForm.tsx      # Formulaire de projet
│   ├── TeamForm.tsx         # Formulaire d'équipe
│   ├── EquipmentForm.tsx    # Formulaire d'équipement
│   ├── ExpenseForm.tsx      # Formulaire de dépense
│   └── index.ts             # Exports
├── App.tsx                  # Composant principal
├── store.ts                 # Gestion d'état Zustand
├── main.tsx                 # Point d'entrée React
└── index.css                # Styles globaux
```

## 💾 Gestion des Données

L'application utilise **Zustand** pour gérer l'état local. Les données sont stockées en mémoire et reinitialisées au rechargement de la page. 

Pour persister les données, vous pouvez :
1. **Intégrer une API backend** (Django, Node.js, etc.)
2. **Utiliser localStorage** pour le stockage local du navigateur
3. **Connecter une base de données** (MySQL, PostgreSQL, etc.)

## 🔄 Workflow d'Utilisation

### 1. Tableau de Bord
- Commencez par consulter le tableau de bord pour une vue d'ensemble
- Observez les statistiques clés et les projets en cours

### 2. Gestion des Projets
- Créez de nouveaux projets de forage
- Définez les budgets et les spécifications techniques
- Suivez l'avancement et le statut

### 3. Constitution de l'Équipe
- Ajoutez les membres de votre équipe
- Assignez-les aux projets appropriés
- Gérez les rôles et responsabilités

### 4. Gestion des Équipements
- Enregistrez votre parc d'équipements
- Suivez leur disponibilité et maintenance
- Assignez-les aux projets

### 5. Suivi Financier
- Enregistrez toutes les dépenses
- Contrôlez les budgets par projet
- Analysez les coûts par catégorie

## 📈 Statistiques Clés

Le tableau de bord affiche :
- **Nombre de projets totaux**
- **Projets en cours**
- **Taille de l'équipe**
- **Nombre d'équipements**
- **Budget total alloué**
- **Dépenses totales**
- **Analyse par statut** (projets et équipements)

## 🎨 Interface Utilisateur

- Interface moderne et intuitive
- Design responsive (mobile, tablette, desktop)
- Couleurs cohérentes avec le thème bleu
- Icônes claires pour la navigation
- Formulaires simples et ergonomiques

## 📝 Notes de Développement

### Pour intégrer une base de données MySQL

1. **Créer un backend Django/Flask/Node.js**
2. **Configurer les endpoints API**
3. **Remplacer le store Zustand par des appels API**
4. **Ajouter l'authentification**
5. **Implémenter la validation côté serveur**

### Exemple d'intégration API :
```typescript
// Remplacer la méthode addProject par :
const addProject = async (project: Omit<Project, 'id'>) => {
  const response = await fetch('/api/projects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(project)
  });
  const newProject = await response.json();
  // Ajouter au store...
};
```

## ✅ Checklist de Validation

- ✅ Gestion complète des projets
- ✅ Gestion des équipes
- ✅ Inventaire d'équipements
- ✅ Suivi des dépenses
- ✅ Tableau de bord analytique
- ✅ Interface responsive
- ✅ Formulaires de validation
- ✅ Structure modulaire et maintenable

## 📞 Support

Pour toute question ou amélioration, consultez la documentation de :
- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand)

## 📄 Licence

Projet de gestion GIE - Tous droits réservés

---

**Version**: 1.0.0  
**Dernière mise à jour**: 2024
