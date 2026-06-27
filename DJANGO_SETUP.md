# Configuration Django + MySQL pour Gestion GIE

Si vous souhaitez migrer cette application vers une architecture Django complète avec MySQL, voici un guide de configuration.

## 📋 Prérequis

- Python 3.10+
- MySQL 8.0+
- pip (gestionnaire de paquets Python)
- virtualenv

## 🚀 Étapes d'Installation

### 1. Créer l'environnement virtuel

```bash
# Créer l'environnement
python -m venv venv

# Activer l'environnement
# Sur Windows:
venv\Scripts\activate
# Sur Linux/Mac:
source venv/bin/activate
```

### 2. Installer les dépendances Django

```bash
pip install django==4.2.0
pip install djangorestframework==3.14.0
pip install django-cors-headers==4.0.0
pip install mysqlclient==2.2.0
pip install python-decouple==3.8
```

### 3. Créer le projet Django

```bash
# Créer le projet
django-admin startproject gie_management .

# Créer les applications
python manage.py startapp projects
python manage.py startapp teams
python manage.py startapp equipment
python manage.py startapp expenses
```

## 🗄️ Configuration de la Base de Données

### 1. Créer la base de données MySQL

```sql
CREATE DATABASE gie_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'gie_user'@'localhost' IDENTIFIED BY 'votre_mot_de_passe';
GRANT ALL PRIVILEGES ON gie_management.* TO 'gie_user'@'localhost';
FLUSH PRIVILEGES;
```

### 2. Configurer Django pour MySQL

Modifier `settings.py`:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'gie_management',
        'USER': 'gie_user',
        'PASSWORD': 'votre_mot_de_passe',
        'HOST': 'localhost',
        'PORT': '3306',
        'OPTIONS': {
            'charset': 'utf8mb4',
            'init_command': "SET sql_mode='STRICT_TRANS_TABLES'"
        }
    }
}
```

## 📐 Modèles Django

### projects/models.py

```python
from django.db import models
from django.utils.translation import gettext_lazy as _

class Project(models.Model):
    STATUS_CHOICES = [
        ('planning', 'Planification'),
        ('in_progress', 'En cours'),
        ('completed', 'Complété'),
        ('on_hold', 'En attente'),
    ]
    
    name = models.CharField(max_length=255)
    location = models.CharField(max_length=255)
    client = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    
    start_date = models.DateField()
    end_date = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='planning')
    
    # Spécifications techniques
    depth = models.FloatField()  # Profondeur en mètres
    diameter = models.FloatField()  # Diamètre en cm
    
    # Budget
    budget = models.DecimalField(max_digits=12, decimal_places=2)
    spent = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    
    # Métadonnées
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'Projets'
    
    def __str__(self):
        return self.name
```

### teams/models.py

```python
from django.db import models

class Team(models.Model):
    ROLES = [
        ('project_manager', 'Chef de projet'),
        ('driller', 'Foreur'),
        ('technician', 'Technicien'),
        ('worker', 'Ouvrier'),
        ('driver', 'Conducteur'),
        ('admin', 'Responsable administratif'),
    ]
    
    name = models.CharField(max_length=255)
    role = models.CharField(max_length=50, choices=ROLES)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20)
    
    projects = models.ManyToManyField(
        'projects.Project',
        related_name='team_members',
        blank=True
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['name']
    
    def __str__(self):
        return self.name
```

### equipment/models.py

```python
from django.db import models

class Equipment(models.Model):
    STATUS_CHOICES = [
        ('available', 'Disponible'),
        ('in_use', 'En utilisation'),
        ('maintenance', 'En maintenance'),
        ('damaged', 'Endommagé'),
    ]
    
    TYPES = [
        ('drill', 'Perceuse'),
        ('generator', 'Générateur'),
        ('compressor', 'Compresseur'),
        ('pump', 'Pompe'),
        ('pipes', 'Tuyauterie'),
        ('tools', 'Outils'),
        ('vehicle', 'Véhicule'),
        ('other', 'Autre'),
    ]
    
    name = models.CharField(max_length=255)
    equipment_type = models.CharField(max_length=50, choices=TYPES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='available')
    
    acquisition_date = models.DateField()
    acquisition_cost = models.DecimalField(max_digits=12, decimal_places=2)
    
    current_location = models.CharField(max_length=255)
    
    project = models.ForeignKey(
        'projects.Project',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='equipment'
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['name']
    
    def __str__(self):
        return self.name
```

### expenses/models.py

```python
from django.db import models

class Expense(models.Model):
    CATEGORIES = [
        ('labor', 'Salaires'),
        ('equipment', 'Équipements'),
        ('materials', 'Matériaux'),
        ('transport', 'Transport'),
        ('other', 'Autre'),
    ]
    
    project = models.ForeignKey(
        'projects.Project',
        on_delete=models.CASCADE,
        related_name='expenses'
    )
    
    description = models.CharField(max_length=255)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    category = models.CharField(max_length=50, choices=CATEGORIES)
    date = models.DateField()
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-date']
    
    def __str__(self):
        return f"{self.description} - {self.amount} FCFA"
```

## 🔗 API REST avec Django Rest Framework

### projects/serializers.py

```python
from rest_framework import serializers
from .models import Project

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = '__all__'
```

### projects/views.py

```python
from rest_framework import viewsets
from .models import Project
from .serializers import ProjectSerializer

class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
```

### urls.py

```python
from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from projects.views import ProjectViewSet

router = DefaultRouter()
router.register(r'projects', ProjectViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]
```

## 🔄 Migrations

```bash
# Créer les migrations
python manage.py makemigrations

# Appliquer les migrations
python manage.py migrate

# Créer un superutilisateur
python manage.py createsuperuser
```

## ▶️ Lancer le serveur

```bash
python manage.py runserver
```

Le serveur sera disponible sur `http://localhost:8000`

## 📱 Connexion du Frontend React

Modifier le `store.ts` pour utiliser l'API Django:

```typescript
const API_BASE_URL = 'http://localhost:8000/api';

export const addProject = async (project: Omit<Project, 'id'>) => {
  const response = await fetch(`${API_BASE_URL}/projects/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(project)
  });
  return response.json();
};
```

## 📚 Documentation Supplémentaire

- [Django Documentation](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [MySQL Documentation](https://dev.mysql.com/doc/)

---

**Note**: Cette configuration crée une architecture complète de gestion pour votre GIE avec une base de données persistante.
