<?php

namespace App\Http\Controllers\Api\Dosen;

use App\Http\Controllers\Controller;
use App\Models\Lecturer;
use App\Models\Research;
use App\Support\DataPresenter;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ResearchController extends Controller
{
    public function index(Request $request)
    {
        $lecturer = $this->lecturerOrFail($request);
        $query = Research::where('lecturer_id', $lecturer->id);

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where('title', 'like', "%{$search}%");
        }

        if ($type = $request->string('type')->toString()) {
            $query->where('type', $type);
        }

        return response()->json([
            'data' => $query->orderByDesc('year')->get()->map(fn (Research $r) => DataPresenter::research($r)),
        ]);
    }

    public function store(Request $request)
    {
        $lecturer = $this->lecturerOrFail($request);
        $data = $this->validatePayload($request);
        $data['lecturer_id'] = $lecturer->id;

        $research = Research::create($data);

        return response()->json([
            'message' => 'Data penelitian/abdimas berhasil ditambahkan.',
            'data' => DataPresenter::research($research),
        ], 201);
    }

    public function update(Request $request, Research $research)
    {
        $lecturer = $this->lecturerOrFail($request);
        abort_if($research->lecturer_id !== $lecturer->id, 403, 'Anda hanya dapat mengubah data milik sendiri.');

        $data = $this->validatePayload($request);
        unset($data['lecturer_id']);
        $research->update($data);

        return response()->json([
            'message' => 'Data penelitian/abdimas berhasil diperbarui.',
            'data' => DataPresenter::research($research->fresh()),
        ]);
    }

    public function destroy(Request $request, Research $research)
    {
        $lecturer = $this->lecturerOrFail($request);
        abort_if($research->lecturer_id !== $lecturer->id, 403, 'Anda hanya dapat menghapus data milik sendiri.');

        $research->delete();

        return response()->json(['message' => 'Data penelitian/abdimas berhasil dihapus.']);
    }

    private function validatePayload(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:500'],
            'type' => ['required', Rule::in(['penelitian', 'abdimas'])],
            'funding_source' => ['nullable', 'string', 'max:200'],
            'year' => ['required', 'integer', 'min:2000', 'max:'.(now()->year + 1)],
            'role' => ['required', 'string', 'max:80'],
        ]);
    }

    private function lecturerOrFail(Request $request): Lecturer
    {
        $lecturer = $request->user()->lecturer;
        abort_if(! $lecturer, 404, 'Profil dosen tidak ditemukan.');

        return $lecturer;
    }
}
