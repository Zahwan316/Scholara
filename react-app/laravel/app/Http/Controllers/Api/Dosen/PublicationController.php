<?php

namespace App\Http\Controllers\Api\Dosen;

use App\Http\Controllers\Controller;
use App\Models\Lecturer;
use App\Models\Publication;
use App\Support\DataPresenter;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PublicationController extends Controller
{
    public function index(Request $request)
    {
        $lecturer = $this->lecturerOrFail($request);
        $query = Publication::where('lecturer_id', $lecturer->id);

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(fn ($q) => $q->where('title', 'like', "%{$search}%")
                ->orWhere('venue', 'like', "%{$search}%"));
        }

        if ($source = $request->string('source')->toString()) {
            $query->where('source', $source);
        }

        return response()->json([
            'data' => $query->orderByDesc('year')->get()
                ->map(fn (Publication $p) => DataPresenter::publication($p, false)),
        ]);
    }

    public function store(Request $request)
    {
        $lecturer = $this->lecturerOrFail($request);
        $data = $this->validatePayload($request);
        $data['lecturer_id'] = $lecturer->id;

        $publication = Publication::create($data);

        return response()->json([
            'message' => 'Publikasi berhasil ditambahkan ke portofolio Anda.',
            'data' => DataPresenter::publication($publication, false),
        ], 201);
    }

    public function update(Request $request, Publication $publication)
    {
        $lecturer = $this->lecturerOrFail($request);
        abort_if($publication->lecturer_id !== $lecturer->id, 403, 'Anda hanya dapat mengubah publikasi milik sendiri.');

        $data = $this->validatePayload($request);
        unset($data['lecturer_id']);
        $publication->update($data);

        return response()->json([
            'message' => 'Publikasi berhasil diperbarui.',
            'data' => DataPresenter::publication($publication->fresh(), false),
        ]);
    }

    public function destroy(Request $request, Publication $publication)
    {
        $lecturer = $this->lecturerOrFail($request);
        abort_if($publication->lecturer_id !== $lecturer->id, 403, 'Anda hanya dapat menghapus publikasi milik sendiri.');

        $publication->delete();

        return response()->json(['message' => 'Publikasi berhasil dihapus.']);
    }

    private function validatePayload(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:500'],
            'year' => ['required', 'integer', 'min:1990', 'max:'.(now()->year + 1)],
            'venue' => ['required', 'string', 'max:255'],
            'citations' => ['nullable', 'integer', 'min:0'],
            'source' => ['required', Rule::in(['sinta', 'scholar', 'manual'])],
            'link' => ['nullable', 'url', 'max:1000'],
            'sinta_tier' => ['nullable', 'integer', 'between:1,6'],
            'is_scopus' => ['nullable', 'boolean'],
            'is_featured' => ['nullable', 'boolean'],
        ]);
    }

    private function lecturerOrFail(Request $request): Lecturer
    {
        $lecturer = $request->user()->lecturer;
        abort_if(! $lecturer, 404, 'Profil dosen tidak ditemukan.');

        return $lecturer;
    }
}
