<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Membre extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'nom',
        'prenom',
        'email',
        'telephone',
        'ville',
        'competences',
        'statut',
        'date_naissance',
        'adresse',
    ];

    protected function casts(): array
    {
        return [
            'competences'    => 'array',
            'date_naissance' => 'date',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function scopeActif(Builder $query): Builder
    {
        return $query->where('statut', 'actif');
    }

    public function scopeInactif(Builder $query): Builder
    {
        return $query->where('statut', 'inactif');
    }

    public function scopeSearch(Builder $query, string $term): Builder
    {
        return $query->where(function (Builder $q) use ($term) {
            $q->where('nom', 'like', "%{$term}%")
              ->orWhere('prenom', 'like', "%{$term}%")
              ->orWhere('email', 'like', "%{$term}%")
              ->orWhere('ville', 'like', "%{$term}%");
        });
    }
}
