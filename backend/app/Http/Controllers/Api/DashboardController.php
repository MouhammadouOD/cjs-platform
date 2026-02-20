<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Membre;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function stats(): JsonResponse
    {
        return response()->json([
            'total_membres'   => Membre::count(),
            'membres_actifs'  => Membre::actif()->count(),
            'membres_inactifs' => Membre::inactif()->count(),
            'villes'          => Membre::whereNotNull('ville')->distinct('ville')->count('ville'),
        ]);
    }
}
