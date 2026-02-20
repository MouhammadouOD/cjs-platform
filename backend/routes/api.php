<?php

use Illuminate\Support\Facades\Route;

// Health check
Route::get('/health', function () {
    return response()->json(['status' => 'ok', 'app' => config('app.name')]);
});

// Auth routes (public)
Route::prefix('auth')->middleware('throttle:auth')->group(function () {
    Route::post('/register', [\App\Http\Controllers\Api\AuthController::class, 'register']);
    Route::post('/login',    [\App\Http\Controllers\Api\AuthController::class, 'login']);
});

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::prefix('auth')->group(function () {
        Route::get('/user',   [\App\Http\Controllers\Api\AuthController::class, 'user']);
        Route::post('/logout', [\App\Http\Controllers\Api\AuthController::class, 'logout']);
    });

    Route::get('/dashboard/stats', [\App\Http\Controllers\Api\DashboardController::class, 'stats']);

    Route::apiResource('membres', \App\Http\Controllers\Api\MembreController::class);
});
