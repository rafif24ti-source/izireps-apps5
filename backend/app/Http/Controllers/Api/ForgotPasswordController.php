<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class ForgotPasswordController extends Controller
{
    public function sendResetLink(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
        ]);

        $customer = Customer::where('email', $request->email)->first();

        if (!$customer) {
            return response()->json([
                'success' => false,
                'message' => 'Email tidak ditemukan.'
            ], 404);
        }

        // Generate token
        $token = Str::random(64);

        // Simpan token
        DB::table('password_reset_tokens')->updateOrInsert(
            [
                'email' => $customer->email
            ],
            [
                'token' => hash('sha256', $token),
                'created_at' => now()
            ]
        );

        // Link reset
        $link = env('FRONTEND_URL') .
            "/reset-password?token=$token&email=".$customer->email;

        // Kirim email
        Mail::raw(
            "Klik link berikut untuk reset password:\n\n$link",
            function ($message) use ($customer) {
                $message->to($customer->email)
                        ->subject('Reset Password');
            }
        );

        return response()->json([
            'success' => true,
            'message' => 'Link reset password berhasil dikirim.'
        ]);
    }
}