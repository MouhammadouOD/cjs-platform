# Specs Phase 4 - Frontend Foundation

## Objectif
Vue 3 SPA avec routing, stores, services, types, et palette de couleurs CJS.
Aucune vue business, juste le skeleton.

## Dépendances npm
```json
{
  "dependencies": {
    "vue": "^3.4",
    "vue-router": "^4.3",
    "pinia": "^2.1",
    "axios": "^1.6",
    "@vueuse/core": "^10.9"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0",
    "vite": "^5.2",
    "typescript": "^5.4",
    "tailwindcss": "^3.4",
    "autoprefixer": "^10.4",
    "postcss": "^8.4",
    "@vue/test-utils": "^2.4",
    "vitest": "^1.5",
    "jsdom": "^24.0",
    "@vitest/coverage-v8": "^1.5"
  }
}
```

## tailwind.config.ts - Couleurs CJS
```typescript
colors: {
  cjs: {
    vert:  { DEFAULT: '#00853F', light: '#00a84f', dark: '#006830' },
    jaune: { DEFAULT: '#FDEF42', light: '#fef566', dark: '#e6d800' },
    rouge: { DEFAULT: '#E31B23', light: '#e84851', dark: '#b8151c' },
  },
  primary:   '#00853F',
  secondary: '#FDEF42',
  danger:    '#E31B23',
},
// Safelist pour classes dynamiques
safelist: [
  'bg-cjs-vert', 'bg-cjs-jaune', 'bg-cjs-rouge',
  'text-cjs-vert', 'text-cjs-rouge', 'border-cjs-vert', 'border-cjs-rouge',
  'bg-green-100', 'bg-red-100', 'text-green-700', 'text-red-700',
]
```

## Vue Router - Routes
```typescript
{ path: '/',          name: 'landing',   meta: { requiresGuest: true } }
{ path: '/login',     name: 'login',     meta: { requiresGuest: true } }
{ path: '/register',  name: 'register',  meta: { requiresGuest: true } }
{ path: '/dashboard', name: 'dashboard', meta: { requiresAuth: true } }
{ path: '/membres',   name: 'membres',   meta: { requiresAuth: true } }
{ path: '/:pathMatch(.*)*', name: 'not-found' }
```

Guard `beforeEach` :
- Si token sans user → appel `authStore.fetchUser()`
- requiresAuth + !isAuthenticated → redirect login
- requiresGuest + isAuthenticated → redirect dashboard

## Auth Store - État
```typescript
user: User | null          // données utilisateur
token: string | null       // lu depuis localStorage 'cjs_token'
loading: boolean
error: string | null
isAuthenticated: computed  // !!token && !!user
isAdmin: computed          // role === 'admin'
fullName: computed         // prenom + ' ' + name
```

## Axios Instance (api.ts)
- baseURL = `${VITE_API_URL}/api`
- Request interceptor : `Authorization: Bearer {token}`
- Response interceptor : 401 → clearAuth() + redirect login

## Types TypeScript

### auth.types.ts
```typescript
interface User { id, name, prenom, email, role: 'admin'|'membre' }
interface LoginCredentials { email, password }
interface RegisterPayload { name, prenom, email, password, password_confirmation }
interface AuthResponse { message, data: User, token }
```

### membre.types.ts
```typescript
type MembreStatut = 'actif' | 'inactif'
type MembreFilter = 'all' | MembreStatut
interface Membre { id, nom, prenom, email, telephone?, ville?, competences?: string[], statut, date_naissance?, adresse?, created_at, updated_at }
interface PaginationMeta { current_page, total, per_page, last_page }
interface PaginatedMembres { data: Membre[], meta: PaginationMeta, links }
```

### api.types.ts
```typescript
interface ApiResponse<T> { data: T, message?: string }
interface DashboardStats { total_membres, membres_actifs, membres_inactifs, nouveaux_ce_mois, villes_representation }
```

## Tests Vitest
- `auth.store.test.ts` : initialisation, isAuthenticated, setAuth, clearAuth, login mock
- `validators.test.ts` : required, isEmail, minLength, hasUppercase, mapServerErrors

## Commit
`feat(frontend): bootstrap Vue 3 SPA with Pinia, Vue Router guards, Axios interceptors, Tailwind CJS palette`
