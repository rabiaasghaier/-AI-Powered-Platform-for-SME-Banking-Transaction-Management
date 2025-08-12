# Plateforme de Gestion Bancaire pour PME

Cette plateforme permet aux PME de connecter leurs comptes bancaires via TrueLayer et de visualiser leurs données financières.

## Fonctionnalités

- Inscription et authentification des PME
- Connexion sécurisée aux comptes bancaires via TrueLayer
- Visualisation des soldes et transactions bancaires
- Mise à jour automatique des données bancaires
- Interface utilisateur moderne et intuitive

## Configuration

### Prérequis

- Python 3.8+
- Node.js 14+
- PostgreSQL (recommandé pour la production)

### Variables d'environnement

Créez un fichier `.env` à la racine du projet avec les variables suivantes :

```env
# Configuration de la base de données
DATABASE_URL=postgresql://user:password@localhost/dbname

# Configuration JWT
JWT_SECRET_KEY=votre-clé-secrète

# Configuration TrueLayer
TRUELAYER_CLIENT_ID=votre-client-id
TRUELAYER_CLIENT_SECRET=votre-client-secret
TRUELAYER_REDIRECT_URI=http://localhost:8000/callback
```

### Installation

1. Backend (Python)

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Sur Windows : venv\Scripts\activate
pip install -r requirements.txt
```

2. Frontend (React)

```bash
cd frontend
npm install
```

### Démarrage

1. Backend

```bash
cd backend
flask run
```

2. Frontend

```bash
cd frontend
npm run dev
```

L'application sera accessible à l'adresse : http://localhost:5173

## Architecture

### Backend

- Flask pour l'API REST
- SQLAlchemy pour la gestion de la base de données
- JWT pour l'authentification
- TrueLayer pour l'accès aux données bancaires

### Frontend

- React pour l'interface utilisateur
- Vite comme bundler
- Tailwind CSS pour le style
- React Router pour la navigation
- Axios pour les requêtes HTTP

## Sécurité

- Authentification JWT
- Tokens TrueLayer stockés de manière sécurisée
- CORS configuré
- Validation des entrées utilisateur
- Protection contre les attaques CSRF

## Déploiement

### Production

1. Configurez les variables d'environnement de production
2. Utilisez Gunicorn pour le backend
3. Construisez le frontend avec `npm run build`
4. Utilisez un serveur web (Nginx) pour servir les fichiers statiques

### Commandes de déploiement

```bash
# Backend
cd backend
gunicorn -w 4 -b 0.0.0.0:8000 app:app

# Frontend
cd frontend
npm run build
```

## Support

Pour toute question ou problème, veuillez ouvrir une issue sur le dépôt GitHub. 