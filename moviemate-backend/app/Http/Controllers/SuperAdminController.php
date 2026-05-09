<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;use Illuminate\Support\Facades\Hash;

class SuperAdminController extends Controller
{
    //Liste des clients
    public function getClients()
    {
        $clients = User::where('role', 'client')->get();
        return response()->json($clients);
    }

    // Changer le plan d'un client
    public function changePlan(Request $request, $id)
    {
        $request->validate(['plan' => 'required|in:basic,silver,gold']);
        $user = User::findOrFail($id);
        $user->update(['plan' => $request->plan]);
        return response()->json($user);
    }

    // Supprimer un client
    public function deleteUser($id)
    {
        User::findOrFail($id)->delete();
        return response()->json(['message' => 'Utilisateur supprimé']);
    }

    // Liste des admins
    public function getAdmins()
    {
        $admins = User::where('role', 'admin')->get();
        return response()->json($admins);
    }

    // Créer un admin
    public function createAdmin(Request $request)
    {
        $request->validate([
            'name'     => 'required|string',
            'email'    => 'required|email|unique:users',
            'password' => 'required|min:6',
        ]);

        $admin = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'role'     => 'admin',
            'plan'     => 'gold',
        ]);

        return response()->json($admin, 201);
    }

    // Révoquer un admin
    public function revokeAdmin($id)
    {
        $user = User::findOrFail($id);
        $user->update(['role' => 'client']);
        return response()->json(['message' => 'Admin révoqué']);
    }

    // Statistiques
    public function stats()
    {
        return response()->json([
            'total_users'   => User::count(),
            'total_clients' => User::where('role', 'client')->count(),
            'total_admins'  => User::where('role', 'admin')->count(),
            'basic'         => User::where('plan', 'basic')->count(),
            'silver'        => User::where('plan', 'silver')->count(),
            'gold'          => User::where('plan', 'gold')->count(),
        ]);
    }
}
