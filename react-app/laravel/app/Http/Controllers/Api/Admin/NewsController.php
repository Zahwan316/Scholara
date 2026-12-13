<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ResearchNews;
use App\Support\DataPresenter;
use Illuminate\Http\Request;

class NewsController extends Controller
{
    public function index(Request $request)
    {
        $query = ResearchNews::with('author');

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where('title', 'like', "%{$search}%");
        }

        if ($category = $request->string('category')->toString()) {
            $query->where('category', $category);
        }

        return response()->json([
            'data' => $query->orderByDesc('published_at')->get()
                ->map(fn (ResearchNews $n) => DataPresenter::news($n)),
            'meta' => ['categories' => ResearchNews::select('category')->distinct()->pluck('category')],
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validatePayload($request);
        $data['author_id'] = $request->user()->id;

        $news = ResearchNews::create($data);

        return response()->json([
            'message' => 'Berita riset berhasil dipublikasikan.',
            'data' => DataPresenter::news($news->load('author')),
        ], 201);
    }

    public function update(Request $request, ResearchNews $news)
    {
        $news->update($this->validatePayload($request));

        return response()->json([
            'message' => 'Berita riset berhasil diperbarui.',
            'data' => DataPresenter::news($news->fresh('author')),
        ]);
    }

    public function destroy(ResearchNews $news)
    {
        $news->delete();

        return response()->json(['message' => 'Berita riset berhasil dihapus.']);
    }

    private function validatePayload(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string', 'min:20'],
            'category' => ['required', 'string', 'max:60'],
            'published_at' => ['required', 'date'],
        ], [
            'content.min' => 'Isi berita minimal 20 karakter.',
        ]);
    }
}
