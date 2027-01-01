<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PublicController;
use App\Http\Controllers\Api\SubmissionController;
use Illuminate\Support\Facades\Route;

// Health check
Route::get('/health', fn () => response()->json(['status' => 'ok', 'timezone' => 'Australia/Melbourne']));

// Public read endpoints
Route::prefix('public')->group(function () {
    Route::get('/bootstrap', [PublicController::class, 'bootstrap']);
    Route::get('/events', [PublicController::class, 'events']);
    Route::get('/events/{slug}', [PublicController::class, 'eventBySlug']);
    Route::get('/timings', [PublicController::class, 'timings']);
    Route::get('/programs', [PublicController::class, 'programs']);
    Route::get('/gallery', [PublicController::class, 'gallery']);
    Route::get('/settings', [PublicController::class, 'settings']);
});

// Public form submissions (rate limited for spam protection)
Route::prefix('forms')->middleware('throttle:30,1')->group(function () {
    Route::post('/contact', [SubmissionController::class, 'contact']);
    Route::post('/event-register', [SubmissionController::class, 'eventRegister']);
    Route::post('/membership', [SubmissionController::class, 'membership']);
    Route::post('/volunteer', [SubmissionController::class, 'volunteer']);
    Route::post('/donate', [SubmissionController::class, 'donate']);
    Route::post('/newsletter', [SubmissionController::class, 'newsletter']);
});

// Auth endpoints
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:10,1');
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

// Protected Admin & Staff REST API
Route::prefix('admin')->middleware(['auth:sanctum', 'role:super_admin,admin,staff,editor'])->group(function () {
    Route::get('/stats', [AdminController::class, 'stats']);

    // Content & Site Settings
    Route::get('/banners', [AdminController::class, 'listBanners']);
    Route::post('/banners', [AdminController::class, 'saveBanner']);
    Route::put('/banners/{id}', [AdminController::class, 'saveBanner']);
    Route::delete('/banners/{id}', [AdminController::class, 'deleteBanner']);

    Route::get('/page-blocks', [AdminController::class, 'listPageBlocks']);
    Route::post('/page-blocks', [AdminController::class, 'savePageBlock']);
    Route::put('/page-blocks/{id}', [AdminController::class, 'savePageBlock']);

    Route::get('/announcements', [AdminController::class, 'listAnnouncements']);
    Route::post('/announcements', [AdminController::class, 'saveAnnouncement']);
    Route::put('/announcements/{id}', [AdminController::class, 'saveAnnouncement']);
    Route::delete('/announcements/{id}', [AdminController::class, 'deleteAnnouncement']);

    Route::get('/timings', [AdminController::class, 'listTimings']);
    Route::post('/timings', [AdminController::class, 'saveTiming']);
    Route::put('/timings/{id}', [AdminController::class, 'saveTiming']);
    Route::delete('/timings/{id}', [AdminController::class, 'deleteTiming']);

    Route::get('/events', [AdminController::class, 'listEvents']);
    Route::post('/events', [AdminController::class, 'saveEvent']);
    Route::put('/events/{id}', [AdminController::class, 'saveEvent']);
    Route::delete('/events/{id}', [AdminController::class, 'deleteEvent']);
    Route::get('/event-registrations', [AdminController::class, 'listRegistrations']);

    Route::get('/programs', [AdminController::class, 'listPrograms']);
    Route::post('/programs', [AdminController::class, 'saveProgram']);
    Route::put('/programs/{id}', [AdminController::class, 'saveProgram']);
    Route::delete('/programs/{id}', [AdminController::class, 'deleteProgram']);

    Route::get('/gallery', [AdminController::class, 'listGallery']);
    Route::post('/gallery', [AdminController::class, 'saveGallery']);
    Route::put('/gallery/{id}', [AdminController::class, 'saveGallery']);
    Route::delete('/gallery/{id}', [AdminController::class, 'deleteGallery']);
    Route::post('/upload', [AdminController::class, 'uploadMedia']);

    // Community Management
    Route::get('/members', [AdminController::class, 'listMembers']);
    Route::put('/members/{id}/status', [AdminController::class, 'updateMemberStatus']);

    Route::get('/volunteers', [AdminController::class, 'listVolunteers']);
    Route::put('/volunteers/{id}/status', [AdminController::class, 'updateVolunteerStatus']);

    Route::get('/enquiries', [AdminController::class, 'listEnquiries']);
    Route::put('/enquiries/{id}', [AdminController::class, 'updateEnquiry']);

    Route::get('/subscribers', [AdminController::class, 'listSubscribers']);

    // Admin-only operations (Finance, Settings, Users, Broadcast)
    Route::middleware('role:super_admin,admin')->group(function () {
        Route::get('/settings', [AdminController::class, 'getSettings']);
        Route::put('/settings', [AdminController::class, 'updateSettings']);

        Route::get('/donations', [AdminController::class, 'listDonations']);
        Route::put('/donations/{id}/status', [AdminController::class, 'updateDonationStatus']);
        Route::get('/donations/export/csv', [AdminController::class, 'exportDonationsCsv']);

        Route::post('/notifications/send', [AdminController::class, 'sendEmail']);

        Route::get('/users', [AdminController::class, 'listUsers']);
        Route::post('/users', [AdminController::class, 'createUser']);
        Route::put('/users/{id}', [AdminController::class, 'updateUser']);
    });
});
