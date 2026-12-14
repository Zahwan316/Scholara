<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Kbk;
use App\Models\Lecturer;
use App\Models\LecturerBookmark;
use App\Models\Publication;
use App\Models\ResearchNews;
use App\Models\ThesisTopic;
use App\Services\StatisticsService;
use App\Support\DataPresenter;
use Illuminate\Http\Request;

class CatalogController extends Controller
{
    public function stats(StatisticsService $statistics)
    {
        return response()->json($statistics->overview());
    }

    public function kbks()
    {
        $data = Kbk::withCount('lecturers')->get()->map(function (Kbk $kbk) {
            $publications = Publication::whereIn(
                'lecturer_id',
                Lecturer::where('kbk_id', $kbk->id)->select('id')
            )->count();

            return [
                'id' => $kbk->id,
                'name' => $kbk->name,
                'study_program' => $kbk->study_program,
                'description' => $kbk->description,
                'scope' => $kbk->scope,
                'roadmap_image' => $kbk->roadmap_image,
                'coordinator_name' => $kbk->coordinator_name,
                'color_tag' => $kbk->color_tag,
                'lecturers_count' => $kbk->lecturers_count,
                'publications_count' => $publications,
            ];
        });

        return response()->json(['data' => $data]);
    }

    public function lecturers(Request $request)
    {
        $query = Lecturer::with(['user', 'kbk'])->withCount(['publications', 'researches', 'thesisTopics']);

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(function ($q) use ($search) {
                $q->whereHas('user', fn ($u) => $u->where('name', 'like', "%{$search}%"))
                    ->orWhere('nidn', 'like', "%{$search}%")
                    ->orWhere('expertise', 'like', "%{$search}%")
                    ->orWhereHas('publications', fn ($p) => $p->where('title', 'like', "%{$search}%"));
            });
        }

        if ($kbkId = $request->integer('kbk_id')) {
            $query->where('kbk_id', $kbkId);
        }

        if ($year = $request->integer('year')) {
            $query->whereHas('publications', fn ($p) => $p->where('year', $year));
        }

        match ($request->string('sort')->toString()) {
            'citations' => $query->orderByDesc('total_citations'),
            'sinta' => $query->orderByDesc('sinta_score_3yr'),
            'name' => $query->orderBy('nidn'),
            default => $query->orderByDesc('sinta_score_overall'),
        };

        $data = $query->get()->map(fn (Lecturer $lecturer) => DataPresenter::lecturer($lecturer));

        return response()->json([
            'data' => $data,
            'meta' => ['total' => $data->count()],
        ]);
    }

    public function lecturer(Request $request, Lecturer $lecturer, StatisticsService $statistics)
    {
        $lecturer->load(['user', 'kbk']);
        $lecturer->loadCount(['publications', 'researches', 'thesisTopics']);

        $publications = $lecturer->publications()->orderByDesc('year')->orderByDesc('citations')->get();
        $researches = $lecturer->researches()->orderByDesc('year')->get();

        $topics = ThesisTopic::with(['lecturer.user', 'lecturer.kbk'])
            ->withCount(['applications', 'approvedApplications'])
            ->where('lecturer_id', $lecturer->id)
            ->orderByDesc('created_at')
            ->get()
            ->map(fn (ThesisTopic $topic) => DataPresenter::topic($topic));

        $isBookmarked = false;
        if ($student = $request->user('sanctum')) {
            $isBookmarked = LecturerBookmark::where('student_id', $student->id)
                ->where('lecturer_id', $lecturer->id)
                ->exists();
        }

        return response()->json([
            'data' => [
                'lecturer' => DataPresenter::lecturer($lecturer),
                'publications' => $publications->map(fn (Publication $p) => DataPresenter::publication($p, false)),
                'featured_publications' => $publications->where('is_featured', true)->values()
                    ->map(fn (Publication $p) => DataPresenter::publication($p, false)),
                'researches' => $researches->map(fn ($r) => DataPresenter::research($r)),
                'thesis_topics' => $topics,
                'trend' => $statistics->trendFromPublications($publications),
                'is_bookmarked' => $isBookmarked,
            ],
        ]);
    }

    public function publications(Request $request)
    {
        $query = Publication::with(['lecturer.user', 'lecturer.kbk']);

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(fn ($q) => $q->where('title', 'like', "%{$search}%")
                ->orWhere('venue', 'like', "%{$search}%"));
        }

        if ($year = $request->integer('year')) {
            $query->where('year', $year);
        }

        if ($kbkId = $request->integer('kbk_id')) {
            $query->whereHas('lecturer', fn ($q) => $q->where('kbk_id', $kbkId));
        }

        if ($source = $request->string('source')->toString()) {
            $query->where('source', $source);
        }

        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }

        if ($lecturerId = $request->integer('lecturer_id')) {
            $query->where('lecturer_id', $lecturerId);
        }

        if ($request->boolean('scopus')) {
            $query->where('is_scopus', true);
        }

        $data = $query->orderByDesc('year')->orderByDesc('citations')->limit(200)->get()
            ->map(fn (Publication $p) => DataPresenter::publication($p));

        $years = Publication::select('year')->distinct()->orderByDesc('year')->pluck('year');

        return response()->json([
            'data' => $data,
            'meta' => ['total' => $data->count(), 'years' => $years],
        ]);
    }

    public function news(Request $request)
    {
        $query = ResearchNews::with('author');

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(fn ($q) => $q->where('title', 'like', "%{$search}%")
                ->orWhere('content', 'like', "%{$search}%"));
        }

        if ($category = $request->string('category')->toString()) {
            $query->where('category', $category);
        }

        $data = $query->orderByDesc('published_at')->orderByDesc('id')->get()
            ->map(fn (ResearchNews $n) => DataPresenter::news($n));

        $categories = ResearchNews::select('category')->distinct()->pluck('category');

        return response()->json([
            'data' => $data,
            'meta' => ['categories' => $categories],
        ]);
    }

    public function newsDetail(ResearchNews $news)
    {
        return response()->json(['data' => DataPresenter::news($news)]);
    }

    public function topics(Request $request)
    {
        $query = ThesisTopic::with(['lecturer.user', 'lecturer.kbk'])
            ->withCount(['applications', 'approvedApplications']);

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(fn ($q) => $q->where('title', 'like', "%{$search}%")
                ->orWhere('description', 'like', "%{$search}%")
                ->orWhereHas('lecturer.user', fn ($u) => $u->where('name', 'like', "%{$search}%")));
        }

        if ($kbkId = $request->integer('kbk_id')) {
            $query->whereHas('lecturer', fn ($q) => $q->where('kbk_id', $kbkId));
        }

        $data = $query->orderByDesc('created_at')->get()
            ->map(fn (ThesisTopic $t) => DataPresenter::topic($t));

        return response()->json(['data' => $data, 'meta' => ['total' => $data->count()]]);
    }
}
