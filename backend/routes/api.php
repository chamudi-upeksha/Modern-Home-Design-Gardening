<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ImageController;
use App\Http\Controllers\PageContentController;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    Route::post('/logout', [AuthController::class, 'logout']);

    // Admin protected routes
    Route::apiResource('categories', CategoryController::class)->except(['index', 'show']);
    Route::apiResource('images', ImageController::class)->except(['index', 'show']);
    Route::apiResource('page-contents', PageContentController::class)->except(['index', 'show']);
});

// Public routes
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/categories/{category}', [CategoryController::class, 'show']);
Route::get('/images', [ImageController::class, 'index']);
Route::get('/images/{image}', [ImageController::class, 'show']);
Route::get('/page-contents', [PageContentController::class, 'index']);
Route::get('/page-contents/{page_content}', [PageContentController::class, 'show']);
