<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Membre\StoreMembreRequest;
use App\Http\Requests\Membre\UpdateMembreRequest;
use App\Http\Resources\MembreResource;
use App\Models\Membre;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MembreController extends Controller
{
    public function index(Request $request)
    {
        $query = Membre::query();

        if ($search = $request->query('q')) {
            $query->search($search);
        }

        if ($statut = $request->query('statut')) {
            $query->where('statut', $statut);
        }

        $membres = $query->latest()->paginate(10);

        return MembreResource::collection($membres);
    }

    public function store(StoreMembreRequest $request): JsonResponse
    {
        $data = $request->validated();

        foreach (['nom', 'prenom', 'adresse', 'ville', 'telephone'] as $field) {
            if (isset($data[$field])) {
                $data[$field] = strip_tags($data[$field]);
            }
        }

        $membre = Membre::create($data);

        return response()->json(['data' => new MembreResource($membre)], 201);
    }

    public function show(Membre $membre): JsonResponse
    {
        return response()->json(['data' => new MembreResource($membre)]);
    }

    public function update(UpdateMembreRequest $request, Membre $membre): JsonResponse
    {
        $this->authorize('update', $membre);

        $data = $request->validated();

        foreach (['nom', 'prenom', 'adresse', 'ville', 'telephone'] as $field) {
            if (isset($data[$field])) {
                $data[$field] = strip_tags($data[$field]);
            }
        }

        $membre->update($data);

        return response()->json(['data' => new MembreResource($membre->fresh())]);
    }

    public function destroy(Membre $membre): JsonResponse
    {
        $this->authorize('delete', $membre);

        $membre->delete();

        return response()->json(['message' => 'Membre supprimé.']);
    }
}
