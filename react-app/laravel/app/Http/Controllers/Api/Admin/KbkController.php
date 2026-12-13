<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Kbk;
use App\Models\Lecturer;
use App\Models\Publication;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class KbkController extends Controller
{
    public function index()
    {
        $data = Kbk::withCount('lecturers')->get()->map(fn (Kbk $kbk) => $this->payload($kbk));

        return response()->json(['data' => $data]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120', 'unique:kbks,name'],
            'description' => ['nullable', 'string', 'max:2000'],
            'coordinator_name' => ['nullable', 'string', 'max:120'],
            'color_tag' => ['nullable', 'string', 'max:20'],
        ], [
            'name.unique' => 'Nama KBK sudah ada.',
        ]);

        $kbk = Kbk::create($data + ['color_tag' => $data['color_tag'] ?? '#7C6FF6']);

        return response()->json([
            'message' => 'KBK berhasil ditambahkan.',
            'data' => $this->payload($kbk->loadCount('lecturers')),
        ], 201);
    }

    public function update(Request $request, Kbk $kbk)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120', Rule::unique('kbks', 'name')->ignore($kbk->id)],
            'description' => ['nullable', 'string', 'max:2000'],
            'coordinator_name' => ['nullable', 'string', 'max:120'],
            'color_tag' => ['nullable', 'string', 'max:20'],
        ]);

        $kbk->update($data);

        return response()->json([
            'message' => 'KBK berhasil diperbarui.',
            'data' => $this->payload($kbk->fresh()->loadCount('lecturers')),
        ]);
    }

    public function destroy(Kbk $kbk)
    {
        if ($kbk->lecturers()->exists()) {
            return response()->json([
                'message' => 'KBK masih memiliki dosen. Pindahkan dosen terlebih dahulu sebelum menghapus.',
            ], 422);
        }

        $kbk->delete();

        return response()->json(['message' => 'KBK berhasil dihapus.']);
    }

    private function payload(Kbk $kbk): array
    {
        return [
            'id' => $kbk->id,
            'name' => $kbk->name,
            'description' => $kbk->description,
            'coordinator_name' => $kbk->coordinator_name,
            'color_tag' => $kbk->color_tag,
            'lecturers_count' => $kbk->lecturers_count ?? $kbk->lecturers()->count(),
            'publications_count' => Publication::whereIn(
                'lecturer_id',
                Lecturer::where('kbk_id', $kbk->id)->select('id')
            )->count(),
        ];
    }
}
