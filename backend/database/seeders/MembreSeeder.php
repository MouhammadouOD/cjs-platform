<?php

namespace Database\Seeders;

use App\Models\Membre;
use App\Models\User;
use Illuminate\Database\Seeder;

class MembreSeeder extends Seeder
{
    public function run(): void
    {
        // Associate admin with a membre profile
        $admin = User::where('email', 'admin@cjs.sn')->first();
        if ($admin && ! $admin->membre) {
            Membre::factory()->create([
                'user_id' => $admin->id,
                'nom'     => 'Admin',
                'prenom'  => 'CJS',
                'email'   => 'admin@cjs.sn',
                'statut'  => 'actif',
            ]);
        }

        // Create membre profiles for other users
        User::where('role', 'membre')->get()->each(function (User $user) {
            if (! $user->membre) {
                Membre::factory()->create(['user_id' => $user->id]);
            }
        });

        // Extra members not linked to users (for demo volume)
        Membre::factory()->count(10)->actif()->create();
        Membre::factory()->count(5)->inactif()->create();
    }
}
