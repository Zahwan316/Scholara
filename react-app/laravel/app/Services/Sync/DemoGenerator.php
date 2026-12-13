<?php

namespace App\Services\Sync;

use App\Models\Lecturer;

/**
 * Menghasilkan data akademik sintetis yang deterministik untuk mode demo.
 * Data tetap melewati proses deduplikasi yang sama seperti mode HTTP.
 */
class DemoGenerator
{
    private array $titlePools = [
        'Rekayasa Perangkat Lunak' => [
            'Penerapan Domain-Driven Design pada Sistem Informasi Akademik Terintegrasi',
            'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',
            'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',
            'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',
            'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',
            'Pengukuran Produktivitas Tim Pengembang dengan Metrik DORA',
        ],
        'Kecerdasan Buatan' => [
            'Deteksi Objek Real-Time pada Perangkat Tepi Menggunakan MobileNet-SSD',
            'Peningkatan Akurasi Klasifikasi Teks Bahasa Indonesia dengan Data Augmentasi',
            'Penerapan Retrieval-Augmented Generation untuk Asisten Akademik',
            'Analisis Sentimen Ulasan Layanan Pendidikan Menggunakan IndoBERT',
            'Segmentasi Citra Medis dengan Arsitektur U-Net dan Attention Gate',
            'Optimasi Hyperparameter Model Ensemble untuk Prediksi Kelulusan',
        ],
        'Sistem Informasi & Jaringan' => [
            'Evaluasi Keamanan Jaringan Kampus dengan Pendekatan Zero Trust',
            'Implementasi Segmentasi VLAN untuk Meningkatkan Isolasi Trafik',
            'Monitoring Ketersediaan Layanan Web Menggunakan Prometheus dan Grafana',
            'Analisis Kinerja Protokol MQTT pada Jaringan Sensor Nirkabel',
            'Deteksi Anomali Trafik Jaringan Menggunakan Isolation Forest',
            'Perancangan Disaster Recovery Center Berbasis Cloud Hybrid',
        ],
    ];

    private array $venues = [
        'Jurnal Sistem Informasi dan Teknologi',
        'International Journal of Advanced Computer Science',
        'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',
        'Jurnal Teknologi Informasi dan Ilmu Komputer',
        'IEEE Access',
        'Jurnal Ilmu Komputer dan Informasi',
    ];

    public function fetch(Lecturer $lecturer, string $source): array
    {
        $kbkName = $lecturer->kbk?->name ?? 'Rekayasa Perangkat Lunak';
        $pool = $this->titlePools[$kbkName] ?? $this->titlePools['Rekayasa Perangkat Lunak'];
        $seed = abs((int) crc32($lecturer->nidn.$source));
        $offset = $seed % count($pool);
        $take = 3;

        $publications = [];
        for ($i = 0; $i < $take; $i++) {
            $title = $pool[($offset + $i) % count($pool)];
            $publications[] = [
                'title' => $title,
                'year' => now()->year - (($seed + $i) % 3),
                'venue' => $this->venues[($offset + $i) % count($this->venues)],
                'citations' => 4 + (($seed >> ($i * 3)) % 48),
                'link' => 'https://scholar.google.com/scholar?q='.urlencode($title),
                'sinta_tier' => ($i % 3) + 1,
                'is_scopus' => $i % 2 === 0,
                'external_id' => strtoupper($source).'-'.$lecturer->id.'-'.$i,
            ];
        }

        // Sertakan satu judul yang sudah ada agar terlihat deduplikasi bekerja.
        $existingTitle = $lecturer->publications()->value('title');
        if ($existingTitle) {
            $publications[0]['title'] = $existingTitle;
        }

        $citations = array_sum(array_column($publications, 'citations'));

        $metrics = $source === 'sinta'
            ? [
                'sinta_score_overall' => round(430 + ($seed % 320) + $citations * 1.35, 2),
                'sinta_score_3yr' => round(180 + ($seed % 190) + $citations * 0.72, 2),
                'h_index' => 7 + ($seed % 12),
                'total_citations' => 210 + $citations + ($seed % 160),
            ]
            : [
                'h_index' => 5 + ($seed % 14),
                'total_citations' => 260 + ($citations * 2) + ($seed % 140),
            ];

        return [
            'publications' => $publications,
            'metrics' => $metrics,
        ];
    }
}
