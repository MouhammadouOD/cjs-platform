<?php

namespace App\Providers;

use App\Models\Membre;
use App\Policies\MembrePolicy;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        Gate::policy(Membre::class, MembrePolicy::class);
    }
}
