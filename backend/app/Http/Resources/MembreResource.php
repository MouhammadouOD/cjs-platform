<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MembreResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'             => $this->id,
            'user_id'        => $this->user_id,
            'nom'            => $this->nom,
            'prenom'         => $this->prenom,
            'email'          => $this->email,
            'telephone'      => $this->telephone,
            'ville'          => $this->ville,
            'competences'    => $this->competences ?? [],
            'statut'         => $this->statut,
            'date_naissance' => $this->date_naissance?->format('Y-m-d'),
            'adresse'        => $this->adresse,
            'created_at'     => $this->created_at?->toISOString(),
        ];
    }
}
