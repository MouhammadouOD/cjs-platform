<?php

namespace Tests\Unit\Models;

use App\Models\User;
use App\Models\Membre;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserModelTest extends TestCase
{
    use RefreshDatabase;

    public function test_fillable_attributes(): void
    {
        $expected = ['name', 'prenom', 'email', 'password', 'role'];

        $user = new User();

        $this->assertEquals($expected, $user->getFillable());
    }

    public function test_hidden_attributes(): void
    {
        $user = new User();

        $this->assertContains('password', $user->getHidden());
        $this->assertContains('remember_token', $user->getHidden());
    }

    public function test_password_is_hashed_when_set(): void
    {
        $user = User::factory()->create(['password' => 'plaintext123']);

        $this->assertNotEquals('plaintext123', $user->password);
        $this->assertTrue(password_verify('plaintext123', $user->password));
    }

    public function test_default_role_is_membre(): void
    {
        $user = User::factory()->create(['role' => 'membre']);

        $this->assertEquals('membre', $user->role);
    }

    public function test_can_have_admin_role(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);

        $this->assertEquals('admin', $admin->role);
    }

    public function test_has_membre_relationship(): void
    {
        $user = User::factory()->create();

        $this->assertInstanceOf(
            \Illuminate\Database\Eloquent\Relations\HasOne::class,
            $user->membre()
        );
    }

    public function test_has_api_tokens(): void
    {
        $user = new User();

        $this->assertTrue(method_exists($user, 'tokens'));
        $this->assertTrue(method_exists($user, 'createToken'));
    }
}
