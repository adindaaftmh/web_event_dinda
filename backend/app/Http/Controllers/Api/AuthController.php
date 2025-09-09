<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\EmailOtp;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Carbon\Carbon;

class AuthController extends Controller
{
    // REGISTER
    public function register(Request $req)
    {
        $req->validate([
            'name'=>'required|string',
            'email'=>'required|email|unique:users',
            'password'=>'required|min:8|confirmed'
        ]);

        $user = User::create([
            'name'=>$req->name,
            'email'=>$req->email,
            'password'=>Hash::make($req->password),
        ]);

        // generate OTP 6 digit
        $otp = rand(100000,999999);

        EmailOtp::create([
            'user_id'=>$user->id,
            'otp'=>$otp,
            'expires_at'=>Carbon::now()->addMinutes(5)
        ]);

        // kirim email OTP (nanti kita buat Mail class)
        Mail::raw("Kode OTP kamu: $otp", function($message) use ($user) {
            $message->to($user->email)->subject('Verifikasi Email');
        });

        return response()->json(['message'=>'Cek email untuk OTP']);
    }

    // VERIFIKASI EMAIL
    public function verifyEmail(Request $req)
    {
        $req->validate(['email'=>'required|email','otp'=>'required']);

        $user = User::where('email',$req->email)->firstOrFail();
        $record = EmailOtp::where('user_id',$user->id)
            ->where('otp',$req->otp)
            ->where('used',false)
            ->first();

        if(!$record || Carbon::now()->gt($record->expires_at)){
            return response()->json(['message'=>'OTP invalid/expired'],422);
        }

        $user->email_verified_at = now();
        $user->save();

        $record->used = true;
        $record->save();

        return response()->json(['message'=>'Email verified']);
    }

    // LOGIN
    public function login(Request $req)
    {
        $req->validate(['email'=>'required|email','password'=>'required']);

        $user = User::where('email',$req->email)->first();
        if(!$user || !Hash::check($req->password, $user->password)){
            return response()->json(['message'=>'Email atau password salah'],401);
        }

        if(!$user->email_verified_at){
            return response()->json(['message'=>'Email belum diverifikasi'],403);
        }

        Auth::login($user);

        return response()->json(['message'=>'Login berhasil','user'=>$user]);
    }

    // LOGOUT
    public function logout(Request $req)
    {
        Auth::logout();
        return response()->json(['message'=>'Logout berhasil']);
    }
}

