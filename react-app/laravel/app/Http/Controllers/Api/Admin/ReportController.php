<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Services\StatisticsService;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ReportController extends Controller
{
    public function index(StatisticsService $statistics)
    {
        return response()->json($statistics->accreditationReport());
    }

    public function export(StatisticsService $statistics): StreamedResponse
    {
        $report = $statistics->accreditationReport();
        $filename = 'laporan-akreditasi-ilkom-'.now()->format('Ymd-His').'.csv';

        return response()->streamDownload(function () use ($report) {
            $handle = fopen('php://output', 'w');
            fwrite($handle, "\xEF\xBB\xBF");

            fputcsv($handle, [
                'No', 'Nama Dosen', 'NIDN', 'KBK', 'Jabatan Fungsional',
                'SINTA Overall', 'SINTA 3Yr', 'H-index', 'Total Sitasi',
                'Publikasi', 'Publikasi Scopus', 'Publikasi Unggulan',
                'Penelitian/Abdimas', 'Topik Skripsi', 'Sinkron Terakhir',
            ]);

            foreach ($report['lecturers'] as $index => $row) {
                fputcsv($handle, [
                    $index + 1,
                    $row['name'],
                    $row['nidn'],
                    $row['kbk'] ?? '-',
                    $row['functional_position'],
                    $row['sinta_score_overall'],
                    $row['sinta_score_3yr'],
                    $row['h_index'],
                    $row['total_citations'],
                    $row['publications_count'],
                    $row['scopus_publications_count'],
                    $row['featured_publications_count'],
                    $row['researches_count'],
                    $row['thesis_topics_count'],
                    $row['last_synced_at'] ?? 'Belum pernah',
                ]);
            }

            fclose($handle);
        }, $filename, ['Content-Type' => 'text/csv; charset=UTF-8']);
    }
}
