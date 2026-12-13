<?php

return [
    'institution' => [
        'name' => 'Program Studi Ilmu Komputer',
        'faculty' => 'FPMIPA Universitas Pendidikan Indonesia',
        'short' => 'Ilmu Komputer UPI',
    ],

    'targets' => [
        'sinta_journal' => 20,
        'scopus' => 15,
        'scholar_id_percent' => 100,
    ],

    'sync' => [
        'mode' => env('SYNC_MODE', 'demo'),
        'stale_after_days' => 30,
        'schedule_window_days' => 14,
        'timeout' => 12,
        'serpapi_key' => env('SERPAPI_KEY'),
        'user_agent' => 'ScholaraAcademicPortal/1.0 (+https://ilkom.upi.edu)',
    ],
];
