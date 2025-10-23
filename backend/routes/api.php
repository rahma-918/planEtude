<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\EcueController;

Route::post('register', [AuthController::class , 'register']);
Route::post('login', [AuthController::class , 'login']);
Route::middleware('auth:api')->group(function () {
       Route::get('get-user', [AuthController::class, 'userInfo']); 
    });
Route::middleware('auth:api')->group(function () {
    Route::get('enseignant-responsable/ecues', [EcueController::class, 'getEcuesByResponsable']);
});
Route::middleware('auth:api')->group(function () {
    Route::get('enseignant-validateur/ecues', [EcueController::class, 'getEcuesByValidateur']);
});

Route::middleware('auth:api')->get('/ecue/{id}/details', [EcueController::class, 'getEcueDetails']);
Route::middleware('auth:api')->put('/ecue/{id}/update', [EcueController::class, 'updateEcueDetails']);
Route::middleware('auth:api')->put('/ecue/{id}/valider', [EcueController::class, 'validerEcue']);
Route::middleware('auth:api')->post('/ecue/{id}/commentaires', [EcueController::class, 'ajouterCommentaire']);
