<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\DataPresenter;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $query = User::with('lecturer.kbk');

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(fn ($q) => $q->where('name', 'like', "%{$search}%")
                ->orWhere('email', 'like', "%{$search}%")
                ->orWhere('nim', 'like', "%{$search}%"));
        }

        if ($role = $request->string('role')->toString()) {
            $query->where('role', $role);
        }

        return response()->json([
            'data' => $query->orderBy('name')->get()->map(fn (User $u) => DataPresenter::user($u)),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160', 'unique:users,email'],
            'role' => ['required', Rule::in(['admin', 'dosen', 'mahasiswa'])],
            'nim' => ['nullable', 'string', 'max:20', 'unique:users,nim'],
            'password' => ['required', 'string', 'min:6'],
            'is_active' => ['nullable', 'boolean'],
        ], [
            'email.unique' => 'Email sudah digunakan.',
            'nim.unique' => 'NIM sudah digunakan.',
            'role.in' => 'Peran pengguna tidak valid.',
        ]);

        $user = User::create($data + ['is_active' => $data['is_active'] ?? true]);

        return response()->json([
            'message' => 'Pengguna berhasil ditambahkan.',
            'data' => DataPresenter::user($user),
        ], 201);
    }

    public function update(Request $request, User $user)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160', Rule::unique('users', 'email')->ignore($user->id)],
            'role' => ['required', Rule::in(['admin', 'dosen', 'mahasiswa'])],
            'nim' => ['nullable', 'string', 'max:20', Rule::unique('users', 'nim')->ignore($user->id)],
            'password' => ['nullable', 'string', 'min:6'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        if ($user->id === $request->user()->id && $data['role'] !== 'admin') {
            return response()->json(['message' => 'Anda tidak dapat mencabut peran admin milik sendiri.'], 422);
        }

        if ($user->isDosen() && $data['role'] !== 'dosen' && $user->lecturer) {
            return response()->json(['message' => 'Akun dosen harus tetap memiliki peran dosen.'], 422);
        }

        if (! empty($data['password'])) {
            $data['password'] = bcrypt($data['password']);
        } else {
            unset($data['password']);
        }

        $user->update($data);

        return response()->json([
            'message' => 'Pengguna berhasil diperbarui.',
            'data' => DataPresenter::user($user->fresh()),
        ]);
    }

    public function destroy(Request $request, User $user)
    {
        if ($user->id === $request->user()->id) {
            return response()->json(['message' => 'Anda tidak dapat menghapus akun sendiri.'], 422);
        }

        if ($user->isAdmin() && User::where('role', 'admin')->count() <= 1) {
            return response()->json(['message' => 'Minimal harus ada satu akun admin aktif.'], 422);
        }

        $user->delete();

        return response()->json(['message' => 'Pengguna berhasil dihapus.']);
    }
}
