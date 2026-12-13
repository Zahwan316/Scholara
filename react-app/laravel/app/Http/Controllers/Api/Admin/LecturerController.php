<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Lecturer;
use App\Models\User;
use App\Support\DataPresenter;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class LecturerController extends Controller
{
    public function index(Request $request)
    {
        $query = Lecturer::with(['user', 'kbk'])->withCount(['publications', 'researches', 'thesisTopics']);

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(fn ($q) => $q->whereHas('user', fn ($u) => $u->where('name', 'like', "%{$search}%"))
                ->orWhere('nidn', 'like', "%{$search}%"));
        }

        if ($kbkId = $request->integer('kbk_id')) {
            $query->where('kbk_id', $kbkId);
        }

        $data = $query->orderBy('nidn')->get()->map(fn (Lecturer $l) => DataPresenter::lecturer($l));

        return response()->json(['data' => $data]);
    }

    public function store(Request $request)
    {
        $data = $this->validatePayload($request);

        $lecturer = DB::transaction(function () use ($data) {
            $user = User::create([
                'name' => $data['name'],
                'email' => $data['email'],
                'role' => 'dosen',
                'is_active' => $data['is_active'] ?? true,
                'password' => $data['password'] ?? '123456',
            ]);

            return Lecturer::create([
                'user_id' => $user->id,
                'kbk_id' => $data['kbk_id'] ?? null,
                'nidn' => $data['nidn'],
                'title' => $data['title'] ?? null,
                'functional_position' => $data['functional_position'] ?? 'Asisten Ahli',
                'education' => $data['education'] ?? null,
                'bio' => $data['bio'] ?? null,
                'expertise' => $data['expertise'] ?? null,
                'sinta_id' => $data['sinta_id'] ?? null,
                'scholar_id' => $data['scholar_id'] ?? null,
                'sinta_score_overall' => $data['sinta_score_overall'] ?? 0,
                'sinta_score_3yr' => $data['sinta_score_3yr'] ?? 0,
                'h_index' => $data['h_index'] ?? 0,
                'total_citations' => $data['total_citations'] ?? 0,
            ]);
        });

        return response()->json([
            'message' => 'Dosen berhasil ditambahkan.',
            'data' => DataPresenter::lecturer($lecturer->load(['user', 'kbk'])),
        ], 201);
    }

    public function show(Lecturer $lecturer)
    {
        $lecturer->load(['user', 'kbk'])->loadCount(['publications', 'researches', 'thesisTopics']);

        return response()->json(['data' => DataPresenter::lecturer($lecturer)]);
    }

    public function update(Request $request, Lecturer $lecturer)
    {
        $data = $this->validatePayload($request, $lecturer);

        DB::transaction(function () use ($data, $lecturer) {
            $userPayload = [
                'name' => $data['name'],
                'email' => $data['email'],
                'is_active' => $data['is_active'] ?? $lecturer->user->is_active,
            ];
            if (! empty($data['password'])) {
                $userPayload['password'] = Hash::make($data['password']);
            }
            $lecturer->user->update($userPayload);

            $lecturer->update([
                'kbk_id' => $data['kbk_id'] ?? null,
                'nidn' => $data['nidn'],
                'title' => $data['title'] ?? null,
                'functional_position' => $data['functional_position'] ?? 'Asisten Ahli',
                'education' => $data['education'] ?? null,
                'bio' => $data['bio'] ?? null,
                'expertise' => $data['expertise'] ?? null,
                'sinta_id' => $data['sinta_id'] ?? null,
                'scholar_id' => $data['scholar_id'] ?? null,
                'sinta_score_overall' => $data['sinta_score_overall'] ?? $lecturer->sinta_score_overall,
                'sinta_score_3yr' => $data['sinta_score_3yr'] ?? $lecturer->sinta_score_3yr,
                'h_index' => $data['h_index'] ?? $lecturer->h_index,
                'total_citations' => $data['total_citations'] ?? $lecturer->total_citations,
            ]);
        });

        return response()->json([
            'message' => 'Data dosen berhasil diperbarui.',
            'data' => DataPresenter::lecturer($lecturer->fresh(['user', 'kbk'])),
        ]);
    }

    public function destroy(Lecturer $lecturer)
    {
        DB::transaction(function () use ($lecturer) {
            $lecturer->user->delete();
        });

        return response()->json(['message' => 'Dosen beserta akunnya berhasil dihapus.']);
    }

    private function validatePayload(Request $request, ?Lecturer $lecturer = null): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => [
                'required', 'email', 'max:160',
                Rule::unique('users', 'email')->ignore($lecturer?->user_id),
            ],
            'password' => ['nullable', 'string', 'min:6'],
            'is_active' => ['nullable', 'boolean'],
            'nidn' => [
                'required', 'string', 'max:30',
                Rule::unique('lecturers', 'nidn')->ignore($lecturer?->id),
            ],
            'title' => ['nullable', 'string', 'max:60'],
            'kbk_id' => ['nullable', 'exists:kbks,id'],
            'functional_position' => ['nullable', 'string', 'max:80'],
            'education' => ['nullable', 'string', 'max:2000'],
            'bio' => ['nullable', 'string', 'max:3000'],
            'expertise' => ['nullable', 'string', 'max:180'],
            'sinta_id' => ['nullable', 'string', 'max:40'],
            'scholar_id' => ['nullable', 'string', 'max:100'],
            'sinta_score_overall' => ['nullable', 'numeric', 'min:0'],
            'sinta_score_3yr' => ['nullable', 'numeric', 'min:0'],
            'h_index' => ['nullable', 'integer', 'min:0'],
            'total_citations' => ['nullable', 'integer', 'min:0'],
        ], [
            'name.required' => 'Nama dosen wajib diisi.',
            'email.unique' => 'Email sudah digunakan akun lain.',
            'nidn.required' => 'NIDN wajib diisi.',
            'nidn.unique' => 'NIDN sudah terdaftar.',
            'kbk_id.exists' => 'KBK yang dipilih tidak valid.',
        ]);
    }
}
