<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Lecturer;
use App\Models\SyncLog;
use App\Services\StatisticsService;
use App\Services\Sync\AcademicSyncManager;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class SyncController extends Controller
{
    public function index(StatisticsService $statistics)
    {
        return response()->json([
            'sync_queue' => $statistics->syncQueue(),
            'logs' => $this->logsPayload(),
            'mode' => config('scholara.sync.mode'),
        ]);
    }

    public function lecturer(Request $request, Lecturer $lecturer, AcademicSyncManager $manager)
    {
        $data = $request->validate([
            'source' => ['nullable', Rule::in(['sinta', 'scholar', 'both'])],
        ]);

        $result = $manager->sync($lecturer, $data['source'] ?? 'both', $request->user());

        return response()->json($result, $result['status'] === 'error' ? 502 : 200);
    }

    public function all(Request $request, AcademicSyncManager $manager)
    {
        $data = $request->validate([
            'source' => ['nullable', Rule::in(['sinta', 'scholar', 'both'])],
        ]);
        $source = $data['source'] ?? 'both';

        $lecturers = Lecturer::with(['user', 'kbk'])->get();
        $summary = ['lecturers' => $lecturers->count(), 'added' => 0, 'updated' => 0, 'errors' => 0, 'failed' => []];

        foreach ($lecturers as $lecturer) {
            $result = $manager->sync($lecturer, $source, $request->user());
            $summary['added'] += $result['added'];
            $summary['updated'] += $result['updated'];
            if ($result['status'] === 'error') {
                $summary['errors']++;
                $summary['failed'][] = $lecturer->displayName();
            }
        }

        return response()->json([
            'message' => "Sinkronisasi {$summary['lecturers']} dosen selesai. {$summary['added']} publikasi baru.",
            'summary' => $summary,
            'logs' => $this->logsPayload(),
        ]);
    }

    public function logs()
    {
        return response()->json(['data' => $this->logsPayload()]);
    }

    private function logsPayload()
    {
        return SyncLog::orderByDesc('created_at')->limit(50)->get()->map(fn (SyncLog $log) => [
            'id' => $log->id,
            'lecturer_name' => $log->lecturer_name,
            'source' => $log->source,
            'status' => $log->status,
            'message' => $log->message,
            'publications_added' => $log->publications_added,
            'publications_updated' => $log->publications_updated,
            'triggered_by' => $log->triggered_by,
            'created_at' => $log->created_at?->toIso8601String(),
        ]);
    }
}
