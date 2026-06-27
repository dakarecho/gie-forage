# 🚀 Déploiement GitHub → Netlify - Option A

## Repository GitHub
**https://github.com/dakarecho/gie-forage.git**

---

## 📦 Étape 1 : Pousser le code sur GitHub

```bash
# Dans votre terminal, à la racine du projet

# Initialiser git (si pas déjà fait)
git init

# Ajouter le remote
git remote add origin https://github.com/dakarecho/gie-forage.git

# Vérifier le remote
git remote -v
# origin  https://github.com/dakarecho/gie-forage.git (fetch)
# origin  https://github.com/dakarecho/gie-forage.git (push)

# Ajouter tous les fichiers
git add .

# Premier commit
git commit -m "feat: Application GIE Forage v1.2 - 9 modules complets

- ✅ Tableau de bord analytique
- ✅ Gestion Projets
- ✅ Gestion Clients (nouveau)
- ✅ Devis (nouveau)
- ✅ Factures (nouveau)
- ✅ Comptabilité (nouveau)
- ✅ Gestion Équipes
- ✅ Gestion Équipements
- ✅ Suivi Dépenses
- React 19 + Vite + Tailwind + Zustand
"

# Pousser vers GitHub (branche main)
git branch -M main
git push -u origin main
```

Si le repo contient déjà des fichiers :
```bash
git pull origin main --allow-unrelated-histories
# résoudre conflits si besoin
git push origin main
```

---

## 🌐 Étape 2 : Déploiement Netlify - Option A

### Méthode A1 : Via interface Netlify (Recommandé - 2 min)

1. **Créer compte**
   - Aller sur https://app.netlify.com/
   - "Sign up" → "Continue with GitHub"
   - Autoriser Netlify

2. **Importer le projet**
   - "Add new site" → "Import an existing project"
   - "Deploy with GitHub"
   - Sélectionner: **dakarecho/gie-forage**

3. **Configuration build** (auto-détectée via netlify.toml)
   ```
   Build command:    npm run build
   Publish directory: dist
   Node version:     20
   ```
   → Vérifier que c'est bien détecté, sinon saisir manuellement

4. **Deploy**
   - Cliquer "Deploy gie-forage"
   - ⏳ Build ~45 secondes
   - ✅ Site en ligne !

5. **URL obtenue**
   ```
   https://random-name-123456.netlify.app
   ```
   → Changer dans: Site settings → Change site name
   → Ex: **gie-forage.netlify.app**

### Méthode A2 : Netlify CLI

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialiser
netlify init

# Réponses:
# ? What would you like to do? → Create & configure a new site
# ? Team: → votre team
# ? Site name: → gie-forage
# ? Build command: → npm run build
# ? Publish directory: → dist

# Déployer
netlify deploy --prod
```

---

## ⚙️ Étape 3 : Configuration Netlify

Dans Netlify Dashboard → **gie-forage** → Site settings :

### Build & Deploy
```
Build command: npm run build
Publish directory: dist
Functions directory: (vide)
```

### Environment variables (si besoin)
```
NODE_VERSION = 20
NPM_FLAGS = --legacy-peer-deps
```

### Domain management
- **Site name**: gie-forage
- **Custom domain** (optionnel): ajouter votre domaine
- **HTTPS**: automatique (Let's Encrypt)

### Build hooks (déploiement auto)
✅ Déjà actif : chaque `git push` → rebuild automatique

---

## 🔄 Workflow de développement

```bash
# 1. Modifier le code localement
# ... vos changements ...

# 2. Tester localement
npm run dev
# puis
npm run build

# 3. Commit & Push
git add .
git commit -m "feat: description du changement"
git push origin main

# 4. Netlify déploie AUTOMATIQUEMENT
# → Voir le build: https://app.netlify.com/sites/gie-forage/deploys
# → 45-90 sec plus tard : en ligne !
```

---

## 🔐 Secrets GitHub (pour CI/CD avancé)

Si vous voulez activer le déploiement via GitHub Actions :

1. **Netlify** → User settings → Applications → Personal access tokens
   → "New access token" → copier le token

2. **Netlify** → Site settings → General → Site details
   → Copier le **Site ID / API ID**

3. **GitHub** → https://github.com/dakarecho/gie-forage/settings/secrets/actions
   → "New repository secret"
   ```
   NETLIFY_AUTH_TOKEN = votre_token_ici
   NETLIFY_SITE_ID    = votre_site_id_ici
   ```

4. Décommenter le job `deploy-netlify` dans `.github/workflows/deploy.yml`
   Puis push → déploiement auto via Actions

---

## 📊 URLs importantes

| Service | URL |
|---------|-----|
| **Repo GitHub** | https://github.com/dakarecho/gie-forage |
| **Issues** | https://github.com/dakarecho/gie-forage/issues |
| **Actions CI** | https://github.com/dakarecho/gie-forage/actions |
| **Netlify Site** | https://gie-forage.netlify.app |
| **Netlify Admin** | https://app.netlify.com/sites/gie-forage |
| **Deploy Logs** | https://app.netlify.com/sites/gie-forage/deploys |

---

## 🎯 Check-list déploiement Option A

- [ ] `git init` + remote origin configuré
- [ ] `git push origin main` effectué
- [ ] Fichiers présents sur GitHub :
  - [ ] `netlify.toml` ✅
  - [ ] `.gitignore` ✅
  - [ ] `package.json` (name: "gie-forage") ✅
  - [ ] `.github/workflows/deploy.yml` ✅
- [ ] Site Netlify créé et lié à GitHub
- [ ] Build réussi (vert)
- [ ] Site accessible en ligne
- [ ] Nom de site personnalisé : gie-forage.netlify.app
- [ ] HTTPS actif (automatique)
- [ ] Test des 9 modules :
  - [ ] Dashboard
  - [ ] Projets
  - [ ] Clients
  - [ ] Devis
  - [ ] Factures
  - [ ] Comptabilité
  - [ ] Équipes
  - [ ] Équipements
  - [ ] Dépenses

---

## 🐛 Troubleshooting

**Build échoue sur Netlify**
```bash
# Vérifier localement:
npm ci
npm run build
```
→ Si OK local → vérifier Node version Netlify = 20

**Page blanche après déploiement**
→ Vérifier `netlify.toml` redirects SPA présent ✅

**404 sur refresh**
→ Le fichier `netlify.toml` avec `/* → /index.html` corrige ça ✅

**Variables d'environnement**
→ Netlify → Site settings → Environment variables

---

## 📞 Commandes Git utiles

```bash
# Voir le statut
git status

# Voir les changements
git diff

# Historique
git log --oneline --graph

# Créer une branche feature
git checkout -b feature/nouvelle-fonction
git push -u origin feature/nouvelle-fonction

# Merger vers main
git checkout main
git merge feature/nouvelle-fonction
git push origin main

# Revenir en arrière
git revert HEAD
git push origin main

# Tag version
git tag -a v1.2.0 -m "Release v1.2 - 9 modules ERP"
git push origin v1.2.0
```

---

## 🎉 Après déploiement

Votre application sera accessible à :
**https://gie-forage.netlify.app**

Partagez ce lien avec :
- ✅ Votre équipe GIE
- ✅ Vos clients (vue devis/factures)
- ✅ Vos partenaires

---

**Repository**: https://github.com/dakarecho/gie-forage.git  
**Tech**: React 19 + Vite + Tailwind + Zustand  
**Version**: 1.2.0  
**Modules**: 9 (Dashboard, Projets, Clients, Devis, Factures, Comptabilité, Équipes, Équipements, Dépenses)
