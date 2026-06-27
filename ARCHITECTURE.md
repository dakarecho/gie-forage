# 🏗️ Architecture de l'Application

## Vue d'Ensemble Générale

### Stack Technologique Actuel (Frontend Only)
```
┌─────────────────────────────────────────────────────────┐
│                    React 19.2.6                         │
│           (Composants UI et Logique Frontend)           │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                  Tailwind CSS 4.1.17                    │
│              (Styling et Responsive Design)             │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                  Zustand Store                          │
│            (Gestion d'État Locale - En Mémoire)        │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                  Vite 7.3.2                             │
│           (Build Tool et Dev Server)                    │
└─────────────────────────────────────────────────────────┘
```

### Stack Recommandé pour Production (Avec Backend)
```
┌─────────────────────────────────────────────────────────┐
│         Navigateur Client (Chrome, Firefox, etc)        │
└────────────────────┬────────────────────────────────────┘
                     │ HTTPS
┌────────────────────▼────────────────────────────────────┐
│    Frontend (React + Vite) - Netlify/Vercel/AWS        │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│    Serveur Web (Nginx/Apache) - Reverse Proxy          │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│  API Backend (Django + DRF) - Gunicorn/AWS/Heroku      │
│                                                         │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐   │
│  │ Projects API │ │  Teams API   │ │ Equipment API│   │
│  └──────────────┘ └──────────────┘ └──────────────┘   │
│  ┌──────────────┐                                       │
│  │ Expenses API │                                       │
│  └──────────────┘                                       │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│    Base de Données MySQL 8.0 - AWS RDS/Heroku        │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 Structure du Projet Frontend (React/Vite)

```
gie-management/
│
├── src/
│   ├── components/              # Composants React réutilisables
│   │   ├── Header.tsx          # En-tête de l'application
│   │   ├── Navigation.tsx       # Barre de navigation
│   │   │
│   │   ├── ProjectsTab.tsx      # Onglet Projets
│   │   ├── ProjectForm.tsx      # Formulaire de projet
│   │   │
│   │   ├── TeamsTab.tsx         # Onglet Équipes
│   │   ├── TeamForm.tsx         # Formulaire d'équipe
│   │   │
│   │   ├── EquipmentTab.tsx     # Onglet Équipements
│   │   ├── EquipmentForm.tsx    # Formulaire d'équipement
│   │   │
│   │   ├── ExpensesTab.tsx      # Onglet Dépenses
│   │   ├── ExpenseForm.tsx      # Formulaire de dépense
│   │   │
│   │   ├── DashboardTab.tsx     # Tableau de bord
│   │   ├── Modal.tsx            # Composant modal réutilisable
│   │   └── index.ts             # Exports des composants
│   │
│   ├── App.tsx                  # Composant principal de l'app
│   ├── store.ts                 # Zustand store (gestion d'état)
│   ├── main.tsx                 # Point d'entrée React
│   ├── index.css                # Styles globaux Tailwind
│   │
│   └── utils/
│       └── cn.ts                # Utilitaires pour les classes CSS
│
├── dist/                        # Build production (généré par Vite)
│   └── index.html              # HTML final généré
│
├── public/                      # Assets statiques (optionnel)
│
├── index.html                   # Template HTML principal
├── vite.config.ts               # Configuration Vite
├── tsconfig.json                # Configuration TypeScript
├── package.json                 # Dépendances npm
│
└── README.md                    # Documentation
```

---

## 🗄️ Structure du Projet Backend (Django) - Proposé

```
gie-management-backend/
│
├── manage.py                    # Script Django principal
│
├── gie_management/              # Dossier du projet Django
│   ├── settings.py             # Configuration Django
│   ├── urls.py                 # Routes principales
│   ├── wsgi.py                 # WSGI pour production
│   ├── asgi.py                 # ASGI pour WebSocket (optionnel)
│   └── __init__.py
│
├── projects/                    # Application Django - Projets
│   ├── migrations/
│   │   ├── 0001_initial.py
│   │   └── __init__.py
│   ├── models.py               # Modèle Project
│   ├── serializers.py          # Sérialiseur DRF
│   ├── views.py                # ViewSet pour API
│   ├── urls.py                 # Routes de l'app
│   ├── admin.py                # Admin Django
│   ├── tests.py                # Tests unitaires
│   └── apps.py
│
├── teams/                       # Application Django - Équipes
│   ├── migrations/
│   ├── models.py               # Modèle Team
│   ├── serializers.py
│   ├── views.py
│   ├── urls.py
│   ├── admin.py
│   └── tests.py
│
├── equipment/                   # Application Django - Équipements
│   ├── migrations/
│   ├── models.py               # Modèle Equipment
│   ├── serializers.py
│   ├── views.py
│   ├── urls.py
│   ├── admin.py
│   └── tests.py
│
├── expenses/                    # Application Django - Dépenses
│   ├── migrations/
│   ├── models.py               # Modèle Expense
│   ├── serializers.py
│   ├── views.py
│   ├── urls.py
│   ├── admin.py
│   └── tests.py
│
├── staticfiles/                 # Assets statiques (CSS, JS, images)
├── media/                       # Uploads utilisateurs
│
├── requirements.txt             # Dépendances Python
├── .env                         # Variables d'environnement
├── .gitignore                   # Fichiers à ignorer
│
└── README.md
```

---

## 🔄 Flux de Données (Data Flow)

### Côté Frontend (React/Zustand)

```
┌──────────────────┐
│  User Interaction│
│  (Click Button)  │
└────────┬─────────┘
         │
┌────────▼──────────────────┐
│  Component Event Handler  │
│  (onClick, onChange, etc) │
└────────┬─────────────────┘
         │
┌────────▼──────────────────┐
│  Call Store Action        │
│  (addProject, updateTeam) │
└────────┬─────────────────┘
         │
┌────────▼──────────────────┐
│  Zustand Store Updates    │
│  State (JavaScript Object)│
└────────┬─────────────────┘
         │
┌────────▼──────────────────┐
│  Component Re-renders     │
│  (React Auto-Update)      │
└────────┬─────────────────┘
         │
┌────────▼──────────────────┐
│  UI Displays New Data     │
│  (User Sees Changes)      │
└──────────────────────────┘
```

### Flux avec Backend (Futur)

```
┌──────────────────┐
│  User Interaction│
└────────┬─────────┘
         │
┌────────▼──────────────────┐
│  Component Event Handler  │
└────────┬─────────────────┘
         │
┌────────▼──────────────────┐
│  Fetch API Call          │
│  POST /api/projects/    │
└────────┬─────────────────┘
         │ HTTPS
         │
┌────────▼──────────────────┐
│  Django Backend          │
│  Process Request         │
│  Validate Data           │
└────────┬─────────────────┘
         │
┌────────▼──────────────────┐
│  MySQL Database          │
│  INSERT INTO projects    │
└────────┬─────────────────┘
         │
┌────────▼──────────────────┐
│  Return JSON Response    │
│  { id: 123, name: ... }  │
└────────┬─────────────────┘
         │ HTTPS
         │
┌────────▼──────────────────┐
│  Update Local State      │
│  (Zustand Store)         │
└────────┬─────────────────┘
         │
┌────────▼──────────────────┐
│  Re-render Component     │
└──────────────────────────┘
```

---

## 📊 Modèles de Données

### Project (Projet)
```typescript
{
  id: string,
  name: string,
  location: string,
  client: string,
  description: string,
  startDate: string,
  endDate: string,
  status: 'planning' | 'in_progress' | 'completed' | 'on_hold',
  depth: number,
  diameter: number,
  budget: number,
  spent: number
}
```

### Team (Équipe)
```typescript
{
  id: string,
  name: string,
  role: string,
  email: string,
  phone: string,
  projects: string[] // IDs de projets
}
```

### Equipment (Équipement)
```typescript
{
  id: string,
  name: string,
  type: string,
  status: 'available' | 'in_use' | 'maintenance' | 'damaged',
  acquisitionDate: string,
  acquisitionCost: number,
  currentLocation: string,
  projectId?: string
}
```

### Expense (Dépense)
```typescript
{
  id: string,
  projectId: string,
  description: string,
  amount: number,
  category: 'labor' | 'equipment' | 'materials' | 'transport' | 'other',
  date: string
}
```

---

## 🔗 Relations entre Entités

```
Project (1) ──────────────────────── (N) Team
           ◇ has many team members assigned

Project (1) ──────────────────────── (N) Equipment
           ◇ equipment can be assigned to project

Project (1) ──────────────────────── (N) Expense
           ◇ expenses are tracked per project

Team (N) ──────────────────────── (N) Project
      ◇ many-to-many relationship (team members on projects)
```

### Diagramme ER (Entity-Relationship)

```
┌────────────────┐
│   PROJECT      │
├────────────────┤
│ id (PK)        │
│ name           │
│ location       │
│ status         │
│ budget         │
│ spent          │
│ depth          │
│ diameter       │
│ created_at     │
└────────────────┘
    │   │
    │   │ 1:N
    │   ├──────────────┐
    │   │              │
    │   ▼              ▼
    │ ┌──────────────┐ ┌────────────────┐
    │ │  TEAM        │ │  EQUIPMENT     │
    │ ├──────────────┤ ├────────────────┤
    │ │ id (PK)      │ │ id (PK)        │
    │ │ name         │ │ name           │
    │ │ role         │ │ type           │
    │ │ email        │ │ status         │
    │ │ phone        │ │ project_id(FK) │
    │ │ project_id(FK)│ │ cost           │
    │ └──────────────┘ │ location       │
    │                 └────────────────┘
    │
    └─ 1:N ─────────────────┐
                             ▼
                    ┌──────────────────┐
                    │   EXPENSE        │
                    ├──────────────────┤
                    │ id (PK)          │
                    │ project_id (FK)  │
                    │ description      │
                    │ amount           │
                    │ category         │
                    │ date             │
                    └──────────────────┘
```

---

## 🔐 Architecture de Sécurité

### Frontend
```
┌─────────────────────────────────┐
│  Validation Côté Client         │
│  - Validation de formulaires    │
│  - Vérification des types       │
└─────────────────────────────────┘
```

### Backend (Recommandé)
```
┌─────────────────────────────────┐
│  Authentification & Autorisation│
│  - JWT Tokens                   │
│  - Permission Checks            │
└──────────────┬──────────────────┘
               │
┌──────────────▼──────────────────┐
│  Validation de Données          │
│  - Vérification des types       │
│  - Contrôle des plages          │
│  - Sanitization                 │
└──────────────┬──────────────────┘
               │
┌──────────────▼──────────────────┐
│  Logique Métier                 │
│  - Règles de gestion            │
│  - Vérifications transactionnelles
└──────────────┬──────────────────┘
               │
┌──────────────▼──────────────────┐
│  Persistance Sécurisée          │
│  - Requêtes paramétrées         │
│  - Transactions ACID            │
└─────────────────────────────────┘
```

---

## 📈 Scalabilité

### Actuel (Frontend Only)
- ✅ Très rapide
- ✅ Pas de serveur à maintenir
- ❌ Données perdues au rechargement
- ❌ Pas d'authentification
- ❌ Pas de synchronisation multi-utilisateurs

### Avec Django + MySQL
- ✅ Données persistantes
- ✅ Authentification et autorisations
- ✅ Scalable à plusieurs utilisateurs
- ✅ Rapports et analyses avancées
- ❌ Maintenance serveur requise
- ❌ Coûts d'infrastructure

### Avec Microservices (Futur)
```
┌─────────────────────────────────────┐
│  Frontend (React)                   │
└──────────────┬──────────────────────┘
               │
     ┌─────────┼─────────┐
     │         │         │
     ▼         ▼         ▼
  Projects   Teams    Equipment
  Service    Service   Service
     │         │         │
     └─────────┼─────────┘
               │
            MySQL DB
```

---

## 🧪 Architecture des Tests

### Tests Frontend
```
src/
├── components/
│   ├── ProjectsTab.test.tsx
│   ├── TeamsTab.test.tsx
│   └── ...
└── store.test.ts
```

### Tests Backend (Django)
```
projects/
├── tests/
│   ├── test_models.py
│   ├── test_views.py
│   └── test_serializers.py
teams/
├── tests/
│   └── ...
equipment/
├── tests/
│   └── ...
```

---

## 📊 Performance et Optimisation

### Frontend
- **Lazy Loading**: Chargement différé des composants
- **Code Splitting**: Séparation du code en chunks
- **Tree Shaking**: Suppression du code non utilisé
- **Caching**: Stockage local des données

### Backend
- **Database Indexing**: Index sur clés étrangères
- **Query Optimization**: ORM efficient
- **Caching**: Redis pour les données fréquentes
- **Pagination**: Requêtes limitées

### Infrastructure
- **CDN**: Contenu statique distribué
- **Load Balancing**: Répartition du trafic
- **Auto-Scaling**: Augmentation automatique des ressources

---

## 🔄 Intégration Continue (CI/CD)

### Pipeline Recommandé
```
Git Push
   │
   ▼
GitHub Actions
   │
   ├─ Lint & Format (ESLint, Prettier)
   ├─ Type Check (TypeScript)
   ├─ Unit Tests (Jest)
   ├─ Build (Vite)
   │
   ▼
Deploy to Staging
   │
   ├─ Integration Tests
   ├─ E2E Tests (Cypress)
   │
   ▼
Deploy to Production
   │
   ▼
Monitor & Alerts
```

---

**Document mis à jour**: 2024  
**Version**: 1.0.0
