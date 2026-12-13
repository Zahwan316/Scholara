<?php

namespace App\Http\Controllers\Api\Mahasiswa;

use App\Http\Controllers\Controller;
use App\Services\StatisticsService;

class DashboardController extends Controller
{
    public function __invoke(StatisticsService $statistics)
    {
        return response()->json($statistics->mahasiswaDashboard(request()->user()));
    }
}
