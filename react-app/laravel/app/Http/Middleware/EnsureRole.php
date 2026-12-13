<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureRole
{
    /**
     * Batasi akses endpoint berdasarkan peran pengguna.
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        if (! $user) {
            return response()->json(['message' => 'Silakan masuk terlebih dahulu.'], 401);
        }

        if (! $user->is_active) {
            return response()->json(['message' => 'Akun Anda tidak aktif. Hubungi admin prodi.'], 403);
        }

        if (! in_array($user->role, $roles, true)) {
            return response()->json([
                'message' => 'Anda tidak memiliki hak akses untuk aksi ini.',
                'required_roles' => $roles,
            ], 403);
        }

        return $next($request);
    }
}
