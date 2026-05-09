<?php

namespace App\Http\Controllers;

use App\Models\Movie;
use Illuminate\Http\Request;

class MovieController extends Controller
{
    
     public function index(Request $request)
    {
        $user = $request->user();

         if ($user->role === 'admin' || $user->role === 'super_admin') {
        return response()->json(Movie::all());
    }

        $plans = ['basic' => 1, 'silver' => 2, 'gold' => 3];
        $userLevel = $plans[$user->plan];

        $movies = Movie::all()->filter(function ($movie) use ($plans, $userLevel) {
            return $plans[$movie->required_plan] <= $userLevel;
        })->values();

        return response()->json($movies);
    }


    
    public function show(Request $request, $id)
    {
        $user = $request->user();
        $movie = Movie::findOrFail($id);

        $plans = ['basic' => 1, 'silver' => 2, 'gold' => 3];

        if ($plans[$movie->required_plan] > $plans[$user->plan]) {
            return response()->json(['message' => 'Accès refusé — abonnement insuffisant'], 403);
        }

        return response()->json($movie);
    }

    // Tâche 12 — Ajouter un film (admin)
    public function store(Request $request)
    {
        $request->validate([
            'title'         => 'required|string',
            'description'   => 'required|string',
            'genre'         => 'required|string',
            'poster_url'    => 'required|string',
            'required_plan' => 'required|in:basic,silver,gold',
        ]);

        $movie = Movie::create($request->all());

        return response()->json($movie, 201);
    }

     // Tâche 13 — Modifier un film (admin)
    public function update(Request $request, $id)
    {
        $movie = Movie::findOrFail($id);
        $movie->update($request->all());

        return response()->json($movie);
    }

     // Tâche 14 — Supprimer un film (admin)
    public function destroy($id)
    {
        Movie::findOrFail($id)->delete();

        return response()->json(['message' => 'Film supprimé avec succès']);
    }

    // Tous les films — pour la page client
    public function all(Request $request)
    {
    return response()->json(Movie::all());
    }
}
