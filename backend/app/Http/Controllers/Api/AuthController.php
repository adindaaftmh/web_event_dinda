<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\EmailOtp;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use Carbon\Carbon;

class AuthController extends Controller
{
    // ✅ Register user + kirim OTP
    public function register(Request $req)
    {
        $req->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name' => $req->name,
            'email' => $req->email,
            'password' => Hash::make($req->password),
        ]);

        // buat OTP 6 digit
        $otp = rand(100000, 999999);
        EmailOtp::create([
            'user_id' => $user->id,
            'otp' => $otp,
            'expires_at' => Carbon::now()->addMinutes(5),
        ]);

        // kirim email OTP (sementara langsung return OTP kalau Mail belum jalan)
        try {
            Mail::raw("Kode OTP kamu adalah: $otp", function ($message) use ($user) {
                $message->to($user->email)->subject("Verifikasi Email");
            });
        } catch (\Exception $e) {
            // kalau mail gagal, untuk testing tampilkan OTP di response
            return response()->json([
                'message' => 'Register berhasil (Email gagal dikirim, gunakan OTP ini untuk testing)',
                'otp' => $otp
            ]);
        }

        return response()->json(['message' => 'Register berhasil, cek email untuk OTP']);
    }

    // ✅ Verifikasi OTP
    public function verifyEmail(Request $req)
    {
        $req->validate([
            'email' => 'required|email',
            'otp' => 'required'
        ]);

        $user = User::where('email', $req->email)->firstOrFail();
        $record = EmailOtp::where('user_id', $user->id)
            ->where('otp', $req->otp)
            ->where('used', false)
            ->first();

        if (!$record) {
            return response()->json(['message' => 'OTP salah'], 422);
        }

        if (Carbon::now()->gt($record->expires_at)) {
            return response()->json(['message' => 'OTP sudah expired'], 422);
        }

        $user->email_verified_at = now();
        $user->save();

        $record->used = true;
        $record->save();

        return response()->json(['message' => 'Email berhasil diverifikasi']);
    }

    // ✅ Login
    public function login(Request $req)
    {
        $req->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        $user = User::where('email', $req->email)->first();

        if (!$user || !Hash::check($req->password, $user->password)) {
            return response()->json(['message' => 'Email atau password salah'], 401);
        }

        if (!$user->email_verified_at) {
            return response()->json(['message' => 'Email belum diverifikasi'], 403);
        }

        Auth::login($user);

        return response()->json([
            'message' => 'Login berhasil',
            'user' => $user
        ]);
    }

    // ✅ Logout
    public function logout(Request $req)
    {
        Auth::logout();
        return response()->json(['message' => 'Logout berhasil']);
    }
}
