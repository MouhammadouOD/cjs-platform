<?php

namespace App\Http\Requests\Membre;

use Illuminate\Foundation\Http\FormRequest;

class UpdateMembreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $membreId = $this->route('membre')?->id ?? $this->route('membre');

        return [
            'nom'            => ['sometimes', 'string', 'max:100'],
            'prenom'         => ['sometimes', 'string', 'max:100'],
            'email'          => ['sometimes', 'email', "unique:membres,email,{$membreId}"],
            'telephone'      => ['nullable', 'string', 'max:20'],
            'ville'          => ['nullable', 'string', 'max:100'],
            'competences'    => ['nullable', 'array'],
            'competences.*'  => ['string', 'max:100'],
            'statut'         => ['nullable', 'in:actif,inactif'],
            'date_naissance' => ['nullable', 'date', 'before:today'],
            'adresse'        => ['nullable', 'string', 'max:500'],
        ];
    }
}
