# Specs Phase 2 - Auth API (TDD Feature Tests)

## Objectif
Endpoints d'authentification complets avec Sanctum token.

## Endpoints
```
POST /api/auth/register → 201 {message, data: UserResource, token}
POST /api/auth/login    → 200 {message, data: UserResource, token}
POST /api/auth/logout   → 200 {message}           [auth:sanctum]
GET  /api/auth/user     → 200 {data: UserResource} [auth:sanctum]
```

## Tests Feature AVANT implémentation

### RegisterTest.php
- `test_user_can_register_with_valid_data` → 201, assertDatabaseHas
- `test_password_is_hashed_in_database` → password_verify() true
- `test_register_fails_with_duplicate_email` → 422, errors.email
- `test_register_fails_with_weak_password` → 422, errors.password
- `test_register_fails_with_missing_required_fields` → 422

### LoginTest.php
- `test_user_can_login_with_valid_credentials` → 200, token dans réponse
- `test_login_fails_with_wrong_password` → 401, message "Identifiants incorrects."
- `test_login_fails_with_nonexistent_email` → 401
- `test_login_fails_with_missing_fields` → 422
- `test_authenticated_user_can_get_their_profile` → 200, email correspond

### LogoutTest.php
- `test_authenticated_user_can_logout` → 200, token révoqué en DB
- `test_unauthenticated_user_cannot_logout` → 401

## Validation RegisterRequest
```php
'name'     => ['required', 'string', 'max:100', 'regex:/^[\pL\s\-]+$/u']
'prenom'   => ['required', 'string', 'max:100', 'regex:/^[\pL\s\-]+$/u']
'email'    => ['required', 'email:rfc,dns', 'unique:users']
'password' => ['required', 'confirmed', Password::min(8)->letters()->mixedCase()->numbers()->symbols()]
```

## Middleware ForceJsonResponse
Force `Accept: application/json` sur toutes les routes API.
Enregistrer dans `bootstrap/app.php` avec alias `force.json`.

## CORS config (config/cors.php)
```php
'paths' => ['api/*'],
'allowed_origins' => [env('FRONTEND_URL', 'http://localhost:5173')],
'supports_credentials' => false,  // token-based, pas cookie
```

## UserResource retourne
```php
['id', 'name', 'prenom', 'email', 'role']
```

## Commit
`feat(auth): implement register/login/logout/user endpoints with Sanctum (TDD)`
