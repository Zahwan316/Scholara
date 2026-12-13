<?php

namespace App\Http\Controllers\Api\Dosen;

use App\Http\Controllers\Controller;
use App\Models\Lecturer;
use App\Models\ThesisTopic;
use App\Support\DataPresenter;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ThesisTopicController extends Controller
{
    public function index(Request $request)
    {
        $lecturer = $this->lecturerOrFail($request);

        $query = ThesisTopic::with(['lecturer.user', 'lecturer.kbk'])
            ->withCount(['applications', 'approvedApplications'])
            ->where('lecturer_id', $lecturer->id);

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        return response()->json([
            'data' => $query->orderByDesc('created_at')->get()
                ->map(fn (ThesisTopic $t) => DataPresenter::topic($t)),
        ]);
    }

    public function store(Request $request)
    {
        $lecturer = $this->lecturerOrFail($request);
        $data = $this->validatePayload($request);
        $data['lecturer_id'] = $lecturer->id;
        $data['status'] = $data['status'] ?? 'tersedia';

        $topic = ThesisTopic::create($data);

        return response()->json([
            'message' => 'Topik skripsi berhasil dibuka.',
            'data' => DataPresenter::topic($topic->load(['lecturer.user', 'lecturer.kbk'])->loadCount(['applications', 'approvedApplications'])),
        ], 201);
    }

    public function update(Request $request, ThesisTopic $topic)
    {
        $lecturer = $this->lecturerOrFail($request);
        abort_if($topic->lecturer_id !== $lecturer->id, 403, 'Anda hanya dapat mengubah topik milik sendiri.');

        $data = $this->validatePayload($request);
        unset($data['lecturer_id']);
        $topic->update($data);

        $approved = $topic->applications()->where('status', 'disetujui')->count();
        if ($topic->status !== 'ditutup') {
            $topic->status = $approved >= $topic->quota ? 'penuh' : 'tersedia';
            $topic->save();
        }

        return response()->json([
            'message' => 'Topik skripsi berhasil diperbarui.',
            'data' => DataPresenter::topic($topic->fresh()->load(['lecturer.user', 'lecturer.kbk'])->loadCount(['applications', 'approvedApplications'])),
        ]);
    }

    public function destroy(Request $request, ThesisTopic $topic)
    {
        $lecturer = $this->lecturerOrFail($request);
        abort_if($topic->lecturer_id !== $lecturer->id, 403, 'Anda hanya dapat menghapus topik milik sendiri.');

        $topic->delete();

        return response()->json(['message' => 'Topik skripsi berhasil dihapus.']);
    }

    private function validatePayload(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string', 'min:20', 'max:3000'],
            'quota' => ['required', 'integer', 'min:1', 'max:20'],
            'status' => ['nullable', Rule::in(['tersedia', 'penuh', 'ditutup'])],
        ], [
            'quota.min' => 'Kuota topik minimal 1 mahasiswa.',
            'description.min' => 'Deskripsi topik minimal 20 karakter.',
        ]);
    }

    private function lecturerOrFail(Request $request): Lecturer
    {
        $lecturer = $request->user()->lecturer;
        abort_if(! $lecturer, 404, 'Profil dosen tidak ditemukan.');

        return $lecturer;
    }
}
