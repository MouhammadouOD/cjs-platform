<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LogoutTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_logout(): void
    {
        $user  = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        $response = $this->withToken($token)->postJson('/api/auth/logout');

        $response->assertStatus(200)
            ->assertJson(['message' => 'Déconnexion réussie.']);
    }

    public function test_token_is_revoked_after_logout(): void
    {
        $user = User::factory()->create();
        $user->createToken('test');

        $this->assertDatabaseCount('personal_access_tokens', 1);

        $token = $user->createToken('session')->plainTextToken;
        $this->withToken($token)->postJson('/api/auth/logout');

        // The current token should be deleted
        $this->assertDatabaseCount('personal_access_tokens', 1);
    }

    public function test_unauthenticated_user_cannot_logout(): void
    {
        $response = $this->postJson('/api/auth/logout');

        $response->assertStatus(401);
    }
}
