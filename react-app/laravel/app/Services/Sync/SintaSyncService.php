<?php

namespace App\Services\Sync;

use App\Models\Lecturer;
use DOMDocument;
use DOMXPath;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class SintaSyncService
{
    public const BASE_URL = 'https://sinta.kemdiktisaintek.go.id/authors/profile/';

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

        return $this->fetchProfileTab($lecturer->sinta_id, 'scopus');
    }

    public function fetchProfileTab(string $sintaId, ?string $view = null): array
    {
        $url = self::BASE_URL.urlencode(trim($sintaId));
        if ($view !== null) {
            $url .= '?view='.urlencode($view);
        }

        $response = Http::timeout((int) config('scholara.sync.timeout', 20))
            ->withHeaders([
                'User-Agent' => config('scholara.sync.user_agent'),
                'Accept' => 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Accept-Language' => 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7',
            ])
            ->get($url);

        if ($response->status() === 404) {
            throw new RuntimeException("Profil SINTA ({$sintaId}) tidak ditemukan (404).");
        }

        $response->throw();

        $html = $response->body();
        if (trim($html) === '') {
            throw new RuntimeException('Halaman SINTA mengembalikan respons kosong.');
        }

        return $this->parseProfileHtml($html, $view ?? 'scopus');
    }

    private function parseProfileHtml(string $html, string $view): array
    {
        $dom = new DOMDocument();
        libxml_use_internal_errors(true);
        $dom->loadHTML('<?xml encoding="utf-8" ?>'.$html);
        libxml_clear_errors();

        $xpath = new DOMXPath($dom);

        $overall = null;
        $threeYear = null;
        $scoreNodes = $xpath->query('//*[contains(concat(" ", normalize-space(@class), " "), " pr-num ")]');
        if ($scoreNodes !== false) {
            foreach ($scoreNodes as $node) {
                $labelNode = $xpath->query('following-sibling::*[contains(concat(" ", normalize-space(@class), " "), " pr-txt ")]', $node)->item(0);
                if (! $labelNode) {
                    continue;
                }
                $label = strtolower(trim($labelNode->textContent));
                $num = $this->parseIndonesianNumber($node->textContent);
                if (str_contains($label, 'sinta score overall')) {
                    $overall = $num;
                } elseif (str_contains($label, 'sinta score 3yr')) {
                    $threeYear = $num;
                }
            }
        }

        $summary = $this->parseSummaryTable($xpath);

        if ($overall === null && $threeYear === null && empty($summary)) {
            throw new RuntimeException('Struktur halaman SINTA berubah atau profil tidak dapat dibaca.');
        }

        $publications = [];
        $items = $xpath->query('//*[contains(concat(" ", normalize-space(@class), " "), " ar-list-item ")]');
        if ($items !== false) {
            foreach ($items as $item) {
                $titleLink = $xpath->query('.//*[contains(concat(" ", normalize-space(@class), " "), " ar-title ")]//a', $item)->item(0);
                if (! $titleLink) {
                    continue;
                }

                $title = $this->cleanText($titleLink->textContent);
                if ($title === '' || $this->isCorruptedTitle($title)) {
                    continue;
                }

                $link = trim((string) $titleLink->attributes?->getNamedItem('href')?->nodeValue);
                $venueNode = $xpath->query('.//*[contains(concat(" ", normalize-space(@class), " "), " ar-pub ")]', $item)->item(0);
                $yearNode = $xpath->query('.//*[contains(concat(" ", normalize-space(@class), " "), " ar-year ")]', $item)->item(0);
                $citedNode = $xpath->query('.//*[contains(concat(" ", normalize-space(@class), " "), " ar-cited ")]', $item)->item(0);
                $quartileNode = $xpath->query('.//*[contains(concat(" ", normalize-space(@class), " "), " ar-quartile ")]', $item)->item(0);

                $venue = $venueNode ? $this->cleanText($venueNode->textContent) : ($view === 'googlescholar' ? 'Google Scholar' : 'SINTA Kemdiktisaintek');
                $year = $this->extractYear($yearNode?->textContent ?? $venue);
                $citations = $this->extractInt($citedNode?->textContent ?? '');
                $quartileText = $quartileNode ? $this->cleanText($quartileNode->textContent) : '';

                $sintaTier = null;
                if (preg_match('/sinta\s*([1-6])/i', $quartileText, $tierMatch)) {
                    $sintaTier = (int) $tierMatch[1];
                }

                $isScopus = $view === 'scopus'
                    || str_contains($link, 'scopus.com')
                    || preg_match('/\bQ[1-4]\b/i', $quartileText) === 1;

                $publications[] = [
                    'title' => $title,
                    'year' => $year,
                    'venue' => $venue !== '' ? $venue : 'SINTA Kemdiktisaintek',
                    'citations' => $citations,
                    'link' => $link !== '' ? $link : null,
                    'sinta_tier' => $sintaTier,
                    'is_scopus' => $isScopus,
                    'external_id' => null,
                ];

                if (count($publications) >= 15) {
                    break;
                }
            }
        }

        $metrics = [
            'sinta_score_overall' => $overall ?? 0.0,
            'sinta_score_3yr' => $threeYear ?? 0.0,
        ];

        if ($view === 'googlescholar') {
            if (isset($summary['citations_scholar'])) {
                $metrics['total_citations'] = $summary['citations_scholar'];
            }
            if (isset($summary['h_index_scholar'])) {
                $metrics['h_index'] = $summary['h_index_scholar'];
            }
        } else {
            if (isset($summary['citations_scholar'])) {
                $metrics['total_citations'] = $summary['citations_scholar'];
            }
            if (isset($summary['h_index_scholar'])) {
                $metrics['h_index'] = $summary['h_index_scholar'];
            } elseif (isset($summary['h_index_scopus'])) {
                $metrics['h_index'] = $summary['h_index_scopus'];
            }
        }

        return [
            'publications' => $publications,
            'metrics' => $metrics,
        ];
    }

    private function parseSummaryTable(DOMXPath $xpath): array
    {
        $summary = [];
        $rows = $xpath->query('//table//tr');
        if ($rows === false) {
            return $summary;
        }

        foreach ($rows as $row) {
            $cells = $xpath->query('./td', $row);
            if ($cells === false || $cells->length < 3) {
                continue;
            }

            $label = strtolower(trim($cells->item(0)->textContent));
            if ($label === 'citation') {
                $summary['citations_scopus'] = $this->extractInt($cells->item(1)->textContent);
                $summary['citations_scholar'] = $this->extractInt($cells->item(2)->textContent);
            } elseif ($label === 'h-index') {
                $summary['h_index_scopus'] = $this->extractInt($cells->item(1)->textContent);
                $summary['h_index_scholar'] = $this->extractInt($cells->item(2)->textContent);
            }
        }

        return $summary;
    }

    private function parseIndonesianNumber(string $raw): float
    {
        $cleaned = preg_replace('/[^0-9.,]/', '', trim($raw)) ?? '';
        if ($cleaned === '') {
            return 0.0;
        }

        // SINTA displays thousands with dots (e.g. 3.576 = 3576)
        if (preg_match('/^\d{1,3}(\.\d{3})+$/', $cleaned)) {
            return (float) str_replace('.', '', $cleaned);
        }

        return (float) str_replace(',', '.', $cleaned);
    }

    private function extractYear(string $text): int
    {
        if (preg_match('/\b(19\d{2}|20\d{2})\b/', $text, $match)) {
            return (int) $match[1];
        }

        return (int) now()->year;
    }

    private function extractInt(string $text): int
    {
        $digits = preg_replace('/[^0-9]/', '', $text) ?? '';

        return $digits === '' ? 0 : (int) $digits;
    }

    private function cleanText(string $text): string
    {
        return trim((string) preg_replace('/\s+/u', ' ', html_entity_decode($text, ENT_QUOTES | ENT_HTML5, 'UTF-8')));
    }

    private function isCorruptedTitle(string $title): bool
    {
        $letters = preg_replace('/[^a-zA-Z0-9]/', '', $title) ?? '';

        return strlen($letters) < 4;
    }
}
