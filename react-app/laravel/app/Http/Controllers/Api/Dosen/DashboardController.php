<?php

namespace App\Http\Controllers\Api\Dosen;

use App\Http\Controllers\Controller;
use App\Services\StatisticsService;

class DashboardController extends Controller
{
    public function __invoke(StatisticsService $statistics)
    {
        $lecturer = request()->user()->lecturer;

        if (! $lecturer) {
            return response()->json(['message' => 'Profil dosen belum tersedia untuk akun ini.'], 404);
        }

        return response()->json($statistics->dosenDashboard($lecturer));
    }
}
