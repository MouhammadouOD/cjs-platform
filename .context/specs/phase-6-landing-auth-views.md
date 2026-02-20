# Specs Phase 6 - Landing Page + Pages Auth

## Design référence : ressources/landing_*.png + login_page.png + register_page.png

---

## Landing Page - Structure Complète

### AppNavbar.vue
- Fond blanc, ombre légère
- Logo : icône CJS SVG (vert+jaune+rouge) + "Consortium Jeunesse Sénégal"
- Liens nav : Fonctionnalités | À propos | Contact (smooth scroll)
- "Connexion" (lien texte gris)
- "Inscription" (bouton vert pill)
- Hamburger menu sur mobile

### HeroSection.vue (landing_1.png)
Layout 2 colonnes (lg:grid-cols-2)
**Colonne gauche :**
- Badge pill vert clair : "Plateforme de Gestion de la Jeunesse"
- H1 : "Ensemble pour l'épanouissement de la jeunesse sénégalaise"
- Paragraphe : "Une plateforme moderne pour gérer, suivre et accompagner les jeunes talents du Sénégal. Développez vos compétences, connectez-vous et construisez votre avenir."
- CTA : "Commencer gratuitement →" (bouton vert) + "Se connecter" (lien texte)
- Stats row :
  - "500+" vert + "Jeunes inscrits"
  - "50+" jaune/orange + "Programmes"
  - "98%" rouge + "Satisfaction"

**Colonne droite :**
- Image (photo jeunes au laptop, bg vert)
- Floating card : "+45% Croissance mensuelle" (blanc, shadow, icône flèche verte)

### FeaturesSection.vue (landing_2.png)
id="fonctionnalites"
- Fond blanc
- Titre centré : "Fonctionnalités Principales"
- Sous-titre : "Tout ce dont vous avez besoin pour gérer efficacement votre consortium"
- Grid 3 cartes :
  1. Icône users (cercle vert clair) | "Gestion des Membres" | "Créez, modifiez et gérez facilement les profils des jeunes membres. Suivi complet des compétences et des parcours."
  2. Icône chart (cercle jaune/ambre) | "Suivi & Statistiques" | "Tableaux de bord intuitifs avec filtres avancés et recherche pour suivre la progression de vos membres."
  3. Icône star/user (cercle rouge/rose) | "Développement des Talents" | "Programmes de formation, mentorat et opportunités pour développer les compétences des jeunes."

### AboutSection.vue (landing_3.png)
id="a-propos"
- Grid 2 colonnes
- **Gauche** : photo (jeune femme avec laptop, scène extérieure)
- **Droite** :
  - Titre : "À propos du Consortium"
  - §1 : "Le Consortium Jeunesse Sénégal est une initiative dédiée à l'épanouissement et au développement des compétences des jeunes sénégalais. Notre plateforme digitale facilite la gestion, le suivi et l'accompagnement de nos membres."
  - §2 : "Nous croyons en la puissance de la jeunesse sénégalaise et nous nous engageons à fournir les outils et les ressources nécessaires pour transformer les ambitions en réalité."
  - Bullets verts :
    - ● Plateforme 100% sécurisée et confidentielle
    - ● Interface intuitive et facile à utiliser
    - ● Support technique disponible 24/7

### CTASection.vue (landing_4.png - haut)
- Fond vert #00853F
- Titre blanc : "Prêt à rejoindre le mouvement ?"
- Sous-titre blanc : "Inscrivez-vous dès maintenant et commencez votre parcours avec le Consortium Jeunesse Sénégal"
- Bouton outline blanc : "Créer un compte gratuitement →"

### AppFooter.vue (landing_4.png - bas)
- Fond dark navy (#1a2332 ou similaire)
- Logo CJS + "Consortium Jeunesse Sénégal – Ensemble pour l'avenir"
- 3 colonnes :
  - Liens rapides : Fonctionnalités, À propos, Contact
  - Ressources : Documentation, Support, Blog
  - Contact : Dakar, Sénégal | contact@cjs.sn | +221 33 123 45 67
- Copyright : "© 2026 Consortium Jeunesse Sénégal. Tous droits réservés."

---

## Page de Connexion (login_page.png)

### Layout
- Fond : gradient pastel (vert clair top-left, jaune/pêche right)
- "← Retour à l'accueil" (lien en haut à gauche)
- Carte blanche centrée, shadow-lg, rounded-2xl, padding généreux
- Logo CJS centré en haut de la carte

### Contenu carte
- Titre : "Connexion"
- Sous-titre : "Accédez à votre espace Consortium Jeunesse Sénégal"
- Champ "Adresse email" : icône enveloppe + placeholder "votre.email@exemple.sn"
- Champ "Mot de passe" : icône cadenas + "Mot de passe oublié ?" (lien vert à droite)
- Checkbox : "Se souvenir de moi"
- Bouton : "Se connecter" (vert, full-width, rounded-lg)
- "Vous n'avez pas de compte ? Inscrivez-vous" (lien vert)
- Note grise : "Pour tester, utilisez n'importe quelle adresse email et mot de passe"

---

## Page d'Inscription (register_page.png)

### Layout
- Même fond gradient pastel
- "← Retour à l'accueil"
- Carte blanche centrée

### Contenu carte
- Logo CJS centré
- Titre : "Inscription"
- Sous-titre : "Rejoignez le Consortium Jeunesse Sénégal"
- 2 colonnes : "Prénom" (placeholder: Amadou) | "Nom" (placeholder: Diop)
- "Adresse email" : placeholder "votre.email@exemple.sn"
- "Mot de passe" : avec toggle afficher/masquer (icône œil)
- "Confirmer le mot de passe"
- Checkbox : "J'accepte les conditions d'utilisation et la politique de confidentialité"
- Bouton : "S'inscrire" (vert, full-width)
- "Vous avez déjà un compte ? Connectez-vous" (lien vert)

---

## Validation Login (côté client)
- email : required + isEmail → erreur sous le champ
- password : required + minLength(8)

## Validation Register (côté client)
- prenom : required, max 100
- nom : required, max 100
- email : required, isEmail
- password : required, minLength(8), hasUppercase, hasNumber, hasSymbol
- password_confirmation : required, matches(password)
- terms : must be checked (required checkbox)

## Commit
`feat(views): implement landing page responsive + login/register views matching Figma design`
