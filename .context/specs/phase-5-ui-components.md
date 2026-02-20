# Specs Phase 5 - Bibliothèque Composants UI

## Composants à créer (avec tests Vitest)

### BaseButton.vue
Props : `variant` (primary|secondary|danger|ghost), `size` (sm|md|lg), `loading`, `disabled`, `type`
Emits : `click`
- Affiche spinner `data-testid="spinner"` quand loading=true
- Désactivé quand loading OU disabled
- Classes : primary=bg-cjs-vert, danger=bg-cjs-rouge, ghost=transparent+border
Tests : render slot, emit click, no emit quand disabled, spinner quand loading, classes par variant

### BaseInput.vue
Props : `modelValue`, `label`, `type` (text|email|password|date|tel), `error`, `placeholder`, `required`, `name`
Emits : `update:modelValue`, `blur`
- Border rouge + `data-testid="input-error"` quand error fourni
- v-model natif
Tests : label visible, emit modelValue, error message, border-cjs-rouge quand error

### BaseModal.vue
Props : `modelValue` (bool), `title`, `size` (sm|md|lg)
Emits : `update:modelValue`, `confirm`, `cancel`
- Backdrop click → ferme
- Touche Escape → ferme
- Focus trap à l'intérieur
- Transition fade
Tests : visible quand modelValue=true, ferme sur backdrop click, ferme sur Escape

### BaseTable.vue
Props : `columns` ([{key, label, sortable?}]), `rows`, `loading`
Emits : `sort`
- `data-testid="skeleton-row"` quand loading=true
- En-têtes cliquables si sortable
Tests : N rows rendus, skeleton quand loading, header count, sort emit

### BasePagination.vue
Props : `currentPage`, `lastPage`, `total`, `perPage`
Emits : `change`
- Cachée si lastPage <= 1
- Prev désactivé si page 1, Next désactivé si dernière page
Tests : emit change, pas rendu si 1 page, disabled states

### BaseAlert.vue
Props : `type` (success|error|warning|info), `message`, `dismissible`, `duration`
Emits : `dismiss`
- Classes couleur par type
- Dismiss button si dismissible=true
Tests : message visible, dismiss emit, classes par type

### BaseCard.vue
Props : `title`, `subtitle`, `icon`, `loading`
Slots : default, actions
- Skeleton quand loading=true

### BaseSpinner.vue
Props : `size` (sm|md|lg), `color`
- SVG ou div animé

## notification.store.ts
```typescript
notifications: Notification[]
add(notification) : ajoute avec id = crypto.randomUUID()
remove(id)        : retire de la liste
success/error/warning/info : shortcuts add()
// Auto-remove après duration (défaut 4000ms, 0 = pas d'auto-remove)
```

## useForm composable
```typescript
useForm({ initialValues, validationRules })
→ { form, errors, validate(), isSubmitting, resetForm() }
// validate() retourne true si 0 erreurs
// chaque rule est (value) => string|null
```

## Commit
`feat(ui): implement base component library (Button, Input, Modal, Table, Pagination, Alert, Card, Spinner) with Vitest tests`
