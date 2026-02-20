# Specs Phase 7 - Dashboard + Gestion Membres

## DashboardView.vue

### Layout
- AppLayout.vue wrapping (sidebar + header + main)
- Header : "Bonjour, {user.prenom} 👋" + date du jour

### StatsCards.vue (grid 4 colonnes responsive)
```
[Total Membres] [Membres Actifs] [Membres Inactifs] [Nouveaux ce mois]
Icônes : Users   UserCheck        UserX              UserPlus
Couleurs: cjs-vert cjs-vert        cjs-rouge         cjs-jaune
```
- Loading skeleton si stats en cours de chargement
- Fetch `GET /api/dashboard/stats` au mount

### AppSidebar.vue
- Logo CJS
- Navigation : Dashboard, Membres
- Info utilisateur connecté + bouton Déconnexion
- Responsive : cachée sur mobile, hamburger dans le header

---

## MembresView.vue

### Layout
```
[Header: "Gestion des Membres"] [Bouton "+ Ajouter" (admin only)]
[MembreSearchBar]
[MembreFilterTabs: Tous | Actifs | Inactifs]
[MembresTable (loading skeleton)]
[BasePagination]
[BaseModal > MembreForm] (create/edit)
[Dialog de confirmation suppression]
```

### membres.store.ts
```typescript
membres: Membre[]
loading: boolean
meta: PaginationMeta
search: string      // debounce 300ms → fetchMembres(1)
filter: MembreFilter // 'all' | 'actif' | 'inactif'

fetchMembres(page)  // GET /api/membres avec params
createMembre(data)  // POST /api/membres
updateMembre(id, data) // PUT /api/membres/{id}
deleteMembre(id)    // DELETE /api/membres/{id}
```

### MembresTable.vue
Colonnes : Nom/Prénom | Email | Ville | Téléphone | Compétences | Statut | Actions
- `data-testid="statut-badge"` : bg-green-100 text-green-700 (actif) ou bg-red-100 text-red-700 (inactif)
- `data-testid="edit-btn"` : émet @edit(membre)
- `data-testid="delete-btn"` : émet @delete(membre.id)
- `data-testid="skeleton-row"` : affiché quand loading=true (10 lignes)
- Compétences : badges inline, max 3 affichés + "+N autres"

### MembreSearchBar.vue
- BaseInput avec icône loupe
- debounce 300ms via @vueuse/core `useDebounceFn`
- Watch → membresStore.search = value → fetchMembres(1)

### MembreFilterTabs.vue
- 3 tabs : Tous | Actifs | Inactifs
- Tab actif : bg-cjs-vert text-white
- Au clic : membresStore.filter = value → fetchMembres(1)

### MembreForm.vue (dans BaseModal)
Mode create : POST /api/membres
Mode edit   : PUT /api/membres/{id}
Champs :
```
Nom* | Prénom*
Email* | Téléphone
Ville | Statut* (select: actif|inactif)
Date de naissance | Adresse (textarea)
Compétences (input tags avec bouton +)
```
Validation client complète (voir validators.ts)
Téléphone format sénégalais : `/^\+221\s?[0-9]{2}\s?[0-9]{3}\s?[0-9]{4}$/`
Date naissance : passée, âge minimum 16 ans

### Confirmation Suppression
- BaseModal simple avec message "Êtes-vous sûr de vouloir supprimer ce membre ?"
- Deux boutons : Annuler (ghost) + Supprimer (danger)
- Loading sur le bouton pendant la requête

### Pagination
- Afficher seulement si meta.last_page > 1
- Fetch automatique à chaque changement de page

## Tests composants
### MembresTable.test.ts
- N lignes rendues = membres.length
- skeleton quand loading=true
- badge vert/rouge selon statut
- emit edit avec le bon membre
- emit delete avec le bon id

### MembreForm.test.ts
- champs requis affichent erreur si soumis vides
- mode edit pré-remplit les champs
- emit submit avec les bonnes données

## Commit
`feat(dashboard): implement dashboard stats + full membres management (CRUD, search, filter, pagination)`
