<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\RegistrationController;
use App\Http\Controllers\Api\AttendanceController;


/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
| Semua route API untuk backend Laravel kamu
| Otomatis di-prefix dengan "/api"
| Jadi kalau kamu buat Route::get('/hello'), maka URL nya:
| http://localhost:8000/api/hello
|--------------------------------------------------------------------------
*/

// 🔹 Tes route (cek apakah API jalan)
Route::get('/hello', function () {
    return response()->json(['message' => 'Hello from API!']);
});

// =========================
// 🔹 AUTHENTICATION
// =========================
Route::post('/register',[AuthController::class,'register']);       // daftar + kirim OTP
Route::post('/verify-email',[AuthController::class,'verifyEmail']); // verifikasi OTP
Route::post('/login',[AuthController::class,'login']);             // login
Route::post('/logout',[AuthController::class,'logout'])->middleware('auth'); // logout

// =========================
// 🔹 EVENTS (CRUD)
// =========================
Route::get('/events',[EventController::class,'index']);    // daftar event (public)
Route::get('/events/{id}',[EventController::class,'show']); // detail event

// hanya untuk user yang login
Route::middleware('auth')->group(function(){

    // Admin CRUD Event
    Route::post('/events',[EventController::class,'store']);      // buat event (H-3 validasi)
    Route::put('/events/{id}',[EventController::class,'update']); // edit event
    Route::delete('/events/{id}',[EventController::class,'destroy']); // hapus event

    // Registrasi peserta ke event
    Route::post('/events/{id}/register',[RegistrationController::class,'registerForEvent']);

    // Absensi (daftar hadir)
    Route::post('/events/{id}/attend',[AttendanceController::class,'attend']);

    // Export XLS/CSV peserta
    Route::get('/events/{id}/export',[RegistrationController::class,'export']);
});

// =========================
// 🔹 (opsional) Dashboard Admin Statistik
// =========================
Route::middleware('auth')->get('/admin/stats',[EventController::class,'stats']);
    