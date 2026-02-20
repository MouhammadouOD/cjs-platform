# Specs Phase 3 - Membres CRUD API (TDD Feature Tests)

## Endpoints
```
GET    /api/membres          → 200 PaginatedMembres  (auth)
POST   /api/membres          → 201 {message, data}   (auth)
GET    /api/membres/{id}     → 200 {data}            (auth)
PUT    /api/membres/{id}     → 200 {message, data}   (auth, policy)
DELETE /api/membres/{id}     → 200 {message}         (auth, admin only)
GET    /api/dashboard/stats  → 200 {data: stats}     (auth)
```

## Format Réponse Liste
```json
{
  "data": [...],
  "meta": { "current_page": 1, "total": 50, "per_page": 10, "last_page": 5 },
  "links": { "first": "...", "last": "...", "prev": null, "next": "..." }
}
```

## Paramètres Query String
- `?q=Diallo` : recherche dans nom, prenom, email, ville
- `?statut=actif` ou `?statut=inactif` : filtre
- `?page=2` : pagination (10 par page)

## Tests Feature AVANT implémentation

### MembreIndexTest.php
- pagination 10/page par défaut
- search ?q= retourne résultats filtrés
- filter ?statut=actif retourne seulement actifs
- 401 sans authentification

### MembreStoreTest.php
- admin crée membre → 201, assertDatabaseHas
- email dupliqué → 422
- XSS dans nom : `<script>` stripped → assertDatabaseMissing le payload XSS

### MembreUpdateTest.php
- admin peut modifier n'importe quel membre → 200
- membre peut modifier son propre profil → 200
- membre ne peut pas modifier un autre → 403

### MembreDestroyTest.php
- admin supprime → 200, assertDatabaseMissing
- membre tente suppression → 403, assertDatabaseHas
- DELETE id inexistant → 404

### DashboardStatsTest.php
- 7 actifs + 3 inactifs → total=10, actifs=7, inactifs=3

### SecurityTest.php (partiel ici, complet phase 8)
- SQL injection dans ?q= → 200, data vide (pas de fuite)
- Rate limiting auth → 429 après 10 tentatives

## MembrePolicy
```php
update(User $user, Membre $membre): bool
  → $user->role === 'admin' || $user->id === $membre->user_id

delete(User $user, Membre $membre): bool
  → $user->role === 'admin'
```

## MembreController::sanitize()
```php
strip_tags() sur : nom, prenom, telephone, ville, adresse
```

## StoreMembreRequest validation
```php
'nom'            => ['required', 'string', 'max:100']
'prenom'         => ['required', 'string', 'max:100']
'email'          => ['required', 'email', 'unique:membres']
'telephone'      => ['nullable', 'string', 'max:20']
'ville'          => ['nullable', 'string', 'max:100']
'competences'    => ['nullable', 'array', 'max:10']
'competences.*'  => ['string', 'max:50']
'statut'         => ['required', 'in:actif,inactif']
'date_naissance' => ['nullable', 'date', 'before:today']
'adresse'        => ['nullable', 'string', 'max:500']
```

## Dashboard Stats
```php
[
  'total_membres'        => Membre::count(),
  'membres_actifs'       => Membre::actif()->count(),
  'membres_inactifs'     => Membre::inactif()->count(),
  'nouveaux_ce_mois'     => Membre::whereMonth('created_at', now()->month)->count(),
  'villes_representation'=> Membre::whereNotNull('ville')->distinct('ville')->count(),
]
```

## Commit
`feat(membres): implement full CRUD API with pagination, search, filter, authorization policy (TDD)`
