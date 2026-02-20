<?php

namespace Tests\Feature\Membre;

use App\Models\Membre;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MembreUpdateTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_update_any_membre(): void
    {
        $admin  = User::factory()->create(['role' => 'admin']);
        $token  = $admin->createToken('test')->plainTextToken;
        $membre = Membre::factory()->create(['ville' => 'Dakar']);

        $response = $this->withToken($token)
            ->putJson("/api/membres/{$membre->id}", ['ville' => 'Thiès']);

        $response->assertStatus(200)
            ->assertJsonPath('data.ville', 'Thiès');
    }

    public function test_membre_can_update_own_profile(): void
    {
        $user   = User::factory()->create(['role' => 'membre']);
        $token  = $user->createToken('test')->plainTextToken;
        $membre = Membre::factory()->create(['user_id' => $user->id, 'ville' => 'Dakar']);

        $response = $this->withToken($token)
            ->putJson("/api/membres/{$membre->id}", ['ville' => 'Mbour']);

        $response->assertStatus(200)
            ->assertJsonPath('data.ville', 'Mbour');
    }

    public function test_membre_cannot_update_other_members_profile(): void
    {
        $user   = User::factory()->create(['role' => 'membre']);
        $token  = $user->createToken('test')->plainTextToken;
        $other  = Membre::factory()->create();

        $response = $this->withToken($token)
            ->putJson("/api/membres/{$other->id}", ['ville' => 'Kaolack']);

        $response->assertStatus(403);
    }

    public function test_update_fails_without_auth(): void
    {
        $membre = Membre::factory()->create();

        $response = $this->putJson("/api/membres/{$membre->id}", ['ville' => 'Dakar']);

        $response->assertStatus(401);
    }

    public function test_update_returns_404_for_nonexistent_membre(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $token = $admin->createToken('test')->plainTextToken;

        $response = $this->withToken($token)
            ->putJson('/api/membres/99999', ['ville' => 'Dakar']);

        $response->assertStatus(404);
    }
}
