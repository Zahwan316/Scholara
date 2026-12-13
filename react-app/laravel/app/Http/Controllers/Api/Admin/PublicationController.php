<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Publication;
use App\Support\DataPresenter;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PublicationController extends Controller
{
    public function index(Request $request)
    {
        $query = Publication::with(['lecturer.user', 'lecturer.kbk']);

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(fn ($q) => $q->where('title', 'like', "%{$search}%")
                ->orWhere('venue', 'like', "%{$search}%"));
        }

        if ($lecturerId = $request->integer('lecturer_id')) {
            $query->where('lecturer_id', $lecturerId);
        }

        if ($source = $request->string('source')->toString()) {
            $query->where('source', $source);
        }

        if ($year = $request->integer('year')) {
            $query->where('year', $year);
        }

        if ($kbkId = $request->integer('kbk_id')) {
            $query->whereHas('lecturer', fn ($q) => $q->where('kbk_id', $kbkId));
        }

        $data = $query->orderByDesc('year')->orderByDesc('created_at')->get()
            ->map(fn (Publication $p) => DataPresenter::publication($p));

        return response()->json(['data' => $data]);
    }

    public function store(Request $request)
    {
        $data = $this->validatePayload($request);
        $publication = Publication::create($data);

        return response()->json([
            'message' => 'Publikasi berhasil ditambahkan.',
            'data' => DataPresenter::publication($publication->load(['lecturer.user', 'lecturer.kbk'])),
        ], 201);
    }

    public function update(Request $request, Publication $publication)
    {
        $data = $this->validatePayload($request);
        $publication->update($data);

        return response()->json([
            'message' => 'Publikasi berhasil diperbarui.',
            'data' => DataPresenter::publication($publication->fresh(['lecturer.user', 'lecturer.kbk'])),
        ]);
    }

    public function destroy(Publication $publication)
    {
        $publication->delete();

        return response()->json(['message' => 'Publikasi berhasil dihapus.']);
    }

    private function validatePayload(Request $request): array
    {
        return $request->validate([
            'lecturer_id' => ['required', 'exists:lecturers,id'],
            'title' => ['required', 'string', 'max:500'],
            'year' => ['required', 'integer', 'min:1990', 'max:'.(now()->year + 1)],
            'venue' => ['required', 'string', 'max:255'],
            'citations' => ['nullable', 'integer', 'min:0'],
            'source' => ['required', Rule::in(['sinta', 'scholar', 'manual'])],
            'link' => ['nullable', 'url', 'max:1000'],
            'sinta_tier' => ['nullable', 'integer', 'between:1,6'],
            'is_scopus' => ['nullable', 'boolean'],
            'is_featured' => ['nullable', 'boolean'],
        ], [
            'lecturer_id.required' => 'Dosen pemilik publikasi wajib dipilih.',
            'title.required' => 'Judul publikasi wajib diisi.',
            'year.required' => 'Tahun terbit wajib diisi.',
            'venue.required' => 'Nama jurnal/prosiding wajib diisi.',
            'link.url' => 'Tautan publikasi harus berupa URL yang valid.',
            'sinta_tier.between' => 'SINTA tier harus bernilai 1 sampai 6.',
        ]);
    }
}
