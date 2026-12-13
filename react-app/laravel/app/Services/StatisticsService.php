<?php

namespace App\Services;

use App\Models\Kbk;
use App\Models\Lecturer;
use App\Models\Publication;
use App\Models\ResearchNews;
use App\Models\SyncLog;
use App\Models\ThesisTopic;
use App\Models\TopicApplication;
use App\Models\User;
use App\Support\DataPresenter;
use Illuminate\Support\Collection;

class StatisticsService
{
    public function overview(): array
    {
        $lecturers = Lecturer::with(['user', 'kbk'])
            ->withCount(['publications', 'researches', 'thesisTopics'])
            ->get();

        $publications = Publication::with(['lecturer.user', 'lecturer.kbk'])->get();
        $kbks = Kbk::all();

        $targets = config('scholara.targets');
        $totalLecturers = max($lecturers->count(), 1);

        $sintaJournal = $publications->whereIn('sinta_tier', [1, 2])->count();
        $scopus = $publications->where('is_scopus', true)->count();
        $scholarComplete = $lecturers->filter(fn (Lecturer $l) => filled($l->scholar_id))->count();

        $progress = [
            $this->progressRow('sinta_1_2', 'Jurnal SINTA 1-2', $sintaJournal, $targets['sinta_journal']),
            $this->progressRow('scopus', 'Publikasi Scopus', $scopus, $targets['scopus']),
            $this->progressRow(
                'scholar_id',
                'Kelengkapan ID Scholar Dosen',
                $scholarComplete,
                $lecturers->count() ?: 1,
                true,
            ),
        ];

        $startYear = now()->year - 6;
        $trend = collect(range($startYear, now()->year))->map(function (int $year) use ($publications) {
            $yearly = $publications->where('year', $year);

            return [
                'year' => $year,
                'publications' => $yearly->count(),
                'citations' => (int) $yearly->sum('citations'),
            ];
        })->values();

        $kbkStats = $kbks->map(function (Kbk $kbk) use ($lecturers, $publications) {
            $lecturerIds = $lecturers->where('kbk_id', $kbk->id)->pluck('id');
            $pubs = $publications->whereIn('lecturer_id', $lecturerIds);

            return [
                'id' => $kbk->id,
                'name' => $kbk->name,
                'color_tag' => $kbk->color_tag,
                'coordinator_name' => $kbk->coordinator_name,
                'lecturers_count' => $lecturerIds->count(),
                'publications_count' => $pubs->count(),
                'citations' => (int) $pubs->sum('citations'),
                'scopus_count' => $pubs->where('is_scopus', true)->count(),
                'avg_sinta_3yr' => round($lecturers->where('kbk_id', $kbk->id)->avg('sinta_score_3yr') ?? 0, 1),
            ];
        })->values();

        $topLecturers = $lecturers->sortByDesc('total_citations')->take(5)->values()
            ->map(fn (Lecturer $l) => DataPresenter::lecturer($l));

        return [
            'totals' => [
                'lecturers' => $lecturers->count(),
                'publications' => $publications->count(),
                'citations' => (int) $publications->sum('citations'),
                'avg_sinta_overall' => round($lecturers->avg('sinta_score_overall') ?? 0, 1),
                'avg_sinta_3yr' => round($lecturers->avg('sinta_score_3yr') ?? 0, 1),
                'scopus' => $scopus,
                'sinta_journal' => $sintaJournal,
                'h_index_avg' => round($lecturers->avg('h_index') ?? 0, 1),
                'lecturers_with_scholar' => $scholarComplete,
                'needs_sync' => $lecturers->filter(fn (Lecturer $l) => $this->needsSync($l))->count(),
            ],
            'progress' => $progress,
            'trend' => $trend,
            'kbk_stats' => $kbkStats,
            'top_lecturers' => $topLecturers,
            'generated_at' => now()->toIso8601String(),
        ];
    }

    public function syncQueue(): array
    {
        $lecturers = Lecturer::with(['user', 'kbk'])
            ->withCount(['publications'])
            ->get();

        $groups = [
            'perlu_sync' => collect(),
            'terjadwal' => collect(),
            'terverifikasi' => collect(),
        ];

        foreach ($lecturers as $lecturer) {
            $days = $lecturer->last_synced_at
                ? (int) $lecturer->last_synced_at->diffInDays(now())
                : null;

            if ($days === null || $days > (int) config('scholara.sync.stale_after_days')) {
                $groups['perlu_sync']->push($lecturer);
            } elseif ($days > (int) config('scholara.sync.schedule_window_days')) {
                $groups['terjadwal']->push($lecturer);
            } else {
                $groups['terverifikasi']->push($lecturer);
            }
        }

        return collect($groups)->map(
            fn (Collection $items) => $items->map(fn (Lecturer $l) => DataPresenter::lecturer($l))->values()
        )->all();
    }

    public function adminDashboard(): array
    {
        $overview = $this->overview();

        $recentPublications = Publication::with(['lecturer.user', 'lecturer.kbk'])
            ->orderByDesc('year')
            ->orderByDesc('created_at')
            ->limit(6)
            ->get()
            ->map(fn (Publication $p) => DataPresenter::publication($p));

        $logs = SyncLog::orderByDesc('created_at')->limit(6)->get()->map(fn (SyncLog $log) => [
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

        return [
            'overview' => $overview,
            'sync_queue' => $this->syncQueue(),
            'recent_publications' => $recentPublications,
            'logs' => $logs,
            'kbks' => Kbk::withCount('lecturers')->get()->map(fn (Kbk $k) => [
                'id' => $k->id,
                'name' => $k->name,
                'color_tag' => $k->color_tag,
                'coordinator_name' => $k->coordinator_name,
                'description' => $k->description,
                'lecturers_count' => $k->lecturers_count,
                'publications_count' => Publication::whereIn(
                    'lecturer_id',
                    Lecturer::where('kbk_id', $k->id)->select('id')
                )->count(),
            ]),
            'news_count' => ResearchNews::count(),
            'active_topics' => ThesisTopic::where('status', 'tersedia')->count(),
            'pending_applications' => TopicApplication::where('status', 'menunggu')->count(),
        ];
    }

    public function dosenDashboard(Lecturer $lecturer): array
    {
        $lecturer->load(['user', 'kbk']);
        $lecturer->loadCount(['publications', 'researches', 'thesisTopics']);

        $applications = TopicApplication::with(['student', 'topic.lecturer.user', 'topic.lecturer.kbk'])
            ->whereHas('topic', fn ($q) => $q->where('lecturer_id', $lecturer->id))
            ->orderByDesc('created_at')
            ->get();

        $applicationsData = $applications->map(fn (TopicApplication $a) => DataPresenter::application($a));

        $topics = ThesisTopic::with(['lecturer.user', 'lecturer.kbk'])
            ->withCount(['applications', 'approvedApplications'])
            ->where('lecturer_id', $lecturer->id)
            ->orderByDesc('created_at')
            ->get()
            ->map(fn (ThesisTopic $t) => DataPresenter::topic($t));

        $recentPublications = Publication::where('lecturer_id', $lecturer->id)
            ->orderByDesc('year')
            ->orderByDesc('citations')
            ->limit(6)
            ->get()
            ->map(fn (Publication $p) => DataPresenter::publication($p, false));

        $publications = Publication::where('lecturer_id', $lecturer->id)->get();
        $trend = $this->trendFromPublications($publications);

        return [
            'lecturer' => DataPresenter::lecturer($lecturer),
            'metrics' => [
                'sinta_score_overall' => (float) $lecturer->sinta_score_overall,
                'sinta_score_3yr' => (float) $lecturer->sinta_score_3yr,
                'total_citations' => (int) $lecturer->total_citations,
                'h_index' => (int) $lecturer->h_index,
                'publications_count' => $lecturer->publications_count,
                'featured_count' => $publications->where('is_featured', true)->count(),
            ],
            'trend' => $trend,
            'applications' => [
                'all' => $applicationsData,
                'menunggu' => $applicationsData->where('status', 'menunggu')->values(),
                'disetujui' => $applicationsData->where('status', 'disetujui')->values(),
            ],
            'recent_publications' => $recentPublications,
            'topics' => $topics,
            'sync_logs' => SyncLog::where('lecturer_id', $lecturer->id)
                ->orderByDesc('created_at')->limit(4)->get(),
        ];
    }

    public function mahasiswaDashboard(User $student): array
    {
        $applications = TopicApplication::with(['student', 'topic.lecturer.user', 'topic.lecturer.kbk'])
            ->where('student_id', $student->id)
            ->orderByDesc('created_at')
            ->get()
            ->map(fn (TopicApplication $a) => DataPresenter::application($a));

        $bookmarks = $student->bookmarks()
            ->with(['lecturer.user', 'lecturer.kbk'])
            ->withCount('lecturer')
            ->latest()
            ->get()
            ->map(fn ($b) => DataPresenter::bookmark($b));

        $topics = ThesisTopic::with(['lecturer.user', 'lecturer.kbk'])
            ->withCount(['applications', 'approvedApplications'])
            ->where('status', 'tersedia')
            ->orderByDesc('created_at')
            ->limit(6)
            ->get()
            ->map(fn (ThesisTopic $t) => DataPresenter::topic($t));

        $news = ResearchNews::with('author')
            ->orderByDesc('published_at')
            ->limit(5)
            ->get()
            ->map(fn (ResearchNews $n) => DataPresenter::news($n));

        return [
            'student' => DataPresenter::user($student),
            'applications' => $applications,
            'summary' => [
                'total_applications' => $applications->count(),
                'menunggu' => $applications->where('status', 'menunggu')->count(),
                'disetujui' => $applications->where('status', 'disetujui')->count(),
                'revisi' => $applications->where('status', 'revisi')->count(),
                'bookmarks' => $bookmarks->count(),
            ],
            'bookmarks' => $bookmarks,
            'topics' => $topics,
            'news' => $news,
        ];
    }

    public function accreditationReport(): array
    {
        $overview = $this->overview();

        $lecturers = Lecturer::with(['user', 'kbk'])
            ->withCount([
                'publications',
                'publications as scopus_publications_count' => fn ($q) => $q->where('is_scopus', true),
                'publications as featured_publications_count' => fn ($q) => $q->where('is_featured', true),
                'researches',
                'thesisTopics',
            ])
            ->get()
            ->map(fn (Lecturer $l) => [
                'id' => $l->id,
                'name' => $l->displayName(),
                'nidn' => $l->nidn,
                'kbk' => $l->kbk?->name,
                'functional_position' => $l->functional_position,
                'sinta_score_overall' => (float) $l->sinta_score_overall,
                'sinta_score_3yr' => (float) $l->sinta_score_3yr,
                'h_index' => (int) $l->h_index,
                'total_citations' => (int) $l->total_citations,
                'publications_count' => $l->publications_count,
                'scopus_publications_count' => $l->scopus_publications_count,
                'featured_publications_count' => $l->featured_publications_count,
                'researches_count' => $l->researches_count,
                'thesis_topics_count' => $l->thesis_topics_count,
                'last_synced_at' => $l->last_synced_at?->toIso8601String(),
            ]);

        return [
            'overview' => $overview,
            'lecturers' => $lecturers,
            'generated_at' => now()->toIso8601String(),
        ];
    }

    public function trendFromPublications(Collection $publications): array
    {
        return collect(range(now()->year - 6, now()->year))->map(function (int $year) use ($publications) {
            $yearly = $publications->where('year', $year);

            return [
                'year' => $year,
                'publications' => $yearly->count(),
                'citations' => (int) $yearly->sum('citations'),
            ];
        })->values()->all();
    }

    public function needsSync(Lecturer $lecturer): bool
    {
        if (! $lecturer->last_synced_at) {
            return true;
        }

        return $lecturer->last_synced_at->diffInDays(now()) > (int) config('scholara.sync.stale_after_days');
    }

    private function progressRow(string $key, string $label, int $current, int $target, bool $isPercent = false): array
    {
        $target = max($target, 1);

        return [
            'key' => $key,
            'label' => $label,
            'current' => $current,
            'target' => $target,
            'percent' => min(100, (int) round($current / $target * 100)),
            'unit' => $isPercent ? 'percent' : 'count',
        ];
    }
}
