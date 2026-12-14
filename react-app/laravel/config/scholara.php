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
        'mode' => env('SYNC_MODE', 'http'),
        'stale_after_days' => 30,
        'schedule_window_days' => 14,
        'timeout' => 20,
        'serpapi_key' => env('SERPAPI_KEY'),
        'user_agent' => 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    ],
];
