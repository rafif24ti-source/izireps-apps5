<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class ResetPasswordController extends Controller
{
    public function reset(Request $request)
    {
        $request->validate([
            'token' => 'required',
            'email' => 'required|email',
            'password' => 'required|min:8|confirmed',
        ]);

        // Cari data token berdasarkan email
        $reset = DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->first();

        // Token tidak ditemukan
        if (!$reset) {
            return response()->json([
                'success' => false,
                'message' => 'Token reset password tidak ditemukan.',
            ], 400);
        }

        // Cocokkan token
        if (hash('sha256', $request->token) !== $reset->token) {
            return response()->json([
                'success' => false,
                'message' => 'Token reset password tidak valid.',
            ], 400);
        }

        // Cek apakah token sudah kadaluarsa (60 menit)
        if (now()->diffInMinutes($reset->created_at) > 60) {

            DB::table('password_reset_tokens')
                ->where('email', $request->email)
                ->delete();

            return response()->json([
                'success' => false,
                'message' => 'Link reset password telah kadaluarsa.',
            ], 400);
        }

        // Cari customer
        $customer = Customer::where('email', $request->email)->first();

        if (!$customer) {
            return response()->json([
                'success' => false,
                'message' => 'Customer tidak ditemukan.',
            ], 404);
        }

        // Update password
        $customer->password = Hash::make($request->password);
        $customer->password_set = true;
        $customer->save();

        // Hapus token setelah berhasil digunakan
        DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->delete();

        return response()->json([
            'success' => true,
            'message' => 'Password berhasil diubah.',
        ]);
    }
}