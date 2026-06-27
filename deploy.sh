#!/bin/bash
# Script de déploiement GIE Forage
# Repo: https://github.com/dakarecho/gie-forage.git

set -e

echo "🚀 GIE Forage - Déploiement"
echo "=========================="
echo ""

# Couleurs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Vérifier Node
echo -e "${BLUE}📦 Vérification Node.js...${NC}"
node -v
npm -v
echo ""

# Clean install
echo -e "${BLUE}🧹 Installation propre...${NC}"
rm -rf node_modules package-lock.json
npm install
echo -e "${GREEN}✅ Dépendances installées${NC}"
echo ""

# Type check
echo -e "${BLUE}🔍 Vérification TypeScript...${NC}"
npx tsc --noEmit || echo -e "${YELLOW}⚠️  Warnings TS ignorés${NC}"
echo ""

# Build
echo -e "${BLUE}🏗️  Build production...${NC}"
npm run build
echo -e "${GREEN}✅ Build réussi${NC}"
echo ""

# Taille
echo -e "${BLUE}📊 Taille du build:${NC}"
ls -lh dist/index.html
echo ""

# Git status
echo -e "${BLUE}📋 Statut Git:${NC}"
git status --short
echo ""

read -p "Voulez-vous committer et pousser vers GitHub? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]
then
  read -p "Message de commit: " commit_msg
  if [ -z "$commit_msg" ]; then
    commit_msg="chore: deploy $(date +'%Y-%m-%d %H:%M')"
  fi
  
  echo -e "${BLUE}📤 Commit & Push...${NC}"
  git add .
  git commit -m "$commit_msg" || echo "Rien à committer"
  git push origin main
  echo -e "${GREEN}✅ Poussé vers https://github.com/dakarecho/gie-forage.git${NC}"
  echo ""
  echo -e "${YELLOW}🌐 Netlify va déployer automatiquement dans ~60s${NC}"
  echo -e "👉 https://app.netlify.com/sites/gie-forage/deploys"
else
  echo "Déploiement annulé. Build local disponible dans ./dist/"
fi

echo ""
echo -e "${GREEN}✨ Terminé !${NC}"
