<?php

namespace App\Http\Controllers\Api\Dosen;

use App\Http\Controllers\Controller;
use App\Models\SyncLog;
use App\Services\Sync\AcademicSyncManager;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class SyncController extends Controller
{
    public function self(Request $request, AcademicSyncManager $manager)
    {
        $lecturer = $request->user()->lecturer;
        abort_if(! $lecturer, 404, 'Profil dosen tidak ditemukan.');

        $data = $request->validate([
            'source' => ['nullable', Rule::in(['sinta', 'scholar', 'both'])],
        ]);

        $result = $manager->sync($lecturer, $data['source'] ?? 'both', $request->user());

        return response()->json($result, $result['status'] === 'error' ? 502 : 200);
    }

    public function logs(Request $request)
    {
        $lecturer = $request->user()->lecturer;
        abort_if(! $lecturer, 404, 'Profil dosen tidak ditemukan.');

        $logs = SyncLog::where('lecturer_id', $lecturer->id)
            ->orderByDesc('created_at')
            ->limit(20)
            ->get();

        return response()->json(['data' => $logs]);
    }
}
