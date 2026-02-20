<?php

namespace Tests\Feature\Membre;

use App\Models\Membre;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MembreDestroyTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_delete_a_membre(): void
    {
        $admin  = User::factory()->create(['role' => 'admin']);
        $token  = $admin->createToken('test')->plainTextToken;
        $membre = Membre::factory()->create();

        $response = $this->withToken($token)
            ->deleteJson("/api/membres/{$membre->id}");

        $response->assertStatus(200)
            ->assertJson(['message' => 'Membre supprimé.']);

        $this->assertDatabaseMissing('membres', ['id' => $membre->id]);
    }

    public function test_membre_cannot_delete_any_profile(): void
    {
        $user   = User::factory()->create(['role' => 'membre']);
        $token  = $user->createToken('test')->plainTextToken;
        $membre = Membre::factory()->create();

        $response = $this->withToken($token)
            ->deleteJson("/api/membres/{$membre->id}");

        $response->assertStatus(403);
    }

    public function test_delete_fails_without_auth(): void
    {
        $membre = Membre::factory()->create();

        $response = $this->deleteJson("/api/membres/{$membre->id}");

        $response->assertStatus(401);
    }

    public function test_delete_returns_404_for_nonexistent_membre(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $token = $admin->createToken('test')->plainTextToken;

        $response = $this->withToken($token)
            ->deleteJson('/api/membres/99999');

        $response->assertStatus(404);
    }
}
