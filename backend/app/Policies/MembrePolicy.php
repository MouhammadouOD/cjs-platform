<?php

namespace App\Policies;

use App\Models\Membre;
use App\Models\User;

class MembrePolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Membre $membre): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, Membre $membre): bool
    {
        return $user->role === 'admin' || $user->id === $membre->user_id;
    }

    public function delete(User $user, Membre $membre): bool
    {
        return $user->role === 'admin';
    }
}
