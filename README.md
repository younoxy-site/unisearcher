# UniSearcher - Application Web Complète

Une application web moderne, minimaliste et performante pour la gestion et la recherche de fichiers avec authentification sécurisée.

## 🎯 Fonctionnalités

### Utilisateurs Standards
- ✅ Authentification (Google + Email/Mot de passe)
- ✅ Tableau de bord personnel
- ✅ Upload de fichiers (TXT, CSV, JSON, JSONL, SQL - max 1GB)
- ✅ Recherche personnelle de fichiers
- ✅ Parsing automatique des données (Nom, Prénom, Téléphone, etc.)

### Administration (boiesfilou@gmail.com)
- ✅ Gestion complète des utilisateurs
- ✅ Visualisation/Téléchargement/Suppression des fichiers
- ✅ Gestion des catégories (Fédération, Opérateur, Services, FiveM, Steam, Xbox, Licences)
- ✅ Modération du contenu

## 🏗️ Architecture

```
UniSearcher/
├── frontend/          # React + TailwindCSS
├── backend/           # FastAPI + Python
├── supabase/          # Configurations et migrations
└── deployment/        # Scripts PythonAnywhere
```

## 🔧 Stack Technologique

- **Frontend**: React 18, TailwindCSS, Supabase JS Client
- **Backend**: FastAPI, Python 3.10+
- **Database**: PostgreSQL (Supabase)
- **Storage**: Supabase Storage
- **Authentication**: Supabase Auth (Google OAuth + Email)
- **Deployment**: PythonAnywhere

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 16+
- Python 3.10+
- Compte Supabase
- Compte PythonAnywhere

### Installation Frontend
```bash
cd frontend
npm install
npm start
```

### Installation Backend
```bash
cd backend
pip install -r requirements.txt
python main.py
```

## 📋 Configuration Supabase

### Tables Requises
1. `profiles` - Profils utilisateurs
2. `files` - Métadonnées des fichiers uploadés
3. `categories` - Catégories de recherche
4. `parsed_data` - Données parsées des fichiers

### Politiques RLS
- Accès utilisateur à ses propres fichiers
- Accès administrateur à tous les fichiers
- Lecture seule des catégories

## 🔐 Sécurité

- Admin identifié : `boiesfilou@gmail.com`
- Authentification via Supabase Auth
- Politiques Row Level Security (RLS) appliquées
- Pas de credentials en dur dans le frontend
- Variables d'environnement sécurisées

## 📦 Déploiement PythonAnywhere

```bash
python deploy_pythonanywhere.py
```

## 📝 License

MIT
