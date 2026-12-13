<?php

namespace App\Http\Controllers\Api\Mahasiswa;

use App\Http\Controllers\Controller;
use App\Models\Lecturer;
use App\Models\LecturerBookmark;
use App\Support\DataPresenter;
use Illuminate\Http\Request;

class BookmarkController extends Controller
{
    public function index(Request $request)
    {
        $bookmarks = LecturerBookmark::with(['lecturer.user', 'lecturer.kbk'])
            ->withCount('lecturer')
            ->where('student_id', $request->user()->id)
            ->latest()
            ->get()
            ->map(fn (LecturerBookmark $b) => DataPresenter::bookmark($b));

        return response()->json(['data' => $bookmarks]);
    }

    public function store(Request $request, Lecturer $lecturer)
    {
        $bookmark = LecturerBookmark::firstOrCreate([
            'student_id' => $request->user()->id,
            'lecturer_id' => $lecturer->id,
        ]);

        return response()->json([
            'message' => 'Dosen berhasil disimpan ke daftar rujukan.',
            'data' => DataPresenter::bookmark($bookmark->load(['lecturer.user', 'lecturer.kbk'])),
        ], $bookmark->wasRecentlyCreated ? 201 : 200);
    }

    public function destroy(Request $request, Lecturer $lecturer)
    {
        LecturerBookmark::where('student_id', $request->user()->id)
            ->where('lecturer_id', $lecturer->id)
            ->delete();

        return response()->json(['message' => 'Dosen dihapus dari daftar rujukan.']);
    }
}
