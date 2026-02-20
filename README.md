# CJS Platform - Consortium Jeunesse Sénégal

Plateforme de gestion des membres du Consortium Jeunesse Sénégal.

## Stack Technique

| Couche | Technologie |
|--------|-------------|
| Frontend | Vue.js 3 + Vite + TypeScript + Pinia + Tailwind CSS |
| Backend | Laravel 11 + Laravel Sanctum |
| Base de données | MySQL 8 |
| Containerisation | Docker + Docker Compose |

## Prérequis

- [Docker](https://www.docker.com/) >= 24.0
- [Docker Compose](https://docs.docker.com/compose/) >= 2.0
- [Node.js](https://nodejs.org/) >= 18 (pour le développement frontend local)
- [Git](https://git-scm.com/)

## Installation Rapide

```bash
# 1. Cloner le projet
git clone <repo-url> cjs-platform
cd cjs-platform

# 2. Copier les fichiers d'environnement
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 3. Construire et démarrer les containers
make build
make up

# 4. Première installation (composer + migrate + seed)
make install

# L'application est prête !
# API:      http://localhost:8000
# Frontend: http://localhost:5173
```

## Commandes Disponibles

```bash
make up              # Démarrer les services
make down            # Arrêter les services
make install         # Première installation complète
make test            # Lancer les tests PHPUnit
make fe-test         # Lancer les tests Vitest
make migrate-fresh   # Réinitialiser la base de données
make shell           # Shell dans le container PHP
make help            # Voir toutes les commandes
```

## Comptes de Test

Après `make install` :

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Admin | admin@cjs.sn | password |
| Membre | membre@cjs.sn | password |

## Structure du Projet

```
cjs-platform/
├── backend/          # Laravel 11 API REST
├── frontend/         # Vue.js 3 SPA
├── docker/           # Configuration Docker
│   ├── php/          # PHP 8.3-fpm + Composer
│   ├── nginx/        # Reverse proxy
│   └── mysql/        # Base de données
├── docker-compose.yml
├── Makefile
├── .context/         # Documentation de développement
│   ├── MEMORY.md     # Référence rapide du projet
│   ├── progress.md   # Suivi des phases
│   └── specs/        # Spécifications par phase
└── ressources/       # Maquettes et documents de référence
```

## API Documentation

Swagger UI disponible sur : `http://localhost:8000/api/documentation`

## Tests

```bash
# Backend (PHPUnit)
make test             # Tous les tests
make test-unit        # Tests unitaires seulement
make test-feature     # Tests feature seulement
make test-coverage    # Rapport de couverture

# Frontend (Vitest)
make fe-test          # Tous les tests
make fe-test-watch    # Mode watch
make fe-test-coverage # Rapport de couverture
```

## Sécurité

- Authentification via Laravel Sanctum (token Bearer)
- Hash des mots de passe avec bcrypt
- Protection CSRF intégrée
- Validation côté client ET serveur
- Rate limiting sur les routes d'authentification
- Protection XSS via strip_tags() et v-text
- Headers de sécurité via Nginx

## Licence

Usage interne - Consortium Jeunesse Sénégal
