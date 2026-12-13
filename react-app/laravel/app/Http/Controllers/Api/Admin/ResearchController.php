<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Research;
use App\Support\DataPresenter;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ResearchController extends Controller
{
    public function index(Request $request)
    {
        $query = Research::with('lecturer.user');

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where('title', 'like', "%{$search}%");
        }

        if ($lecturerId = $request->integer('lecturer_id')) {
            $query->where('lecturer_id', $lecturerId);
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
        $data = $this->validatePayload($request);
        $research = Research::create($data);

        return response()->json([
            'message' => 'Data penelitian/abdimas berhasil ditambahkan.',
            'data' => DataPresenter::research($research->load('lecturer.user')),
        ], 201);
    }

    public function update(Request $request, Research $research)
    {
        $research->update($this->validatePayload($request));

        return response()->json([
            'message' => 'Data penelitian/abdimas berhasil diperbarui.',
            'data' => DataPresenter::research($research->fresh('lecturer.user')),
        ]);
    }

    public function destroy(Research $research)
    {
        $research->delete();

        return response()->json(['message' => 'Data penelitian/abdimas berhasil dihapus.']);
    }

    private function validatePayload(Request $request): array
    {
        return $request->validate([
            'lecturer_id' => ['required', 'exists:lecturers,id'],
            'title' => ['required', 'string', 'max:500'],
            'type' => ['required', Rule::in(['penelitian', 'abdimas'])],
            'funding_source' => ['nullable', 'string', 'max:200'],
            'year' => ['required', 'integer', 'min:2000', 'max:'.(now()->year + 1)],
            'role' => ['required', 'string', 'max:80'],
        ]);
    }
}
