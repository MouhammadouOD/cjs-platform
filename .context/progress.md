# CJS Platform - Suivi de Progression

## IMPORTANT : Ce fichier doit être mis à jour à chaque fin de phase ET à chaque interruption
## En cas d'arrêt brusque : noter "Arrêt à : [étape]" dans la section "Dernière action"

---

## Statut Global : 🔄 Phases 1-3 terminées — Phase 5 UI Components à démarrer

## Phases

| Phase | Nom | Statut | Tests | Commit |
|-------|-----|--------|-------|--------|
| 0 | Infrastructure Docker + Frontend Foundation | ✅ Terminé | 🟢 43 tests | À faire (initial) |
| 1 | Modèles & Base de données | ✅ Terminé | 🟢 20 tests (BE) | feat(database) |
| 2 | Auth API | ✅ Terminé | 🟢 17 tests | feat(auth) |
| 3 | Membres CRUD API | ✅ Terminé | 🟢 24 tests | feat(membres) |
| 4 | Frontend Foundation (stores/router) | ✅ Inclus dans Ph.0 | 🟢 | - |
| 5 | Composants UI Library | ✅ Terminé | 🟢 16 tests | feat(ui) |
| 6 | Landing Page + Auth Views | ⏳ À faire | ❌ | - |
| 7 | Dashboard + Membres Views | ⏳ À faire | ❌ | - |
| 8 | Sécurité & Polish | ⏳ À faire | ❌ | - |
| 9 | Bonus Features | ⏳ À faire | ❌ | - |

## Légende
- ⏳ À faire | 🔄 En cours | ✅ Terminé
- ❌ Tests non écrits | 🟡 Tests RED | 🟢 Tests GREEN

---

## Phase 0 - Ce qui a été fait

### Fichiers créés
```
docker-compose.yml
docker/php/Dockerfile       # PHP 8.3-fpm + Composer
docker/php/php.ini
docker/nginx/default.conf   # Security headers inclus
docker/mysql/my.cnf
Makefile                    # Toutes commandes make
.gitignore
README.md
backend/.env.example
frontend/.env.example

# Vue.js 3 SPA
frontend/package.json       # + axios, @vueuse/core, tailwindcss
frontend/tailwind.config.ts # Palette CJS (vert/jaune/rouge)
frontend/postcss.config.js
frontend/vite.config.ts     # host 0.0.0.0, polling HMR
frontend/vitest.config.ts   # globals, coverage v8
frontend/src/assets/main.css

# TypeScript types
frontend/src/types/auth.types.ts
frontend/src/types/membre.types.ts
frontend/src/types/api.types.ts

# Services (API layer)
frontend/src/services/api.ts          # Axios + Bearer + 401 redirect
frontend/src/services/auth.service.ts
frontend/src/services/membres.service.ts
frontend/src/services/dashboard.service.ts

# Pinia stores
frontend/src/stores/auth.store.ts     # token/user/isAdmin/isAuthenticated
frontend/src/stores/membres.store.ts
frontend/src/stores/notification.store.ts

# Vue Router
frontend/src/router/index.ts          # Guards requiresAuth/requiresGuest

# Vues placeholder (à compléter phases 6-7)
frontend/src/views/LandingView.vue
frontend/src/views/LoginView.vue
frontend/src/views/RegisterView.vue
frontend/src/views/DashboardView.vue
frontend/src/views/MembresView.vue
frontend/src/views/NotFoundView.vue

# Composants
frontend/src/components/common/NotificationToast.vue

# Utils
frontend/src/utils/validators.ts    # 12 validators
frontend/src/utils/formatters.ts

# Tests (43 passent ✅)
frontend/tests/unit/stores/auth.store.test.ts   # 12 tests
frontend/tests/unit/utils/validators.test.ts    # 31 tests

# Context
.context/MEMORY.md
.context/progress.md
.context/specs/phase-0 à phase-9
```

### Notes importantes Phase 0
- Docker Desktop doit être démarré manuellement avant `make up`
- `make install` doit être lancé après `make up` (crée Laravel via Docker)
- Vue.js installé avec Node local (pas Docker) car Node 22 disponible localement
- Les specs dans `.context/specs/` décrivent l'implémentation prévue — à mettre à jour si divergence

### Dernière action
Phases 2+3 terminées - 61 tests PHPUnit GREEN total (20 Unit + 17 Auth + 24 Membres)

---

## Phase 1 - À venir

**Prochaines étapes :**
1. `make up` (démarrer Docker)
2. `make install` (installer Laravel via Docker)
3. Écrire tests Unit pour UserModel et MembreModel → RED
4. Créer migrations users + membres → GREEN
5. Implémenter models + scopes + factories + seeders
6. `make test` → confirmer GREEN
7. Commit : `feat(database): add User and Membre models with migrations, factories, scopes (TDD)`

**Specs :** `.context/specs/phase-1-database.md`
