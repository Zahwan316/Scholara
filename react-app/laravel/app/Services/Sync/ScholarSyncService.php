<?php

namespace App\Services\Sync;

use App\Models\Lecturer;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class ScholarSyncService
{
    public function __construct(private readonly DemoGenerator $demo)
    {
    }

    public function fetch(Lecturer $lecturer): array
    {
        if (config('scholara.sync.mode') !== 'http') {
            return $this->demo->fetch($lecturer, 'scholar');
        }

        if (! $lecturer->scholar_id) {
            throw new RuntimeException('ID Google Scholar dosen belum diisi.');
        }

        $apiKey = config('scholara.sync.serpapi_key');
        if (! $apiKey) {
            throw new RuntimeException('SERPAPI_KEY belum dikonfigurasi untuk sinkronisasi Scholar.');
        }

        $response = Http::timeout((int) config('scholara.sync.timeout'))
            ->get('https://serpapi.com/search.json', [
                'engine' => 'google_scholar_author',
                'author_id' => $lecturer->scholar_id,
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
}
