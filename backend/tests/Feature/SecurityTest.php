<?php

namespace Tests\Feature;

use App\Models\Membre;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\RateLimiter;
use Tests\TestCase;

class SecurityTest extends TestCase
{
    use RefreshDatabase;

    public function test_unauthenticated_requests_return_401(): void
    {
        $this->getJson('/api/membres')->assertStatus(401);
        $this->getJson('/api/dashboard/stats')->assertStatus(401);
        $this->getJson('/api/auth/user')->assertStatus(401);
    }

    public function test_auth_routes_are_rate_limited(): void
    {
        // Simulate 10 attempts
        for ($i = 0; $i < 10; $i++) {
            $this->postJson('/api/auth/login', [
                'email' => 'wrong@test.com',
                'password' => 'password'
            ]);
        }

        // 11th attempt should be blocked
        $this->postJson('/api/auth/login', [
            'email' => 'wrong@test.com',
            'password' => 'password'
        ])->assertStatus(429);
    }

    public function test_member_cannot_delete_another_membre(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $membre1 = User::factory()->create(['role' => 'membre']);
        $membre2 = User::factory()->create(['role' => 'membre']);

        $m2 = Membre::factory()->create(['user_id' => $membre2->id]);

        $this->actingAs($membre1)
             ->deleteJson("/api/membres/{$m2->id}")
             ->assertStatus(403);
    }

    public function test_error_responses_never_expose_stack_traces_in_production(): void
    {
        // Force production mode for this test
        Config::set('app.debug', false);

        // Accessing a route that doesn't exist to trigger 404 or 500
        $response = $this->getJson('/api/nonexistent-route');
        
        // It might be 404 (Resource not found) or 500 (Generic if my handler caught it as Throwable)
        $this->assertTrue(in_array($response->getStatusCode(), [404, 500]));
        
        $response->assertJsonMissing(['trace'])
                 ->assertJsonMissing(['file'])
                 ->assertJsonMissing(['line']);
    }

    public function test_search_does_not_allow_sql_injection(): void
    {
        $user = User::factory()->create();
        Membre::factory()->count(3)->create();

        $this->actingAs($user)
             ->getJson('/api/membres?q=\' OR \'1\'=\'1')
             ->assertStatus(200)
             ->assertJsonCount(0, 'data'); // Should find nothing as q is interpreted as literal string
    }

    public function test_xss_payload_is_stripped_from_membre_data(): void
    {
        $user = User::factory()->create(['role' => 'admin']);
        
        $payload = [
            'nom' => 'Doe <script>alert("xss")</script>',
            'prenom' => 'John <b>Bold</b>',
            'email' => 'john.xss@example.com',
            'telephone' => '+221770000000',
            'ville' => 'Dakar <i>City</i>',
            'statut' => 'actif'
        ];

        $this->actingAs($user)
             ->postJson('/api/membres', $payload)
             ->assertStatus(201);

        $membre = Membre::where('email', 'john.xss@example.com')->first();
        
        $this->assertEquals('Doe alert("xss")', $membre->nom);
        $this->assertEquals('John Bold', $membre->prenom);
        $this->assertEquals('Dakar City', $membre->ville);
    }
}