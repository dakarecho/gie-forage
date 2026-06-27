# 🚀 Option A : Déploiement Netlify via GitHub

## ✅ Préparé pour : https://github.com/dakarecho/gie-forage.git

Votre application GIE Forage est **100% prête** pour le déploiement Netlify Option A.

---

## 📦 Fichiers de déploiement inclus

✅ `netlify.toml` – Configuration Netlify automatique  
✅ `vercel.json` – Alternative Vercel  
✅ `.gitignore` – Fichiers à ignorer  
✅ `.github/workflows/deploy.yml` – CI/CD GitHub Actions  
✅ `deploy.sh` – Script de déploiement Bash  
✅ `package.json` – Mis à jour :
- name: `gie-forage`
- version: `1.2.0`
- repository: https://github.com/dakarecho/gie-forage.git
- homepage: https://gie-forage.netlify.app

---

## ⚡ Déploiement en 3 commandes

```bash
# 1. Initialiser & pousser vers GitHub
git init
git remote add origin https://github.com/dakarecho/gie-forage.git
git add .
git commit -m "feat: GIE Forage v1.2 - ERP 9 modules"
git branch -M main
git push -u origin main

# 2. Aller sur Netlify
# https://app.netlify.com → "Add new site" → "Import an existing project"
# → GitHub → dakarecho/gie-forage

# 3. C'est tout !
# Build automatique détecté via netlify.toml
# Site en ligne en 60 secondes
```

**URL finale**: `https://gie-forage.netlify.app`

---

## 🧩 Modules déployés (9)

1. 📊 **Tableau de bord** – KPI + finances
2. 🏗️ **Projets** – Forages
3. 👤 **Clients** – CRM complet
4. 📋 **Devis** – Propositions commerciales
5. 🧾 **Factures** – Facturation + paiements
6. 🧮 **Comptabilité** – Journal recettes/dépenses
7. 👥 **Équipes**
8. 🔧 **Équipements**
9. 💸 **Dépenses**

**Données démo incluses**: 4 clients, 2 projets, 2 devis, 3 factures, 5 écritures comptables

---

## 🔗 Liens

- **GitHub**: https://github.com/dakarecho/gie-forage
- **Netlify Live**: https://gie-forage.netlify.app (après déploiement)
- **Netlify Admin**: https://app.netlify.com/sites/gie-forage

---

## 📖 Documentation complète

- `GITHUB_DEPLOY.md` – Guide pas-à-pas détaillé
- `DEPLOYMENT.md` – Toutes les options de déploiement
- `START_HERE.md` – Démarrage rapide
- `DOCUMENTATION_INDEX.md` – Index complet

---

**Build**: 327 KB → 86.7 KB gzippé ✅  
**Status**: Production Ready ✅
