# Specs Phase 8 - Sécurité & Polish

## Backend

### Exception Handler (app/Exceptions/Handler.php)
```php
// En mode prod (APP_DEBUG=false), jamais de stack trace
ModelNotFoundException     → 404 {"message": "Ressource introuvable."}
AuthorizationException     → 403 {"message": "Action non autorisée."}
ValidationException        → 422 {"message": "Données invalides.", "errors": {...}}
Throwable (prod)           → 500 {"message": "Erreur serveur."}
// En dev : retour normal avec détails
```

### Rate Limiting
```php
// bootstrap/app.php
RateLimiter::for('auth', fn($req) =>
  Limit::perMinute(10)->by($req->ip())
       ->response(fn() => response()->json(['message' => 'Trop de tentatives. Réessayez dans 1 minute.'], 429))
);
// Appliqué sur : POST /api/auth/register ET POST /api/auth/login
```

### XSS Protection
- `strip_tags()` dans MembreController::sanitize() sur : nom, prenom, telephone, ville, adresse
- Jamais de v-html côté frontend sur des données utilisateur

### SQL Injection
- Couvert automatiquement par Eloquent ORM (parameterized queries PDO)
- Les scopes `search()` utilisent `->where('nom', 'like', "%{$term}%")` (pas de raw SQL)
- Tester explicitement dans SecurityTest.php

### Security Headers (nginx default.conf)
```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
```

### Password Hashing
- Laravel cast 'password' => 'hashed' (bcrypt par défaut, 10 rounds en prod, 4 en test)
- Vérification : password_verify() dans tests

## Tests SecurityTest.php
```php
test_unauthenticated_requests_return_401          → GET /api/membres, /api/dashboard/stats, /api/auth/user
test_auth_routes_are_rate_limited                 → 11ème tentative → 429
test_member_cannot_delete_another_membre          → 403
test_error_responses_never_expose_stack_traces    → APP_DEBUG=false, 500 → JSON sans 'trace'/'file'/'line'
test_search_does_not_allow_sql_injection          → q="' OR '1'='1" → data vide
test_xss_payload_is_stripped_from_nom             → <script> absent de la DB
```

## Frontend

### Axios Interceptors
- 401 → clearAuth() + redirect login (empêche accès avec token expiré)
- Jamais de données sensibles hors token dans localStorage

### Vue Router Guards
- requiresAuth + !isAuthenticated → redirect login avec ?redirect=
- requiresGuest + isAuthenticated → redirect dashboard

### Template Vue
- v-text plutôt que v-html pour données utilisateur
- Propriétés CSS inline avec :style seulement pour des valeurs numériques (pas de innerHTML)

## Commit
`feat(security): add rate limiting, exception handling, XSS/SQL injection protection, security headers`
