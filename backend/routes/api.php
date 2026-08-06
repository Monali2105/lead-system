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
use App\Http\Controllers\Api\MasterController;
use App\Http\Controllers\Api\PropertyController;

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
    Route::post('/leads/bulk-site-visit', [LeadController::class, 'bulkSiteVisit']);

    // Property
    Route::get('/properties/counts', [PropertyController::class, 'propertyCounts']);
    Route::apiResource('properties', PropertyController::class);
    Route::patch('/properties/{id}/featured', [PropertyController::class, 'updateFeaturedStatus']);
    Route::get('/active-properties', [PropertyController::class, 'activeProperties']);
    Route::post('/change-status-properties', [PropertyController::class, 'changeStatus']);

    Route::patch('/properties/{id}/status', [PropertyController::class, 'updateStatus']);

    Route::get('/pending-properties', [PropertyController::class, 'pendingProperties']);
    Route::get('/home-properties', [PropertyController::class, 'homeProperties']);

    // Follow Ups
    Route::apiResource('followups', FollowupController::class);
    

    // Users
    Route::apiResource('users', UserController::class);
    Route::put('/users/{id}/reset-password', [UserController::class, 'resetPassword']);

    // Roles
    Route::get('/roles', [RoleController::class, 'index']);
    Route::get('/permissions', [RoleController::class, 'permissions']);
    Route::put('/roles/{role}/permissions', [RoleController::class, 'updatePermissions']);

    Route::get('/roles-list', [RoleController::class, 'show']);
    Route::post('/create-role', [RoleController::class, 'store']);
    Route::put('/roles/{role}', [RoleController::class, 'update']);
    Route::delete('/roles/{role}', [RoleController::class, 'destroy']);
    Route::patch('/roles/{role}/status', [RoleController::class, 'updateStatus']);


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


    // Master Dropdown
    Route::get('/country', [MasterController::class, 'country']);
    Route::get('/states', [MasterController::class, 'state']);
    Route::get('/cities', [MasterController::class, 'cities']);
    Route::get('/locality',[MasterController::class, 'localities']);

    Route::get('/property-type', [MasterController::class, 'propertyType']);

    Route::get('/property-category', [MasterController::class, 'propertyCategory']);
    Route::post('/property-category', [MasterController::class, 'store']);
    Route::put('/property-category/{id}', [MasterController::class, 'update']);
    Route::delete('/property-category/{id}', [MasterController::class, 'destroy']);

    Route::get('/property-areas', [MasterController::class, 'propertyAreas']);
    Route::post('/property-areas', [MasterController::class, 'storePropertyArea']);
    Route::put('/property-areas/{id}', [MasterController::class, 'updatePropertyArea']);
    Route::delete('/property-areas/{id}', [MasterController::class, 'deletePropertyArea']);

    Route::post('/amenities', [MasterController::class, 'createAmenities']);
    Route::get('/amenities', [MasterController::class, 'listAmenities']);
    Route::put('/amenities/{id}', [MasterController::class, 'updateAmenities']);
    Route::delete('/amenities/{id}', [MasterController::class, 'destroyAmenities']);

    Route::post('/price-ranges', [MasterController::class, 'storePriceRange']);
    Route::get('/price-ranges', [MasterController::class, 'priceRangeList']);
    Route::put('/price-ranges/{id}', [MasterController::class, 'updatePriceRange']);
    Route::delete('/price-ranges/{id}', [MasterController::class, 'deletePriceRange']);

   
});
