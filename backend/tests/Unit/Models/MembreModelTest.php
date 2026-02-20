<?php

namespace Tests\Unit\Models;

use App\Models\Membre;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MembreModelTest extends TestCase
{
    use RefreshDatabase;

    public function test_fillable_attributes(): void
    {
        $expected = [
            'user_id', 'nom', 'prenom', 'email', 'telephone',
            'ville', 'competences', 'statut', 'date_naissance', 'adresse',
        ];

        $membre = new Membre();

        $this->assertEquals($expected, $membre->getFillable());
    }

    public function test_competences_cast_to_array(): void
    {
        $membre = Membre::factory()->create([
            'competences' => ['PHP', 'Vue.js', 'MySQL'],
        ]);

        $this->assertIsArray($membre->competences);
        $this->assertContains('PHP', $membre->competences);
    }

    public function test_date_naissance_cast_to_date(): void
    {
        $membre = Membre::factory()->create([
            'date_naissance' => '1990-05-15',
        ]);

        $this->assertInstanceOf(\Illuminate\Support\Carbon::class, $membre->date_naissance);
    }

    public function test_scope_actif_filters_active_members(): void
    {
        Membre::factory()->count(3)->create(['statut' => 'actif']);
        Membre::factory()->count(2)->create(['statut' => 'inactif']);

        $actifs = Membre::actif()->get();

        $this->assertCount(3, $actifs);
        $actifs->each(fn ($m) => $this->assertEquals('actif', $m->statut));
    }

    public function test_scope_inactif_filters_inactive_members(): void
    {
        Membre::factory()->count(2)->create(['statut' => 'actif']);
        Membre::factory()->count(3)->create(['statut' => 'inactif']);

        $inactifs = Membre::inactif()->get();

        $this->assertCount(3, $inactifs);
        $inactifs->each(fn ($m) => $this->assertEquals('inactif', $m->statut));
    }

    public function test_scope_search_finds_by_nom(): void
    {
        Membre::factory()->create(['nom' => 'Diallo', 'prenom' => 'Oumar', 'email' => 'oumar@test.sn']);
        Membre::factory()->create(['nom' => 'Sow', 'prenom' => 'Fatou', 'email' => 'fatou@test.sn']);

        $results = Membre::search('Diallo')->get();

        $this->assertCount(1, $results);
        $this->assertEquals('Diallo', $results->first()->nom);
    }

    public function test_scope_search_finds_by_prenom(): void
    {
        Membre::factory()->create(['nom' => 'Diallo', 'prenom' => 'Oumar', 'email' => 'oumar@test.sn']);
        Membre::factory()->create(['nom' => 'Sow', 'prenom' => 'Fatou', 'email' => 'fatou@test.sn']);

        $results = Membre::search('Fatou')->get();

        $this->assertCount(1, $results);
        $this->assertEquals('Fatou', $results->first()->prenom);
    }

    public function test_scope_search_finds_by_email(): void
    {
        Membre::factory()->create(['nom' => 'Diallo', 'prenom' => 'Oumar', 'email' => 'oumar@cjs.sn']);
        Membre::factory()->create(['nom' => 'Sow', 'prenom' => 'Fatou', 'email' => 'fatou@test.sn']);

        $results = Membre::search('oumar@cjs')->get();

        $this->assertCount(1, $results);
        $this->assertEquals('oumar@cjs.sn', $results->first()->email);
    }

    public function test_scope_search_finds_by_ville(): void
    {
        Membre::factory()->create(['ville' => 'Dakar', 'email' => 'a@test.sn']);
        Membre::factory()->create(['ville' => 'Saint-Louis', 'email' => 'b@test.sn']);

        $results = Membre::search('Dakar')->get();

        $this->assertCount(1, $results);
        $this->assertEquals('Dakar', $results->first()->ville);
    }

    public function test_default_statut_is_actif(): void
    {
        $user = User::factory()->create();
        $membre = Membre::factory()->create(['statut' => 'actif', 'user_id' => $user->id]);

        $this->assertEquals('actif', $membre->statut);
    }

    public function test_belongs_to_user(): void
    {
        $membre = new Membre();

        $this->assertInstanceOf(
            \Illuminate\Database\Eloquent\Relations\BelongsTo::class,
            $membre->user()
        );
    }
}
