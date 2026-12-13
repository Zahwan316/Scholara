<?php

namespace App\Http\Controllers\Api\Mahasiswa;

use App\Http\Controllers\Controller;
use App\Models\ThesisTopic;
use App\Models\TopicApplication;
use App\Support\DataPresenter;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
    public function index(Request $request)
    {
        $query = TopicApplication::with(['student', 'topic.lecturer.user', 'topic.lecturer.kbk'])
            ->where('student_id', $request->user()->id);

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        return response()->json([
            'data' => $query->orderByDesc('created_at')->get()
                ->map(fn (TopicApplication $a) => DataPresenter::application($a)),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'topic_id' => ['required', 'exists:thesis_topics,id'],
            'proposal_summary' => ['required', 'string', 'min:20', 'max:3000'],
        ], [
            'topic_id.required' => 'Topik skripsi wajib dipilih.',
            'proposal_summary.min' => 'Ringkasan rencana minimal 20 karakter.',
        ]);

        $topic = ThesisTopic::withCount(['approvedApplications'])->findOrFail($data['topic_id']);

        if ($topic->status !== 'tersedia') {
            return response()->json(['message' => 'Topik ini sedang tidak menerima pengajuan.'], 422);
        }

        if ($topic->approved_applications_count >= $topic->quota) {
            return response()->json(['message' => 'Kuota topik ini sudah penuh.'], 422);
        }

        $exists = TopicApplication::where('topic_id', $topic->id)
            ->where('student_id', $request->user()->id)
            ->exists();

        if ($exists) {
            return response()->json(['message' => 'Anda sudah pernah mengajukan minat pada topik ini.'], 422);
        }

        $application = TopicApplication::create([
            'topic_id' => $topic->id,
            'student_id' => $request->user()->id,
            'proposal_summary' => $data['proposal_summary'],
            'status' => 'menunggu',
        ]);

        return response()->json([
            'message' => 'Pengajuan minat berhasil dikirim. Pantau statusnya secara berkala.',
            'data' => DataPresenter::application($application->load(['student', 'topic.lecturer.user', 'topic.lecturer.kbk'])),
        ], 201);
    }

    public function destroy(Request $request, TopicApplication $application)
    {
        abort_if($application->student_id !== $request->user()->id, 403, 'Anda hanya dapat membatalkan pengajuan milik sendiri.');

        if ($application->status !== 'menunggu') {
            return response()->json(['message' => 'Hanya pengajuan berstatus menunggu yang dapat dibatalkan.'], 422);
        }

        $application->delete();

        return response()->json(['message' => 'Pengajuan berhasil dibatalkan.']);
    }
}
