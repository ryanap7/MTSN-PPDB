<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Auth
use App\Http\Controllers\Auth\AuthController;

// Admin
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\SystemSettingController;
use App\Http\Controllers\Admin\MinimumScoreController;
use App\Http\Controllers\Admin\AcademicYearController;
use App\Http\Controllers\Admin\AgeLimitController;
use App\Http\Controllers\Admin\RegistrationPathController;
use App\Http\Controllers\Admin\RegistrationWaveController;

// Student
use App\Http\Controllers\StudentController;

// ===================== Public Routes =====================
Route::post('/login/student', [AuthController::class, 'loginStudent']);
Route::post('/login/admin', [AuthController::class, 'loginAdmin']);

Route::get('/admin/academic-years/active', [AcademicYearController::class, 'active']);
Route::get('/settings', [SystemSettingController::class, 'index']);

// ===================== Private Routes =====================
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // Student routes
    Route::prefix('student')->group(function () {
        Route::get('/dashboard', [StudentController::class, 'dashboard']);
        Route::get('/biodata', [StudentController::class, 'getBiodata']);
        Route::post('/biodata', [StudentController::class, 'updateBiodata']);
        Route::post('/upload-report', [StudentController::class, 'uploadReport']);
        Route::get('/status', [StudentController::class, 'getStatus']);
        Route::get('/registration-letter', [StudentController::class, 'getRegistrationLetter']);
        Route::get('/exam-card', [StudentController::class, 'getExamCard']);
    });
    
    // Admin routes    
    Route::prefix('admin')->middleware(['auth:sanctum'])->group(function () {
        Route::apiResource('/users', UserController::class)->except(['show']);

        // Academic Years
        Route::apiResource('/academic-years', AcademicYearController::class)->except(['show', 'update']);
        Route::patch('/academic-years/{id}/activate', [AcademicYearController::class, 'activate']);

        // Registration Paths
        Route::apiResource('/registration-paths', RegistrationPathController::class)->except(['show', 'update']);
        Route::patch('/registration-paths/{id}/toggle', [RegistrationPathController::class, 'toggle']);
        Route::get('/registration-waves/{id}/quota', [RegistrationWaveController::class, 'getQuota']);
        Route::post('registration-waves/{id}/quota', [RegistrationWaveController::class, 'saveQuota']);

        // Registration Waves
        Route::apiResource('/registration-waves', RegistrationWaveController::class)->except(['show']);
        Route::patch('/registration-waves/{id}/toggle', [RegistrationWaveController::class, 'toggle']);

        // Minimum Scores
        Route::apiResource('/minimum-score', MinimumScoreController::class)->except(['show']);
        Route::post('/minimum-score/bulk', [MinimumScoreController::class, 'bulkStore']);

        // Age Limitation
        Route::apiResource('/age-limits', AgeLimitController::class)->except(['show']);
        
        // Settings
        Route::post('/settings/update', [SystemSettingController::class, 'update']);
    });

});