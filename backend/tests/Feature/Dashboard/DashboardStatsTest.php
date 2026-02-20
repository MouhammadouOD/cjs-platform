<?php

namespace Tests\Feature\Dashboard;

use App\Models\Membre;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardStatsTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_get_dashboard_stats(): void
    {
        $user  = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        Membre::factory()->count(3)->create(['statut' => 'actif']);
        Membre::factory()->count(2)->create(['statut' => 'inactif']);

        $response = $this->withToken($token)->getJson('/api/dashboard/stats');

        $response->assertStatus(200)
            ->assertJsonStructure(['total_membres', 'membres_actifs', 'membres_inactifs', 'villes']);
    }

    public function test_stats_totals_are_correct(): void
    {
        $user  = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        Membre::factory()->count(4)->create(['statut' => 'actif']);
        Membre::factory()->count(3)->create(['statut' => 'inactif']);

        $response = $this->withToken($token)->getJson('/api/dashboard/stats');

        $response->assertStatus(200)
            ->assertJsonPath('total_membres', 7)
            ->assertJsonPath('membres_actifs', 4)
            ->assertJsonPath('membres_inactifs', 3);
    }

    public function test_unauthenticated_user_cannot_get_stats(): void
    {
        $response = $this->getJson('/api/dashboard/stats');

        $response->assertStatus(401);
    }
}
