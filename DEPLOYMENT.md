# 🚀 Guide de Déploiement

## Déploiement de l'Application GIE

Cette application peut être déployée de plusieurs manières selon vos besoins.

---

## 1️⃣ Déploiement Rapide (Application Statique)

### Option A: Netlify (Recommandé - Gratuit)

1. **Créer un compte Netlify**
   - Allez sur [netlify.com](https://netlify.com)
   - Inscrivez-vous avec GitHub, GitLab ou email

2. **Lier votre Repository GitHub**
   ```bash
   # Commit et push votre code
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

3. **Configurer le Déploiement**
   - Build command: `npm run build`
   - Publish directory: `dist`

4. **Déployer**
   - Netlify détecte automatiquement et construit le projet
   - Votre site est en ligne en quelques secondes

### Option B: Vercel

1. **Créer un compte Vercel**
   - Allez sur [vercel.com](https://vercel.com)

2. **Importer votre projet**
   - Cliquez "Import Project"
   - Sélectionnez votre repository

3. **Déploiement Automatique**
   - Chaque push déclenche un nouveau déploiement

### Option C: GitHub Pages

```bash
# Installer gh-pages
npm install --save-dev gh-pages

# Modifier package.json
{
  "homepage": "https://votre-username.github.io/gie-management",
  "scripts": {
    "build": "vite build",
    "deploy": "npm run build && gh-pages -d dist"
  }
}

# Déployer
npm run deploy
```

---

## 2️⃣ Déploiement avec Serveur Backend (Django)

### Infrastructure Requise
- **Serveur Web**: Apache ou Nginx
- **Runtime Python**: Python 3.10+
- **Base de Données**: MySQL 8.0+
- **Gestionnaire de Processus**: Gunicorn + Supervisor

### Architecture Recommandée

```
┌─────────────────────────────────────────┐
│          Client (React/Vite)            │
│      (Frontend - Netlify/Vercel)        │
└──────────────────┬──────────────────────┘
                   │ HTTPS
┌──────────────────▼──────────────────────┐
│      Serveur Web (Nginx/Apache)         │
│         Reverse Proxy + Static          │
└──────────────────┬──────────────────────┘
                   │
┌──────────────────▼──────────────────────┐
│   API Backend (Django + DRF)            │
│    Gunicorn Running on Port 8000        │
└──────────────────┬──────────────────────┘
                   │
┌──────────────────▼──────────────────────┐
│     Base de Données (MySQL)             │
│         Port 3306                       │
└─────────────────────────────────────────┘
```

### Étape 1: Préparer le Serveur

```bash
# Ubuntu/Debian
sudo apt update
sudo apt upgrade -y
sudo apt install python3-pip python3-venv mysql-server nginx gunicorn

# CentOS
sudo yum install python3 python3-pip mysql-server nginx

# Créer un utilisateur pour Django
sudo useradd -m -s /bin/bash gie_user
sudo su - gie_user
```

### Étape 2: Cloner et Configurer Django

```bash
# Clone le repository
git clone https://github.com/votre-repo/gie-management.git
cd gie-management

# Créer l'environnement virtuel
python3 -m venv venv
source venv/bin/activate

# Installer les dépendances
pip install -r requirements.txt

# Configurer les variables d'environnement
cp .env.example .env
nano .env
```

### Étape 3: Configurer la Base de Données

```bash
# Se connecter à MySQL
mysql -u root -p

# Créer la base de données
CREATE DATABASE gie_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'gie_user'@'localhost' IDENTIFIED BY 'secure_password_here';
GRANT ALL PRIVILEGES ON gie_management.* TO 'gie_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;

# Migrations Django
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py collectstatic --noinput
```

### Étape 4: Configurer Gunicorn

```bash
# Créer le fichier de socket
sudo mkdir -p /var/run/gunicorn
sudo chown gie_user:gie_user /var/run/gunicorn

# Créer wsgi.py (si nécessaire)
# Dans gie_management/wsgi.py
```

### Étape 5: Configurer Supervisor

```bash
# Créer le fichier de configuration
sudo nano /etc/supervisor/conf.d/gie_management.conf
```

```ini
[program:gie_management]
directory=/home/gie_user/gie-management
command=/home/gie_user/gie-management/venv/bin/gunicorn \
    --workers 3 \
    --bind unix:/var/run/gunicorn/gie_management.sock \
    gie_management.wsgi:application
user=gie_user
autostart=true
autorestart=true
redirect_stderr=true
stdout_logfile=/var/log/gie_management.log
```

```bash
# Démarrer Supervisor
sudo systemctl restart supervisor
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start gie_management
```

### Étape 6: Configurer Nginx

```bash
# Créer le fichier de configuration
sudo nano /etc/nginx/sites-available/gie_management
```

```nginx
upstream gie_management {
    server unix:/var/run/gunicorn/gie_management.sock fail_timeout=0;
}

server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    client_max_body_size 4G;

    location / {
        proxy_pass http://gie_management;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /static/ {
        alias /home/gie_user/gie-management/staticfiles/;
    }

    location /media/ {
        alias /home/gie_user/gie-management/media/;
    }
}
```

```bash
# Activer la configuration
sudo ln -s /etc/nginx/sites-available/gie_management /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Étape 7: SSL (Let's Encrypt)

```bash
# Installer Certbot
sudo apt install certbot python3-certbot-nginx

# Obtenir un certificat
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Auto-renouvellement
sudo systemctl enable certbot.timer
```

---

## 3️⃣ Déploiement avec Docker

### Dockerfile

```dockerfile
# Frontend Build
FROM node:18-alpine as frontend-builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Backend
FROM python:3.10-slim
WORKDIR /app

# Installer les dépendances système
RUN apt-get update && apt-get install -y \
    mysql-client \
    && rm -rf /var/lib/apt/lists/*

# Python
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Code
COPY . .
COPY --from=frontend-builder /app/dist /app/static/

# Variables d'environnement
ENV PYTHONUNBUFFERED=1
ENV DEBUG=False

# Migration et démarrage
CMD ["sh", "-c", "python manage.py migrate && gunicorn gie_management.wsgi:application --bind 0.0.0.0:8000"]
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  db:
    image: mysql:8.0
    environment:
      MYSQL_DATABASE: gie_management
      MYSQL_USER: gie_user
      MYSQL_PASSWORD: secure_password
      MYSQL_ROOT_PASSWORD: root_password
    volumes:
      - mysql_data:/var/lib/mysql
    ports:
      - "3306:3306"

  web:
    build: .
    command: >
      sh -c "python manage.py migrate &&
             python manage.py collectstatic --noinput &&
             gunicorn gie_management.wsgi:application --bind 0.0.0.0:8000"
    volumes:
      - .:/app
    ports:
      - "8000:8000"
    environment:
      - DEBUG=False
      - DATABASE_URL=mysql://gie_user:secure_password@db:3306/gie_management
    depends_on:
      - db

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - web

volumes:
  mysql_data:
```

### Lancer avec Docker

```bash
# Build et démarrage
docker-compose up -d

# Vérifier les logs
docker-compose logs -f web

# Arrêter
docker-compose down
```

---

## 4️⃣ Déploiement sur Heroku

```bash
# Installer Heroku CLI
npm install -g heroku

# Login
heroku login

# Créer l'application
heroku create gie-management

# Ajouter les addons
heroku addons:create cleardb:ignite
heroku addons:create heroku-postgresql:hobby-dev

# Variables d'environnement
heroku config:set DEBUG=False
heroku config:set ALLOWED_HOSTS=your-app.herokuapp.com

# Deploy
git push heroku main

# Migrations
heroku run python manage.py migrate

# Logs
heroku logs --tail
```

---

## 5️⃣ Monitoring et Maintenance

### Monitoring
```bash
# Surveiller les logs
tail -f /var/log/gie_management.log

# Vérifier l'espace disque
df -h

# Vérifier la mémoire
free -h

# Vérifier les processus
ps aux | grep gunicorn
```

### Backup Automatique

```bash
# Script de backup
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)

# Backup MySQL
mysqldump -u gie_user -p gie_management > /backup/gie_$DATE.sql

# Compression
gzip /backup/gie_$DATE.sql

# Archivage distant (optionnel)
s3cmd put /backup/gie_$DATE.sql.gz s3://votre-bucket/
```

### Logs et Erreurs

```bash
# Configuration des logs
# settings.py
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'file': {
            'level': 'ERROR',
            'class': 'logging.FileHandler',
            'filename': '/var/log/gie_management_errors.log',
        },
    },
    'loggers': {
        'django': {
            'handlers': ['file'],
            'level': 'ERROR',
            'propagate': True,
        },
    },
}
```

---

## 6️⃣ Performance et Optimisation

### Caching
```python
# settings.py
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.redis.RedisCache',
        'LOCATION': 'redis://127.0.0.1:6379/1',
    }
}
```

### Compression
```bash
# Nginx gzip
gzip on;
gzip_types text/plain application/json;
gzip_min_length 256;
```

### Database Optimization
```sql
-- Index sur les clés étrangères
CREATE INDEX idx_project_status ON projects(status);
CREATE INDEX idx_expense_project ON expenses(project_id);
```

---

## Checklist de Déploiement

- [ ] Code commité et poussé
- [ ] Variables d'environnement configurées
- [ ] Base de données créée et migrée
- [ ] SSL/HTTPS configuré
- [ ] Backup automatique en place
- [ ] Monitoring activé
- [ ] Tests en production validés
- [ ] Documentation mise à jour
- [ ] Équipe formée

---

## Support et Troubleshooting

### Problème: Erreur 502 Bad Gateway
```bash
# Vérifier Gunicorn
sudo supervisorctl status gie_management
sudo supervisorctl restart gie_management

# Vérifier les logs
tail -f /var/log/gie_management.log
```

### Problème: Base de données inaccessible
```bash
# Vérifier MySQL
sudo systemctl status mysql
sudo mysql -u root -p

# Vérifier les permissions
SHOW GRANTS FOR 'gie_user'@'localhost';
```

### Problème: Espace disque plein
```bash
# Nettoyer les logs
sudo journalctl --vacuum=time:7d

# Nettoyer les packages
sudo apt autoremove
```

---

**Document mis à jour**: 2024  
**Version**: 1.0.0
