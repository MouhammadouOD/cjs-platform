# CJS Platform - Mémoire Projet

## Projet
Test technique Volkeno - Consortium Jeunesse Sénégal
Plateforme de gestion des membres (fullstack SPA + API REST)
Dossier : `/Users/macbook/Desktop/cjs-platform/`
PDF cahier des charges : `/Users/macbook/Desktop/cjs-platform/ressources/Test developpeur.pdf`
Designs (screenshots) : `/Users/macbook/Desktop/cjs-platform/ressources/`

## Stack
- Frontend : Vue 3 + Vite + TypeScript + Pinia + Vue Router + Tailwind CSS → port 5173
- Backend  : Laravel 11 + Sanctum (token) → port 8000
- DB       : MySQL 8 → port 3307 (3306 pris localement)
- Tests BE : PHPUnit (TDD) — SQLite in-memory en test
- Tests FE : Vitest + Vue Test Utils
- Docker   : PHP 8.3-fpm + Nginx + MySQL 8 + Node 22 (PHP NON installé localement)

## Couleurs Design
- Vert  #00853F → cjs-vert (primary)
- Jaune #FDEF42 → cjs-jaune (secondary)
- Rouge #E31B23 → cjs-rouge (danger)
- Navy  #1a2332 → footer/sidebar

## Auth
Laravel Sanctum token-based (pas cookie). Token stocké localStorage clé `cjs_token`.
Axios envoie `Authorization: Bearer {token}` via intercepteur.
Admin par défaut : admin@cjs.sn / Admin@1234 (créé par UserSeeder)

## API Routes
```
POST /api/auth/register | login
POST /api/auth/logout (auth)
GET  /api/auth/user (auth)
GET  /api/dashboard/stats (auth)
GET|POST /api/membres (auth) ?q=search&statut=actif|inactif&page=N
GET|PUT|DELETE /api/membres/{id} (auth, DELETE admin only)
GET /api/health
```

## Modèles DB
```
users : id, name, prenom, email, password, role(admin|membre default), timestamps
membres : id, user_id(FK nullable), nom, prenom, email, telephone, ville,
          competences(JSON), statut(actif|inactif default actif), date_naissance, adresse, timestamps
personal_access_tokens : (Sanctum standard)
```

## Commandes Clés
```bash
make up              # Démarrer Docker
make install         # Première install (ne recrée PAS Laravel - déjà installé)
make test            # PHPUnit (61 tests)
make fe-test         # Vitest (59 tests) — ou: cd frontend && npm run test:unit
make migrate-fresh   # Reset DB + seed
make shell           # Shell PHP container
docker compose ps    # Vérifier les containers
```

## Convention Commits
- PAS de "Co-Authored-By: Claude" ou mention IA dans les commits
- Format : `type(scope): description`

## Progression → voir .context/progress.md
## Specs détaillées → voir .context/specs/phase-X.md

## Environnement Système
- macOS Darwin 21.6.0
- Node 22.15.0, npm 11.3.0
- Docker 24.0.6, Docker Compose v2.22.0 (démarrer Docker Desktop avant `make up`)
- Git 2.52.0
- PHP/Composer/Laravel : NON installés localement (tout via Docker)

## Problèmes résolus (à retenir)
- Port MySQL : 3307 externe (conflit avec MySQL local sur 3306)
- npm docker : `npm install -g npm@11` dans la commande frontend (npm 10.9.x incompatible)
- Controller.php : ajouter `use AuthorizesRequests;` (manquant en Laravel 11)
- package-lock.json : supprimer si créé avec npm 11 host et container a npm 10
- Bootstrap/app.php : `withMiddleware($m->statefulApi())` + handlers JSON pour AuthorizationException

---

## PROTOCOLE DE REPRISE DE SESSION (tout modèle IA)

### Si la session précédente s'est arrêtée brusquement :
1. Lire ce fichier MEMORY.md
2. Lire `.context/progress.md` → identifier phase en cours et dernière action
3. Lire `.context/specs/phase-X.md` de la phase en cours
4. Exécuter `git log --oneline -10` pour voir les derniers commits
5. Exécuter `make ps` → si containers éteints, `make up`
6. Exécuter `make test` (backend) et `cd frontend && npm run test:unit` (frontend)
7. Vérifier si des fichiers ont été créés mais pas commités : `git status`
8. Reprendre là où la session s'est arrêtée

### Règles de mise à jour des specs :
- Si une implémentation **diffère** de la spec, METTRE À JOUR la spec correspondante
- Si une phase est **terminée**, mettre à jour `progress.md` : statut ✅
- Si une phase est **en cours** lors d'une interruption, noter : "Arrêt brusque à : [étape]"
- Les specs sont des documents vivants

### Avant chaque commit :
- S'assurer que les tests passent (`make test` et/ou `npm run test:unit`)
- Mettre à jour `progress.md` avec le statut de la phase
- Format commit : `type(scope): description` (sans mention IA)
