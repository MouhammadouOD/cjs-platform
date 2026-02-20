# CJS Platform - Suivi de Progression

## IMPORTANT : Ce fichier doit être mis à jour à chaque fin de phase ET à chaque interruption
## En cas d'arrêt brusque : noter "Arrêt à : [étape]" dans la section "Dernière action"

---

## Statut Global : 🔄 Phases 0-5 terminées — Phase 6 Landing Page en cours

## Phases

| Phase | Nom | Statut | Tests | Commit |
|-------|-----|--------|-------|--------|
| 0 | Infrastructure Docker + Frontend Foundation | ✅ Terminé | 🟢 43 FE tests | 442294d |
| 1 | Modèles & Base de données | ✅ Terminé | 🟢 20 BE tests | 099c6ce |
| 2 | Auth API | ✅ Terminé | 🟢 17 BE tests | 2e445d0 |
| 3 | Membres CRUD API | ✅ Terminé | 🟢 24 BE tests | 2e445d0 |
| 4 | Frontend Foundation (stores/router) | ✅ Inclus dans Ph.0 | 🟢 | - |
| 5 | Composants UI Library | ✅ Terminé | 🟢 16 FE tests | 3beed00 |
| 6 | Landing Page + Auth Views | ✅ Terminé | 🟢 63 FE tests | - |
| 7 | Dashboard + Membres Views | ✅ Terminé | 🟢 73 FE tests | - |
| 8 | Sécurité & Polish | ✅ Terminé | 🟢 73 FE / 67 BE | - |
| 9 | Bonus Features | 🔄 En cours | ❌ | - |

## Légende
- ⏳ À faire | 🔄 En cours | ✅ Terminé
- ❌ Tests non écrits | 🟡 Tests RED | 🟢 Tests GREEN

---

## État des tests (dernière vérification)
- **Backend PHPUnit** : 61 tests GREEN (156 assertions)
  - Unit/Models : 18 tests (UserModelTest x7, MembreModelTest x11)
  - Feature/Auth : 17 tests (RegisterTest x8, LoginTest x6, LogoutTest x3)
  - Feature/Membre : 21 tests (Index x6, Store x6, Update x5, Destroy x4)
  - Feature/Dashboard : 3 tests
- **Frontend Vitest** : 59 tests GREEN
  - unit/stores/auth.store.test.ts : 12 tests
  - unit/utils/validators.test.ts : 31 tests
  - components/BaseButton.test.ts : 10 tests
  - components/BaseInput.test.ts : 6 tests

---

## Commits (git log --oneline)
```
3beed00 feat(ui): implement base component library with Vitest tests
2e445d0 feat(auth): implement register/login/logout/user endpoints with Sanctum (TDD)
099c6ce feat(database): add User and Membre models with migrations, factories, scopes (TDD)
442294d chore(infra): bootstrap Docker environment and Vue.js SPA foundation
```

---

## Ce qui est fait

### Backend (Laravel 11 + Sanctum) ✅
- `bootstrap/app.php` : API routes, Sanctum statefulApi, JSON exception handlers (401/403)
- `routes/api.php` : POST /auth/register|login, GET|POST /auth/user|logout, GET /dashboard/stats, apiResource /membres
- `app/Models/User.php` : HasApiTokens, fillable (name/prenom/email/password/role), membre() hasOne
- `app/Models/Membre.php` : fillable complet, competences cast array, scopeActif/Inactif/Search
- `app/Http/Controllers/Api/AuthController.php` : register (crée user + membre), login, user, logout
- `app/Http/Controllers/Api/DashboardController.php` : stats (total/actifs/inactifs/villes)
- `app/Http/Controllers/Api/MembreController.php` : index (pagination 10/pg, ?q=, ?statut=), store, show, update, destroy
- `app/Http/Requests/Auth/RegisterRequest.php` : password strength rules
- `app/Http/Requests/Membre/StoreMembreRequest.php` + `UpdateMembreRequest.php`
- `app/Http/Resources/UserResource.php` + `MembreResource.php`
- `app/Policies/MembrePolicy.php` : admin=all, membre=update own, delete=admin only
- `database/migrations/` : users (+ prenom/role), membres (user_id nullable FK), personal_access_tokens
- `database/factories/` : UserFactory, MembreFactory (données sénégalaises)
- `database/seeders/` : UserSeeder (admin@cjs.sn / Admin@1234), MembreSeeder

### Frontend (Vue 3 + Pinia) ✅
- `src/stores/` : auth.store.ts, membres.store.ts, notification.store.ts
- `src/services/` : api.ts (Axios Bearer), auth.service.ts, membres.service.ts, dashboard.service.ts
- `src/router/index.ts` : routes + requiresAuth/requiresGuest guards
- `src/types/` : auth.types.ts, membre.types.ts, api.types.ts
- `src/utils/` : validators.ts (12 validators), formatters.ts
- `src/components/common/` : BaseButton, BaseInput, BaseModal, BaseTable, BasePagination, BaseAlert, BaseCard, BaseSpinner, NotificationToast
- `src/components/layout/AppNavbar.vue` : tricolor bar, sticky, hamburger mobile, logout ⚠️ NON COMMITÉ

---

## Phase 6 - Ce qui reste à faire

### Fichiers à créer (Phase 6)

#### Layout
- `src/components/layout/AppFooter.vue` : liens, contact Dakar, copyright CJS
- `src/components/layout/AppSidebar.vue` (pour le dashboard)

#### Landing sections (voir screenshots dans `ressources/`)
- `src/components/landing/HeroSection.vue` : pleine hauteur, 2 colonnes, stats row (500+ membres, etc), floating "+45% croissance" card
- `src/components/landing/FeaturesSection.vue` : 3 cards (Gestion Membres/vert, Suivi/jaune, Talents/rouge)
- `src/components/landing/AboutSection.vue` : 2 colonnes, photo + texte avec bullet points verts
- `src/components/landing/StatsSection.vue` : section CTA fond vert

#### Views
- `src/views/LandingView.vue` : assembler toutes les sections landing
- `src/views/LoginView.vue` : form email+password, "Se souvenir de moi", redirect post-login
- `src/views/RegisterView.vue` : form 2 cols (Prenom|Nom), password avec règles visuelles, terms checkbox

#### App.vue
- Intégrer `<AppNavbar>` et `<NotificationToast>` dans `App.vue`
- Ajouter `<RouterView>` avec transition de page

#### Composable
- `src/composables/useForm.ts` : validationRules, errors, isSubmitting, handleSubmit

### Design références
- Screenshots dans `ressources/landing_1.png` à `landing_4.png`, `login_page.png`, `register_page.png`
- Palette : cjs-vert #00853F, cjs-jaune #FDEF42, cjs-rouge #E31B23, navy #1a2332

---

## Phase 7 - À venir après Phase 6

Fichiers à créer :
- `src/views/DashboardView.vue` : 4 stat cards, members récents, welcome message
- `src/views/MembresView.vue` : orchestration search + filter + table + pagination + modal CRUD
- `src/components/dashboard/StatsCards.vue` + `RecentActivity.vue`
- `src/components/membres/MembresTable.vue`, `MembreForm.vue`, `MembreSearchBar.vue`, `MembreFilterTabs.vue`

---

## Problèmes connus / Notes importantes
- MySQL port externe : 3307 (pas 3306, conflit local)
- Docker npm : `npm install -g npm@11` requis dans la commande frontend (npm 10.9.x dans node:22-alpine incompatible avec package-lock.json v3)
- PHP/Composer NON installés localement — tout via Docker
- Les tests PHPUnit utilisent SQLite in-memory (voir phpunit.xml)
- `user_id` sur la table `membres` est NULLABLE (membres peuvent exister sans compte user)
- Pas de "Co-Authored-By: Claude" dans les commits

---

## Dernière action
Phase 7 terminée — Dashboard stats, gestion complète des Membres (CRUD), recherche, filtrage, pagination et tests unitaires de composants.
Prochaine étape : Phase 8 — Sécurité (RBAC frontend), gestion fine des erreurs et polish UI final.

---

## Protocole de reprise de session

1. Lire ce fichier progress.md
2. Lire `.context/MEMORY.md` pour la mémoire globale
3. Exécuter `git log --oneline -5` → confirmer les commits listés ci-dessus
4. Exécuter `make ps` (ou `docker compose ps`) → si containers éteints, `make up`
5. Exécuter `make test` → confirmer 61 tests GREEN
6. Exécuter `cd frontend && npm run test:unit` → confirmer 59 tests GREEN
7. Exécuter `git status` → voir le fichier non commité (AppNavbar.vue)
8. Continuer Phase 6 : commiter AppNavbar, puis créer AppFooter, sections landing, views, etc.

**Specs Phase 6** : `.context/specs/phase-6-landing-auth-views.md`
