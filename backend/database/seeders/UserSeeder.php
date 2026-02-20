<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Admin account
        User::firstOrCreate(
            ['email' => 'admin@cjs.sn'],
            [
                'name'     => 'Admin',
                'prenom'   => 'CJS',
                'password' => Hash::make('Admin@1234'),
                'role'     => 'admin',
            ]
        );

        // Regular membre accounts
        User::factory()->count(9)->create(['role' => 'membre']);
    }
}
