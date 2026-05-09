<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\MovieController;
use App\Http\Controllers\SuperAdminController;

Route::post('/register', [AuthController::class, 'register']); 
Route::post('/login',    [AuthController::class, 'login']);     

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']); 
    Route::get('/user',    function (Request $request) {
        return $request->user();
    });
    Route::get('/movies/all', [MovieController::class, 'all']);

    Route::get('/movies',      [MovieController::class, 'index']);
    Route::get('/movies/{id}', [MovieController::class, 'show']);

    Route::post('/admin/movies',         [MovieController::class, 'store']);
    Route::put('/admin/movies/{id}',     [MovieController::class, 'update']);
    Route::delete('/admin/movies/{id}',  [MovieController::class, 'destroy']);

    Route::get('/superadmin/clients',           [SuperAdminController::class, 'getClients']);
    Route::put('/superadmin/clients/{id}/plan', [SuperAdminController::class, 'changePlan']);
    Route::delete('/superadmin/clients/{id}',   [SuperAdminController::class, 'deleteUser']);
    Route::get('/superadmin/admins',            [SuperAdminController::class, 'getAdmins']);
    Route::post('/superadmin/admins',           [SuperAdminController::class, 'createAdmin']);
    Route::put('/superadmin/admins/{id}/revoke',[SuperAdminController::class, 'revokeAdmin']);
    Route::get('/superadmin/stats',             [SuperAdminController::class, 'stats']);

    Route::put('/client/plan', function (Request $request) {
    $request->validate(['plan' => 'required|in:basic,silver,gold']);
    $user = $request->user();
    $user->update(['plan' => $request->plan]);
    return response()->json($user);
    
    Route::put('/client/profile', function (Request $request) {
    $user = $request->user();
    $user->update($request->only(['name', 'email', 'password']));
    return response()->json($user);
    });
});

});