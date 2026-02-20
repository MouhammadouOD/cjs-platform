<?php

namespace Tests\Feature\Membre;

use App\Models\Membre;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MembreStoreTest extends TestCase
{
    use RefreshDatabase;

    private array $validPayload = [
        'nom'            => 'Ndiaye',
        'prenom'         => 'Fatou',
        'email'          => 'fatou@cjs.sn',
        'telephone'      => '+221771234567',
        'ville'          => 'Dakar',
        'competences'    => ['PHP', 'Vue.js'],
        'statut'         => 'actif',
        'date_naissance' => '1995-03-20',
        'adresse'        => 'Rue 10, Point E, Dakar',
    ];

    private function adminToken(): string
    {
        $admin = User::factory()->create(['role' => 'admin']);

        return $admin->createToken('test')->plainTextToken;
    }

    private function membreToken(): string
    {
        $user = User::factory()->create(['role' => 'membre']);

        return $user->createToken('test')->plainTextToken;
    }

    public function test_admin_can_create_a_membre(): void
    {
        $response = $this->withToken($this->adminToken())
            ->postJson('/api/membres', $this->validPayload);

        $response->assertStatus(201)
            ->assertJsonStructure(['data' => ['id', 'nom', 'prenom', 'email', 'statut']]);

        $this->assertDatabaseHas('membres', ['email' => 'fatou@cjs.sn']);
    }

    public function test_membre_can_create_a_membre(): void
    {
        $response = $this->withToken($this->membreToken())
            ->postJson('/api/membres', $this->validPayload);

        $response->assertStatus(201);
    }

    public function test_create_fails_with_duplicate_email(): void
    {
        Membre::factory()->create(['email' => 'fatou@cjs.sn']);

        $response = $this->withToken($this->adminToken())
            ->postJson('/api/membres', $this->validPayload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_create_fails_with_missing_required_fields(): void
    {
        $response = $this->withToken($this->adminToken())
            ->postJson('/api/membres', []);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['nom', 'prenom', 'email']);
    }

    public function test_create_fails_without_auth(): void
    {
        $response = $this->postJson('/api/membres', $this->validPayload);

        $response->assertStatus(401);
    }

    public function test_competences_are_stored_as_json(): void
    {
        $this->withToken($this->adminToken())
            ->postJson('/api/membres', $this->validPayload);

        $membre = Membre::where('email', 'fatou@cjs.sn')->first();
        $this->assertIsArray($membre->competences);
        $this->assertContains('PHP', $membre->competences);
    }
}
