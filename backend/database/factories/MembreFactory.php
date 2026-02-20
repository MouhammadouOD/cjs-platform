<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Membre>
 */
class MembreFactory extends Factory
{
    public function definition(): array
    {
        $villes = ['Dakar', 'Thiès', 'Saint-Louis', 'Ziguinchor', 'Kaolack', 'Mbour', 'Touba', 'Diourbel'];
        $competences = ['PHP', 'JavaScript', 'Vue.js', 'React', 'Python', 'Laravel', 'MySQL', 'DevOps', 'Design', 'Marketing'];

        return [
            'user_id'        => User::factory(),
            'nom'            => fake()->lastName(),
            'prenom'         => fake()->firstName(),
            'email'          => fake()->unique()->safeEmail(),
            'telephone'      => '+221' . fake()->numerify('7########'),
            'ville'          => fake()->randomElement($villes),
            'competences'    => fake()->randomElements($competences, fake()->numberBetween(1, 4)),
            'statut'         => fake()->randomElement(['actif', 'inactif']),
            'date_naissance' => fake()->dateTimeBetween('-50 years', '-18 years')->format('Y-m-d'),
            'adresse'        => fake()->address(),
        ];
    }

    public function actif(): static
    {
        return $this->state(['statut' => 'actif']);
    }

    public function inactif(): static
    {
        return $this->state(['statut' => 'inactif']);
    }
}
