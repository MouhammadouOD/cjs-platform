# Specs Phase 0 - Infrastructure Docker

## Objectif
`make up` démarre tous les services. Laravel répond sur :8000, Vite sur :5173.

## Services Docker
| Service | Image | Port | Rôle |
|---------|-------|------|------|
| php | PHP 8.3-fpm + Composer (custom Dockerfile) | interne | Execute Laravel |
| nginx | nginx:alpine (custom conf) | 8000:80 | Serve API Laravel |
| mysql | mysql:8.0 | 3306:3306 | Base de données |
| frontend | node:22-alpine | 5173:5173 | Vite dev server Vue.js |

## Fichiers à créer
```
docker-compose.yml
docker/php/Dockerfile
docker/php/php.ini
docker/nginx/Dockerfile
docker/nginx/default.conf
docker/mysql/my.cnf
Makefile
backend/.env.example
frontend/.env.example
README.md
.gitignore
```

## Variables d'environnement Backend
```
APP_NAME="CJS Platform"
APP_URL=http://localhost:8000
DB_HOST=mysql | DB_DATABASE=cjs_platform | DB_USERNAME=cjs_user | DB_PASSWORD=cjs_password
SANCTUM_STATEFUL_DOMAINS=localhost:5173
FRONTEND_URL=http://localhost:5173
MAIL_MAILER=log
```

## Variables d'environnement Frontend
```
VITE_API_URL=http://localhost:8000
VITE_APP_NAME="CJS Platform"
```

## Commande `make install` (première installation)
```bash
docker compose exec php composer install
docker compose exec php php artisan key:generate
docker compose exec php php artisan sanctum:publish
docker compose exec php php artisan migrate --seed
```

## Vérification
- `curl http://localhost:8000/api/health` → JSON `{"status":"ok"}`
- `curl http://localhost:5173` → HTML Vite dev server
- `make test` → PHPUnit 0 tests, 0 failures (scaffold vide OK)

## Commit
`chore(infra): bootstrap Docker environment with PHP 8.3, Nginx, MySQL 8, Node 22`
