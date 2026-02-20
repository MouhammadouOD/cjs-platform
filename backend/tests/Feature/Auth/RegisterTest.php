<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RegisterTest extends TestCase
{
    use RefreshDatabase;

    private array $validPayload = [
        'name'                  => 'Diallo',
        'prenom'                => 'Oumar',
        'email'                 => 'oumar@cjs.sn',
        'password'              => 'Password@123',
        'password_confirmation' => 'Password@123',
    ];

    public function test_user_can_register_with_valid_data(): void
    {
        $response = $this->postJson('/api/auth/register', $this->validPayload);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'message',
                'user' => ['id', 'name', 'prenom', 'email', 'role'],
                'token',
            ]);

        $this->assertDatabaseHas('users', ['email' => 'oumar@cjs.sn']);
    }

    public function test_register_returns_token(): void
    {
        $response = $this->postJson('/api/auth/register', $this->validPayload);

        $response->assertStatus(201);
        $this->assertNotEmpty($response->json('token'));
    }

    public function test_register_creates_membre_profile(): void
    {
        $this->postJson('/api/auth/register', $this->validPayload);

        $user = User::where('email', 'oumar@cjs.sn')->first();
        $this->assertNotNull($user->membre);
        $this->assertEquals('Diallo', $user->membre->nom);
        $this->assertEquals('Oumar', $user->membre->prenom);
        $this->assertEquals('oumar@cjs.sn', $user->membre->email);
    }

    public function test_register_fails_with_duplicate_email(): void
    {
        User::factory()->create(['email' => 'oumar@cjs.sn']);

        $response = $this->postJson('/api/auth/register', $this->validPayload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_register_fails_with_weak_password(): void
    {
        $payload = array_merge($this->validPayload, [
            'password'              => 'weakpass',
            'password_confirmation' => 'weakpass',
        ]);

        $response = $this->postJson('/api/auth/register', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['password']);
    }

    public function test_register_fails_with_missing_required_fields(): void
    {
        $response = $this->postJson('/api/auth/register', []);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'prenom', 'email', 'password']);
    }

    public function test_register_fails_with_invalid_email(): void
    {
        $payload = array_merge($this->validPayload, ['email' => 'not-an-email']);

        $response = $this->postJson('/api/auth/register', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_register_new_user_has_membre_role_by_default(): void
    {
        $this->postJson('/api/auth/register', $this->validPayload);

        $user = User::where('email', 'oumar@cjs.sn')->first();
        $this->assertEquals('membre', $user->role);
    }
}
