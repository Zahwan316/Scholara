<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\DataPresenter;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'login' => ['required', 'string'],
            'password' => ['required', 'string'],
        ], [
            'login.required' => 'Email, NIM, atau NIDN wajib diisi.',
            'password.required' => 'Password wajib diisi.',
        ]);

        $user = User::query()
            ->where('email', $credentials['login'])
            ->orWhere('nim', $credentials['login'])
            ->orWhereHas('lecturer', fn ($q) => $q->where('nidn', $credentials['login']))
            ->first();

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            return response()->json([
                'message' => 'Email/NIM/NIDN atau password yang Anda masukkan salah.',
            ], 422);
        }

        if (! $user->is_active) {
            return response()->json([
                'message' => 'Akun Anda sedang dinonaktifkan. Silakan hubungi admin prodi.',
            ], 403);
        }

        $user->tokens()->delete();
        $token = $user->createToken('scholara-spa')->plainTextToken;

        return response()->json([
            'token' => $token,
            'user' => DataPresenter::user($user),
        ]);
    }

    public function me(Request $request)
    {
        return response()->json([
            'user' => DataPresenter::user($request->user()),
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()?->delete();

        return response()->json(['message' => 'Berhasil keluar.']);
    }
}
