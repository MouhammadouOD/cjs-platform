# Specs Phase 1 - Modèles & Base de Données (TDD)

## Objectif
Modèles Eloquent testés, migrations créées, factories et seeders fonctionnels.

## TDD Sequence
1. Écrire tests Unit → RED
2. Créer migrations → GREEN
3. Implémenter modèles → GREEN
4. Écrire factories + seeders
5. Commit

## Tests à écrire AVANT l'implémentation

### UserModelTest.php
- `test_user_has_fillable_attributes` : ['name','prenom','email','password','role']
- `test_password_is_hidden` : 'password' absent de toArray()
- `test_password_is_hashed_via_cast` : password_verify() retourne true
- `test_user_has_membre_relationship` : instanceof HasOne

### MembreModelTest.php
- `test_membre_has_required_fillable_attributes` : 10 champs
- `test_competences_is_cast_to_array` : assertIsArray après création
- `test_membre_belongs_to_user` : instanceof BelongsTo
- `test_membre_scopeActif_filters_correctly` : 3 actifs créés → count() = 3
- `test_membre_scopeInactif_filters_correctly` : 2 inactifs créés → count() = 2
- `test_membre_scopeSearch_finds_by_nom_or_email` : search('Diallo') retourne 1

## Migration users (modifier la migration Laravel par défaut)
Ajouter : `$table->string('prenom');` et `$table->enum('role', ['admin','membre'])->default('membre');`

## Migration membres (nouvelle)
```php
$table->id();
$table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
$table->string('nom');
$table->string('prenom');
$table->string('email')->unique();
$table->string('telephone', 20)->nullable();
$table->string('ville')->nullable();
$table->json('competences')->nullable();
$table->enum('statut', ['actif','inactif'])->default('actif');
$table->date('date_naissance')->nullable();
$table->text('adresse')->nullable();
$table->timestamps();
```

## Seeders
- UserSeeder : 1 admin (admin@cjs.sn / password), 20 membres
- MembreSeeder : 50 membres (35 actifs, 15 inactifs) avec des villes sénégalaises

## Configuration phpunit.xml (SQLite in-memory pour tests rapides)
```xml
<env name="DB_CONNECTION" value="sqlite"/>
<env name="DB_DATABASE" value=":memory:"/>
<env name="BCRYPT_ROUNDS" value="4"/>
```

## Commit
`feat(database): add User and Membre models with migrations, factories, scopes (TDD)`
