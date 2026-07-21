<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\LeadController;
use App\Http\Controllers\Api\FollowupController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\RoleController;
use App\Http\Controllers\Api\ReportController;
use App\Http\Controllers\Api\NotificationController;

// Public routes
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/profile', [AuthController::class, 'profile']);
    Route::put('/profile', [AuthController::class, 'updateProfile']);
    Route::put('/profile/password', [AuthController::class, 'changePassword']);

    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index']);

    // Leads
    Route::get('/leads/export/{format}', [LeadController::class, 'export']);
    Route::post('/leads/bulk-delete', [LeadController::class, 'bulkDelete']);
    Route::post('/leads/bulk-status', [LeadController::class, 'bulkStatus']);
    Route::post('/leads/{lead}/notes', [LeadController::class, 'addNote']);
    Route::post('/leads/{lead}/documents', [LeadController::class, 'uploadDocument']);
    Route::post('/leads/import-csv', [LeadController::class, 'importCsv']);
    Route::apiResource('leads', LeadController::class);

    // Follow Ups
    Route::apiResource('followups', FollowupController::class);

    // Users
    Route::apiResource('users', UserController::class);

    // Roles
    Route::get('/roles', [RoleController::class, 'index']);
    Route::get('/permissions', [RoleController::class, 'permissions']);
    Route::put('/roles/{role}/permissions', [RoleController::class, 'updatePermissions']);

    // Reports
    Route::get('/reports', [ReportController::class, 'index']);

    // Notifications
    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::post('/notifications/{id}/read', [NotificationController::class, 'markAsRead']);
    Route::post('/notifications/read-all', [NotificationController::class, 'markAllRead']);

    // Google Sheets Integration
    Route::get('/google-sheet/settings', [\App\Http\Controllers\Api\GoogleSheetController::class, 'getSettings']);
    Route::post('/google-sheet/settings', [\App\Http\Controllers\Api\GoogleSheetController::class, 'updateSettings']);
    Route::post('/google-sheet/sync', [\App\Http\Controllers\Api\GoogleSheetController::class, 'sync']);
});
