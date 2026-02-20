# Specs Phase 9 - Bonus Features

## Bonus 1 - Animations & Transitions (+10 pts)

### Page Transitions (App.vue)
```vue
<RouterView v-slot="{ Component }">
  <Transition name="page" mode="out-in">
    <component :is="Component" />
  </Transition>
</RouterView>
```
CSS dans main.css :
```css
.page-enter-active, .page-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.page-enter-from { opacity: 0; transform: translateY(8px); }
.page-leave-to   { opacity: 0; transform: translateY(-8px); }
```

### Counter Animation (AboutSection.vue)
```typescript
// IntersectionObserver déclenche l'animation quand visible
// requestAnimationFrame incrémente le compteur sur 1.5s
function animateCounter(el, target) {
  const start = performance.now()
  const duration = 1500
  function update(now) {
    const progress = Math.min((now - start) / duration, 1)
    el.textContent = Math.round(progress * target)
    if (progress < 1) requestAnimationFrame(update)
  }
  requestAnimationFrame(update)
}
```

### Modal Transition
```css
.modal-enter-active { transition: all 0.3s ease; }
.modal-enter-from   { opacity: 0; transform: scale(0.95); }
.modal-leave-to     { opacity: 0; transform: scale(0.95); }
```

## Bonus 2 - API Documentation Swagger (+10 pts)

Package : `darkaonline/l5-swagger`
URL : `http://localhost:8000/api/documentation`

Annotations requises sur tous les controllers :
- `@OA\Info` dans un fichier dédié
- `@OA\Post` sur register, login
- `@OA\Get`, `@OA\Post`, `@OA\Put`, `@OA\Delete` sur MembreController
- `@OA\Get` sur DashboardController::stats
- `@OA\SecurityScheme` pour BearerAuth

## Bonus 3 - Internationalisation FR/EN (+10 pts)

Package : `vue-i18n@9`
```typescript
// src/i18n/index.ts
createI18n({ legacy: false, locale: localStorage.getItem('cjs_locale') ?? 'fr', messages: { fr, en } })
```

Fichiers :
- `src/i18n/locales/fr.json`
- `src/i18n/locales/en.json`

Clés obligatoires : nav.*, auth.*, membres.*, dashboard.*, common.*
Toggle langue dans AppNavbar : FR 🇫🇷 | EN 🇬🇧 (sauvegardé dans localStorage)

## Bonus 4 - Export PDF/Excel (+10 pts)

Packages backend :
- `maatwebsite/excel:^3.1` pour Excel
- `barryvdh/laravel-dompdf:^2.0` pour PDF

Endpoint :
```
GET /api/membres/export?format=pdf|excel&statut=actif|inactif
```

- Nécessite auth (admin recommended)
- Retourne fichier téléchargeable directement
- Vue Blade `resources/views/exports/membres-pdf.blade.php`
- Classe `app/Exports/MembresExport.php` (implements FromCollection)

Frontend - bouton dans MembresView.vue :
```typescript
window.open(`${apiUrl}/api/membres/export?format=${format}`, '_blank')
// Note: inclure token dans URL (query param) car window.open ne peut pas envoyer headers
// OU utiliser axios blob + URL.createObjectURL
```

## Bonus 5 - Notifications Email (+10 pts)

Mailables :
- `app/Mail/MemberCreatedMail.php` - envoyé à l'admin quand un membre est créé
- `app/Mail/MemberStatusChangedMail.php` - envoyé au membre quand son statut change

Config `.env` :
```
MAIL_MAILER=smtp  (ou log pour dev)
MAIL_FROM_ADDRESS=noreply@cjs.sn
MAIL_FROM_NAME="CJS Platform"
```

Dispatch dans MembreController :
```php
// Dans store()
Mail::to($adminEmail)->send(new MemberCreatedMail($membre));

// Dans update(), si statut change
if ($membre->isDirty('statut')) {
    Mail::to($membre->email)->send(new MemberStatusChangedMail($membre));
}
```

## Commit Messages
```
feat(bonus): add page transitions and IntersectionObserver counter animations
feat(docs): add L5-Swagger OpenAPI annotations for all endpoints
feat(i18n): add FR/EN internationalization with localStorage persistence
feat(export): add PDF and Excel export endpoint with frontend download button
feat(notifications): add welcome and status-change email notifications
```
