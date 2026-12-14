<?php

namespace App\Services\Sync;

use App\Models\Lecturer;
use App\Models\Publication;
use App\Models\SyncLog;
use App\Models\User;
use App\Support\DataPresenter;
use Illuminate\Support\Facades\DB;
use Throwable;

class AcademicSyncManager
{
    public function __construct(
        private readonly SintaSyncService $sinta,
        private readonly ScholarSyncService $scholar,
    ) {
    }

    /**
     * Sinkronkan data dosen dari SINTA dan/atau Google Scholar.
     * Data lama TIDAK PERNAH dihapus ketika sumber eksternal gagal.
     */
    public function sync(Lecturer $lecturer, string $source = 'both', ?User $actor = null): array
    {
        $lecturer->load(['user', 'kbk', 'publications']);

        $sources = $source === 'both' ? ['sinta', 'scholar'] : [$source];
        $added = 0;
        $updated = 0;
        $errors = [];
        $metrics = [];

        foreach ($sources as $currentSource) {
            try {
                $payload = $currentSource === 'sinta'
                    ? $this->sinta->fetch($lecturer)
                    : $this->scholar->fetch($lecturer);

                [$sourceAdded, $sourceUpdated] = DB::transaction(
                    fn () => $this->persistPublications($lecturer, $payload['publications'] ?? [], $currentSource)
                );

                $added += $sourceAdded;
                $updated += $sourceUpdated;
                $metrics[$currentSource] = $payload['metrics'] ?? [];
            } catch (Throwable $e) {
                $errors[$currentSource] = $e->getMessage();
            }
        }

        $successful = count($sources) - count($errors);
        $status = $successful === 0 ? 'error' : 'success';

        if ($successful > 0) {
            $this->applyMetrics($lecturer, $metrics);
            $lecturer->last_synced_at = now();
            $lecturer->save();
        }

        $message = $this->buildMessage($added, $updated, $errors);

        SyncLog::create([
            'lecturer_id' => $lecturer->id,
            'lecturer_name' => $lecturer->displayName(),
            'source' => $source,
            'status' => $status,
            'message' => $message,
            'publications_added' => $added,
            'publications_updated' => $updated,
            'triggered_by' => $actor?->name ?? 'Sistem',
        ]);

        $lecturer = $lecturer->fresh(['user', 'kbk'])->loadCount('publications');

        return [
            'status' => $status,
            'partial' => $successful > 0 && count($errors) > 0,
            'added' => $added,
            'updated' => $updated,
            'errors' => $errors,
            'message' => $message,
            'lecturer' => DataPresenter::lecturer($lecturer),
        ];
    }

    /**
     * @return array{0:int,1:int} [added, updated]
     */
    private function persistPublications(Lecturer $lecturer, array $publications, string $source): array
    {
        $existing = $lecturer->publications()->get()->keyBy(
            fn (Publication $publication) => $this->normalizeTitle($publication->title)
        );

        $added = 0;
        $updated = 0;

        foreach ($publications as $item) {
            if (empty($item['title'])) {
                continue;
            }

            $normalized = $this->normalizeTitle($item['title']);
            $current = $existing->get($normalized);

            if ($current) {
                $newCitations = max((int) ($item['citations'] ?? 0), (int) $current->citations);
                $changed = $newCitations !== (int) $current->citations;
                $current->update([
                    'citations' => $newCitations,
                    'link' => $current->link ?: ($item['link'] ?? null),
                    'sinta_tier' => $current->sinta_tier ?: ($item['sinta_tier'] ?? null),
                    'is_scopus' => $current->is_scopus || (bool) ($item['is_scopus'] ?? false),
                ]);
                if ($changed) {
                    $updated++;
                }

                continue;
            }

            $created = Publication::create([
                'lecturer_id' => $lecturer->id,
                'title' => trim($item['title']),
                'year' => (int) ($item['year'] ?? now()->year),
                'venue' => $item['venue'] ?? 'Tidak diketahui',
                'citations' => (int) ($item['citations'] ?? 0),
                'source' => $source,
                'link' => $item['link'] ?? null,
                'sinta_tier' => $item['sinta_tier'] ?? null,
                'is_scopus' => (bool) ($item['is_scopus'] ?? false),
                'is_featured' => false,
                'external_id' => $item['external_id'] ?? null,
            ]);

            $existing->put($normalized, $created);
            $added++;
        }

        return [$added, $updated];
    }

    private function applyMetrics(Lecturer $lecturer, array $metrics): void
    {
        $sinta = $metrics['sinta'] ?? [];
        $scholar = $metrics['scholar'] ?? [];

        if (isset($sinta['sinta_score_overall']) && (float) $sinta['sinta_score_overall'] > 0) {
            $lecturer->sinta_score_overall = (float) $sinta['sinta_score_overall'];
        }
        if (isset($sinta['sinta_score_3yr']) && (float) $sinta['sinta_score_3yr'] > 0) {
            $lecturer->sinta_score_3yr = (float) $sinta['sinta_score_3yr'];
        }

        $hIndexValues = array_filter([
            $sinta['h_index'] ?? null,
            $scholar['h_index'] ?? null,
        ], fn ($value) => $value !== null && (int) $value > 0);
        if (! empty($hIndexValues)) {
            $lecturer->h_index = (int) max($hIndexValues);
        }

        $citationValues = array_filter([
            $sinta['total_citations'] ?? null,
            $scholar['total_citations'] ?? null,
        ], fn ($value) => $value !== null && (int) $value > 0);
        if (! empty($citationValues)) {
            $lecturer->total_citations = (int) max($citationValues);
        }
    }

    private function normalizeTitle(string $title): string
    {
        $normalized = mb_strtolower($title);

        return preg_replace('/[^a-z0-9]+/u', ' ', $normalized) ?: $normalized;
    }

    private function buildMessage(int $added, int $updated, array $errors): string
    {
        $parts = ["{$added} publikasi baru", "{$updated} publikasi diperbarui"];

        foreach ($errors as $source => $error) {
            $parts[] = strtoupper($source).': '.$error;
        }

        return implode(' • ', $parts);
    }
}
