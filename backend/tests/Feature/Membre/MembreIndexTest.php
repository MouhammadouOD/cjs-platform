<?php

namespace Tests\Feature\Membre;

use App\Models\Membre;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MembreIndexTest extends TestCase
{
    use RefreshDatabase;

    private function actingAsUser(): array
    {
        $user  = User::factory()->create(['role' => 'membre']);
        $token = $user->createToken('test')->plainTextToken;

        return [$user, $token];
    }

    public function test_authenticated_user_can_list_membres(): void
    {
        [$user, $token] = $this->actingAsUser();
        Membre::factory()->count(5)->create();

        $response = $this->withToken($token)->getJson('/api/membres');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'data'  => [['id', 'nom', 'prenom', 'email', 'statut']],
                'meta'  => ['current_page', 'total', 'per_page'],
            ]);
    }

    public function test_unauthenticated_user_cannot_list_membres(): void
    {
        $response = $this->getJson('/api/membres');

        $response->assertStatus(401);
    }

    public function test_members_are_paginated_10_per_page(): void
    {
        [$user, $token] = $this->actingAsUser();
        Membre::factory()->count(15)->create();

        $response = $this->withToken($token)->getJson('/api/membres');

        $response->assertStatus(200);
        $this->assertCount(10, $response->json('data'));
        $this->assertEquals(15, $response->json('meta.total'));
    }

    public function test_can_search_membres_by_name(): void
    {
        [$user, $token] = $this->actingAsUser();
        Membre::factory()->create(['nom' => 'Diallo', 'email' => 'diallo@test.sn']);
        Membre::factory()->create(['nom' => 'Sow', 'email' => 'sow@test.sn']);

        $response = $this->withToken($token)->getJson('/api/membres?q=Diallo');

        $response->assertStatus(200);
        $this->assertCount(1, $response->json('data'));
        $this->assertEquals('Diallo', $response->json('data.0.nom'));
    }

    public function test_can_filter_membres_by_statut_actif(): void
    {
        [$user, $token] = $this->actingAsUser();
        Membre::factory()->count(3)->create(['statut' => 'actif']);
        Membre::factory()->count(2)->create(['statut' => 'inactif']);

        $response = $this->withToken($token)->getJson('/api/membres?statut=actif');

        $response->assertStatus(200);
        $this->assertEquals(3, $response->json('meta.total'));
    }

    public function test_can_filter_membres_by_statut_inactif(): void
    {
        [$user, $token] = $this->actingAsUser();
        Membre::factory()->count(3)->create(['statut' => 'actif']);
        Membre::factory()->count(2)->create(['statut' => 'inactif']);

        $response = $this->withToken($token)->getJson('/api/membres?statut=inactif');

        $response->assertStatus(200);
        $this->assertEquals(2, $response->json('meta.total'));
    }
}
