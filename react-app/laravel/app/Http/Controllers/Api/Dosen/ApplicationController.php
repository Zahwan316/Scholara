<?php

namespace App\Http\Controllers\Api\Dosen;

use App\Http\Controllers\Controller;
use App\Models\Lecturer;
use App\Models\ThesisTopic;
use App\Models\TopicApplication;
use App\Support\DataPresenter;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ApplicationController extends Controller
{
    public function index(Request $request)
    {
        $lecturer = $this->lecturerOrFail($request);

        $query = TopicApplication::with(['student', 'topic.lecturer.user', 'topic.lecturer.kbk'])
            ->whereHas('topic', fn ($q) => $q->where('lecturer_id', $lecturer->id));

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        return response()->json([
            'data' => $query->orderByDesc('created_at')->get()
                ->map(fn (TopicApplication $a) => DataPresenter::application($a)),
        ]);
    }

    public function update(Request $request, TopicApplication $application)
    {
        $lecturer = $this->lecturerOrFail($request);
        $application->load('topic');

        abort_if($application->topic->lecturer_id !== $lecturer->id, 403, 'Anda hanya dapat meninjau pengajuan untuk topik milik sendiri.');

        $data = $request->validate([
            'status' => ['required', Rule::in(['menunggu', 'disetujui', 'revisi', 'ditolak'])],
            'lecturer_note' => ['nullable', 'string', 'max:2000'],
        ], [
            'status.required' => 'Status pengajuan wajib dipilih.',
        ]);

        $topic = $application->topic;

        if ($data['status'] === 'disetujui' && $application->status !== 'disetujui') {
            $approved = $topic->applications()->where('status', 'disetujui')->count();
            if ($approved >= $topic->quota) {
                return response()->json([
                    'message' => 'Kuota topik ini sudah penuh. Tolak atau revisi pengajuan lain terlebih dahulu.',
                ], 422);
            }
        }

        $application->update($data);

        if ($topic->status !== 'ditutup') {
            $approved = $topic->applications()->where('status', 'disetujui')->count();
            $topic->status = $approved >= $topic->quota ? 'penuh' : 'tersedia';
            $topic->save();
        }

        return response()->json([
            'message' => 'Status pengajuan mahasiswa berhasil diperbarui.',
            'data' => DataPresenter::application($application->fresh()),
            'topic' => DataPresenter::topic($topic->fresh()->load(['lecturer.user', 'lecturer.kbk'])->loadCount(['applications', 'approvedApplications'])),
        ]);
    }

    private function lecturerOrFail(Request $request): Lecturer
    {
        $lecturer = $request->user()->lecturer;
        abort_if(! $lecturer, 404, 'Profil dosen tidak ditemukan.');

        return $lecturer;
    }
}
