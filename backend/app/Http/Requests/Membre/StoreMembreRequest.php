<?php

namespace App\Http\Requests\Membre;

use Illuminate\Foundation\Http\FormRequest;

class StoreMembreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nom'            => ['required', 'string', 'max:100'],
            'prenom'         => ['required', 'string', 'max:100'],
            'email'          => ['required', 'email', 'unique:membres,email'],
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
