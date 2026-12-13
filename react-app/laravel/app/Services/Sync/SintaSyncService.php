<?php

namespace App\Services\Sync;

use App\Models\Lecturer;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class SintaSyncService
{
    public function __construct(private readonly DemoGenerator $demo)
    {
    }

    public function fetch(Lecturer $lecturer): array
    {
        if (config('scholara.sync.mode') !== 'http') {
            return $this->demo->fetch($lecturer, 'sinta');
        }

        if (! $lecturer->sinta_id) {
            throw new RuntimeException('ID SINTA dosen belum diisi.');
        }

        $response = Http::timeout((int) config('scholara.sync.timeout'))
            ->withHeaders(['User-Agent' => config('scholara.sync.user_agent')])
            ->get('https://sinta.kemdikbud.go.id/authors/profile/'.$lecturer->sinta_id);

        $response->throw();

        $html = $response->body();
        $text = html_entity_decode(strip_tags($html));
        $text = preg_replace('/\s+/', ' ', $text);

        $overall = $this->extractScore($text, 'SINTA Score Overall');
        $threeYear = $this->extractScore($text, 'SINTA Score 3Yr');

        if ($overall === null && $threeYear === null) {
            throw new RuntimeException('Struktur halaman SINTA berubah atau sedang tidak dapat diakses.');
        }

        $publications = [];
        if (preg_match_all('/<a[^>]+href="([^"]+)"[^>]*class="[^"]*ar-title[^"]*"[^>]*>([\s\S]*?)<\/a>/i', $html, $matches, PREG_SET_ORDER)) {
            foreach (array_slice($matches, 0, 15) as $match) {
                $title = trim(html_entity_decode(strip_tags($match[2])));
                if ($title === '') {
                    continue;
                }
                $publications[] = [
                    'title' => $title,
                    'year' => (int) now()->year,
                    'venue' => 'SINTA Kemdikbud',
                    'citations' => 0,
                    'link' => $match[1],
                    'sinta_tier' => null,
                    'is_scopus' => false,
                    'external_id' => null,
                ];
            }
        }

        return [
            'publications' => $publications,
            'metrics' => [
                'sinta_score_overall' => $overall ?? 0,
                'sinta_score_3yr' => $threeYear ?? 0,
            ],
        ];
    }

    private function extractScore(string $text, string $label): ?float
    {
        if (preg_match('/'.preg_quote($label, '/').'\s*([0-9]+(?:[.,][0-9]+)?)/i', $text, $match)) {
            return (float) str_replace(',', '.', $match[1]);
        }

        return null;
    }
}
