<?php

use App\Http\Controllers\Api\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Api\Admin\KbkController as AdminKbkController;
use App\Http\Controllers\Api\Admin\LecturerController as AdminLecturerController;
use App\Http\Controllers\Api\Admin\NewsController as AdminNewsController;
use App\Http\Controllers\Api\Admin\PublicationController as AdminPublicationController;
use App\Http\Controllers\Api\Admin\ReportController as AdminReportController;
use App\Http\Controllers\Api\Admin\ResearchController as AdminResearchController;
use App\Http\Controllers\Api\Admin\SyncController as AdminSyncController;
use App\Http\Controllers\Api\Admin\UserController as AdminUserController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CatalogController;
use App\Http\Controllers\Api\Dosen\ApplicationController as DosenApplicationController;
use App\Http\Controllers\Api\Dosen\DashboardController as DosenDashboardController;
use App\Http\Controllers\Api\Dosen\ProfileController as DosenProfileController;
use App\Http\Controllers\Api\Dosen\PublicationController as DosenPublicationController;
use App\Http\Controllers\Api\Dosen\ResearchController as DosenResearchController;
use App\Http\Controllers\Api\Dosen\SyncController as DosenSyncController;
use App\Http\Controllers\Api\Dosen\ThesisTopicController as DosenThesisTopicController;
use App\Http\Controllers\Api\Mahasiswa\ApplicationController as MahasiswaApplicationController;
use App\Http\Controllers\Api\Mahasiswa\BookmarkController as MahasiswaBookmarkController;
use App\Http\Controllers\Api\Mahasiswa\DashboardController as MahasiswaDashboardController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Publik (Guest)
|--------------------------------------------------------------------------
| Semua data dibaca dari database lokal (cached). Tidak ada scraping
| langsung ke SINTA/Scholar pada endpoint halaman publik.
*/

Route::prefix('public')->group(function () {
    Route::get('stats', [CatalogController::class, 'stats']);
    Route::get('kbks', [CatalogController::class, 'kbks']);
    Route::get('lecturers', [CatalogController::class, 'lecturers']);
    Route::get('lecturers/{lecturer}', [CatalogController::class, 'lecturer']);
    Route::get('publications', [CatalogController::class, 'publications']);
    Route::get('news', [CatalogController::class, 'news']);
    Route::get('news/{news}', [CatalogController::class, 'newsDetail']);
    Route::get('thesis-topics', [CatalogController::class, 'topics']);
});

/*
|--------------------------------------------------------------------------
| Autentikasi
|--------------------------------------------------------------------------
*/

Route::post('auth/login', [AuthController::class, 'login'])->middleware('throttle:30,1');

Route::middleware('auth:sanctum')->group(function () {
    Route::get('auth/me', [AuthController::class, 'me']);
    Route::post('auth/logout', [AuthController::class, 'logout']);
    Route::get('user', fn (Request $request) => $request->user());
});

/*
|--------------------------------------------------------------------------
| Admin / Staf Prodi
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:sanctum', 'role:admin'])->prefix('admin')->group(function () {
    Route::get('dashboard', AdminDashboardController::class);

    Route::apiResource('users', AdminUserController::class)->except(['show']);
    Route::apiResource('lecturers', AdminLecturerController::class);
    Route::apiResource('kbks', AdminKbkController::class)->except(['show']);
    Route::apiResource('publications', AdminPublicationController::class)->except(['show']);
    Route::apiResource('researches', AdminResearchController::class)->except(['show']);
    Route::apiResource('news', AdminNewsController::class)->except(['show']);

    Route::get('reports/accreditation', [AdminReportController::class, 'index']);
    Route::get('reports/accreditation/export', [AdminReportController::class, 'export']);

    Route::get('sync', [AdminSyncController::class, 'index']);
    Route::post('sync/all', [AdminSyncController::class, 'all']);
    Route::post('sync/lecturer/{lecturer}', [AdminSyncController::class, 'lecturer']);
    Route::get('sync/logs', [AdminSyncController::class, 'logs']);
});

/*
|--------------------------------------------------------------------------
| Dosen
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:sanctum', 'role:dosen'])->prefix('dosen')->group(function () {
    Route::get('dashboard', DosenDashboardController::class);
    Route::get('profile', [DosenProfileController::class, 'show']);
    Route::put('profile', [DosenProfileController::class, 'update']);

    Route::apiResource('publications', DosenPublicationController::class)->except(['show']);
    Route::apiResource('researches', DosenResearchController::class)->except(['show']);
    Route::apiResource('thesis-topics', DosenThesisTopicController::class)
        ->parameters(['thesis-topics' => 'topic'])
        ->except(['show']);

    Route::get('applications', [DosenApplicationController::class, 'index']);
    Route::put('applications/{application}', [DosenApplicationController::class, 'update']);

    Route::post('sync', [DosenSyncController::class, 'self']);
    Route::get('sync/logs', [DosenSyncController::class, 'logs']);
});

/*
|--------------------------------------------------------------------------
| Mahasiswa
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:sanctum', 'role:mahasiswa'])->prefix('mahasiswa')->group(function () {
    Route::get('dashboard', MahasiswaDashboardController::class);

    Route::get('applications', [MahasiswaApplicationController::class, 'index']);
    Route::post('applications', [MahasiswaApplicationController::class, 'store']);
    Route::delete('applications/{application}', [MahasiswaApplicationController::class, 'destroy']);

    Route::get('bookmarks', [MahasiswaBookmarkController::class, 'index']);
    Route::post('bookmarks/{lecturer}', [MahasiswaBookmarkController::class, 'store']);
    Route::delete('bookmarks/{lecturer}', [MahasiswaBookmarkController::class, 'destroy']);
});
