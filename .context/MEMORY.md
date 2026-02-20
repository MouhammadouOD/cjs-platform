# CJS Platform - Mémoire Projet

## Projet
Test technique Volkeno - Consortium Jeunesse Sénégal
Plateforme de gestion des membres (fullstack SPA + API REST)
Dossier : `/Users/macbook/Desktop/cjs-platform/`
PDF cahier des charges : `/Users/macbook/Desktop/test_volkeno/Test developpeur.pdf`
Designs (screenshots) : `/Users/macbook/Desktop/cjs-platform/ressources/`

## Stack
- Frontend : Vue 3 + Vite + TypeScript + Pinia + Vue Router + Tailwind CSS → port 5173
- Backend  : Laravel 11 + Sanctum (token) → port 8000
- DB       : MySQL 8 → port 3306
- Tests BE : PHPUnit (TDD)
- Tests FE : Vitest + Vue Test Utils
- Docker   : PHP 8.3-fpm + Nginx + MySQL 8 + Node 22 (PHP non installé localement)

## Couleurs Design
- Vert  #00853F → cjs-vert (primary)
- Jaune #FDEF42 → cjs-jaune (secondary)
- Rouge #E31B23 → cjs-rouge (danger)
- Navy  #1a2332 → footer/sidebar

## Auth
Laravel Sanctum token-based (pas cookie). Token stocké localStorage clé `cjs_token`.
Axios envoie `Authorization: Bearer {token}` via intercepteur.

## API Routes
```
POST /api/auth/register | login
POST /api/auth/logout (auth)
GET  /api/auth/user (auth)
GET  /api/dashboard/stats (auth)
GET|POST /api/membres (auth) ?q=search&statut=actif|inactif&page=N
GET|PUT|DELETE /api/membres/{id} (auth, DELETE admin only)
```

## Modèles DB
users : id, name, prenom, email, password, role(admin|membre), timestamps
membres : id, user_id(FK), nom, prenom, email, telephone, ville, competences(JSON), statut(actif|inactif), date_naissance, adresse, timestamps

## Commandes Clés
```bash
make up              # Démarrer Docker
make install         # Première install
make test            # PHPUnit
make fe-test         # Vitest (npm run test:unit depuis frontend/)
make migrate-fresh   # Reset DB
make shell           # Shell PHP container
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
8. Reprendre là où la session s'est arrêtée (TDD : test d'abord)

### Règles de mise à jour des specs :
- Si une implémentation **diffère** de la spec (architecture, noms de fichiers, logique), METTRE À JOUR la spec correspondante dans `.context/specs/phase-X.md`
- Si une phase est **terminée**, mettre à jour `.context/progress.md` : statut ✅, noter les fichiers créés, le commit hash
- Si une phase est **en cours** lors d'une interruption, noter dans `progress.md` : "Arrêt brusque à : [description de l'étape]"
- Les specs sont des documents vivants — elles doivent toujours refléter la réalité du code, pas le plan initial

### Avant chaque commit :
- S'assurer que les tests passent (`make test` et/ou `npm run test:unit`)
- Mettre à jour `progress.md` avec le statut de la phase
- Format commit : `type(scope): description` (sans mention IA)
