<?php

namespace App\Http\Controllers\Api\Dosen;

use App\Http\Controllers\Controller;
use App\Models\Lecturer;
use App\Support\DataPresenter;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ProfileController extends Controller
{
    public function show(Request $request)
    {
        $lecturer = $this->lecturerOrFail($request);

        return response()->json(['data' => DataPresenter::lecturer($lecturer->load(['user', 'kbk']))]);
    }

    public function update(Request $request)
    {
        $lecturer = $this->lecturerOrFail($request);

        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160', Rule::unique('users', 'email')->ignore($lecturer->user_id)],
            'nidn' => ['required', 'string', 'max:30', Rule::unique('lecturers', 'nidn')->ignore($lecturer->id)],
            'title' => ['nullable', 'string', 'max:60'],
            'functional_position' => ['nullable', 'string', 'max:80'],
            'education' => ['nullable', 'string', 'max:2000'],
            'bio' => ['nullable', 'string', 'max:3000'],
            'expertise' => ['nullable', 'string', 'max:180'],
            'sinta_id' => ['nullable', 'string', 'max:40'],
            'scholar_id' => ['nullable', 'string', 'max:100'],
        ], [
            'email.unique' => 'Email sudah digunakan akun lain.',
            'nidn.unique' => 'NIDN sudah digunakan dosen lain.',
        ]);

        $lecturer->user->update([
            'name' => $data['name'],
            'email' => $data['email'],
        ]);

        $lecturer->update([
            'nidn' => $data['nidn'],
            'title' => $data['title'] ?? null,
            'functional_position' => $data['functional_position'] ?? $lecturer->functional_position,
            'education' => $data['education'] ?? null,
            'bio' => $data['bio'] ?? null,
            'expertise' => $data['expertise'] ?? null,
            'sinta_id' => $data['sinta_id'] ?? null,
            'scholar_id' => $data['scholar_id'] ?? null,
        ]);

        return response()->json([
            'message' => 'Profil dan ID akademik berhasil diperbarui.',
            'data' => DataPresenter::lecturer($lecturer->fresh(['user', 'kbk'])),
        ]);
    }

    private function lecturerOrFail(Request $request): Lecturer
    {
        $lecturer = $request->user()->lecturer;
        abort_if(! $lecturer, 404, 'Profil dosen tidak ditemukan untuk akun ini.');

        return $lecturer;
    }
}
