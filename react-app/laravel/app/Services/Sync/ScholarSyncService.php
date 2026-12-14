<?php

namespace App\Services\Sync;

use App\Models\Lecturer;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class ScholarSyncService
{
    public function __construct(
        private readonly DemoGenerator $demo,
        private readonly SintaSyncService $sinta,
    ) {
    }

    public function fetch(Lecturer $lecturer): array
    {
        if (config('scholara.sync.mode') !== 'http') {
            return $this->demo->fetch($lecturer, 'scholar');
        }

        if (! $lecturer->scholar_id && ! $lecturer->sinta_id) {
            throw new RuntimeException('ID Google Scholar dosen belum diisi.');
        }

        $apiKey = config('scholara.sync.serpapi_key');
        if ($apiKey && $lecturer->scholar_id) {
            return $this->fetchViaSerpApi($lecturer->scholar_id, $apiKey);
        }

        // Primary live source without CAPTCHA: SINTA's Google Scholar tab for the lecturer
        if ($lecturer->sinta_id) {
            return $this->sinta->fetchProfileTab($lecturer->sinta_id, 'googlescholar');
        }

        // Fallback for lecturers who only have Scholar ID (no SINTA ID): OpenAlex public API
        return $this->fetchViaOpenAlex($lecturer);
    }

    private function fetchViaSerpApi(string $scholarId, string $apiKey): array
    {
        $response = Http::timeout((int) config('scholara.sync.timeout', 20))
            ->get('https://serpapi.com/search.json', [
                'engine' => 'google_scholar_author',
                'author_id' => $scholarId,
                'api_key' => $apiKey,
                'num' => 20,
            ]);

        $response->throw();
        $data = $response->json();

        $articles = collect($data['articles'] ?? [])->take(15)->map(fn (array $article) => [
            'title' => $article['title'] ?? 'Tanpa judul',
            'year' => (int) ($article['year'] ?? now()->year),
            'venue' => $article['publication'] ?? 'Google Scholar',
            'citations' => (int) ($article['cited_by']['value'] ?? 0),
            'link' => $article['link'] ?? null,
            'sinta_tier' => null,
            'is_scopus' => false,
            'external_id' => isset($article['citation_id']) ? (string) $article['citation_id'] : null,
        ])->filter(fn (array $a) => $a['title'] !== 'Tanpa judul')->values()->all();

        $metrics = [
            'h_index' => (int) data_get($data, 'cited_by.table.1.h_index.all', 0),
            'total_citations' => (int) data_get($data, 'cited_by.table.0.citations.all', 0),
        ];

        if (empty($articles) && empty($metrics['total_citations'])) {
            throw new RuntimeException('Data Google Scholar tidak dapat dibaca untuk ID tersebut.');
        }

        return [
            'publications' => $articles,
            'metrics' => $metrics,
        ];
    }

    private function fetchViaOpenAlex(Lecturer $lecturer): array
    {
        $rawName = trim((string) ($lecturer->user?->name ?? ''));
        $queryName = $this->stripAcademicTitles($rawName);
        if ($queryName === '') {
            throw new RuntimeException('Nama dosen tidak tersedia untuk pencarian publikasi.');
        }

        $authorResponse = Http::timeout((int) config('scholara.sync.timeout', 20))
            ->get('https://api.openalex.org/authors', [
                'search' => $queryName,
                'per-page' => 5,
            ]);

        $authorResponse->throw();
        $results = $authorResponse->json('results', []);

        $matched = collect($results)->first(function (array $author) {
            $institutions = collect($author['affiliations'] ?? [])
                ->pluck('institution.display_name')
                ->implode(' ');

            return str_contains(strtolower($institutions), 'pendidikan indonesia')
                || str_contains(strtolower($institutions), 'upi');
        }) ?? ($results[0] ?? null);

        if (! $matched || empty($matched['id'])) {
            throw new RuntimeException('Profil publikasi eksternal belum ditemukan untuk dosen ini.');
        }

        $authorId = basename((string) $matched['id']);
        $worksResponse = Http::timeout((int) config('scholara.sync.timeout', 20))
            ->get('https://api.openalex.org/works', [
                'filter' => "author.id:{$authorId}",
                'sort' => 'cited_by_count:desc',
                'per-page' => 15,
            ]);

        $worksResponse->throw();
        $works = collect($worksResponse->json('results', []))->map(function (array $work) {
            $title = trim((string) ($work['title'] ?? ''));
            if ($title === '') {
                return null;
            }

            return [
                'title' => $title,
                'year' => (int) ($work['publication_year'] ?? now()->year),
                'venue' => data_get($work, 'primary_location.source.display_name') ?? 'Google Scholar / OpenAlex',
                'citations' => (int) ($work['cited_by_count'] ?? 0),
                'link' => $work['doi'] ?? ($work['id'] ?? null),
                'sinta_tier' => null,
                'is_scopus' => false,
                'external_id' => isset($work['id']) ? basename((string) $work['id']) : null,
            ];
        })->filter()->values()->all();

        return [
            'publications' => $works,
            'metrics' => [
                'h_index' => (int) data_get($matched, 'summary_stats.h_index', 0),
                'total_citations' => (int) ($matched['cited_by_count'] ?? 0),
            ],
        ];
    }

    private function stripAcademicTitles(string $name): string
    {
        $clean = preg_replace('/\b(Prof|Dr|Drs|Ir|H|Hj|Ph\.?D|M\.?T|M\.?Kom|M\.?Si|M\.?Pd|M\.?Ds|M\.?IT|S\.?Kom|S\.?Pd|S\.?Si|S\.?Ds|A\.?Md)\.?/i', '', $name) ?? $name;
        $clean = str_replace([',', '  '], [' ', ' '], $clean);

        return trim((string) preg_replace('/\s+/', ' ', $clean));
    }
}
