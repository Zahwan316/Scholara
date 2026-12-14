<?php

namespace App\Console\Commands;

use App\Models\Lecturer;
use App\Services\Sync\AcademicSyncManager;
use Illuminate\Console\Command;

class SyncAllLecturers extends Command
{
    protected $signature = 'scholara:sync-all {--source=both : sinta|scholar|both} {--only-missing : Hanya dosen yang punya ID sumber}';

    protected $description = 'Sinkronkan publikasi/metrik semua dosen dari SINTA/Google Scholar (cache ke DB lokal).';

    public function handle(AcademicSyncManager $sync): int
    {
        $source = (string) $this->option('source');
        if (! in_array($source, ['sinta', 'scholar', 'both'], true)) {
            $this->error('Opsi --source harus sinta, scholar, atau both.');
            return self::FAILURE;
        }

        $lecturers = Lecturer::query()->with('user')->orderBy('id')->get();
        $this->info('Mode sync: '.config('scholara.sync.mode', 'demo')." | sumber: {$source} | dosen: {$lecturers->count()}");

        $ok = 0;
        $fail = 0;
        foreach ($lecturers as $lecturer) {
            $hasSource = $source === 'both'
                ? ($lecturer->sinta_id || $lecturer->scholar_id)
                : ($source === 'sinta' ? (bool) $lecturer->sinta_id : (bool) $lecturer->scholar_id);

            if ($this->option('only-missing') && ! $hasSource) {
                $this->line("- Lewati {$lecturer->displayName()} (ID sumber kosong)");
                continue;
            }

            $this->line("- Sinkron {$lecturer->displayName()}...");
            try {
                $result = $sync->sync($lecturer, $source, null);
                $ok++;
                $this->line("  {$result['message']}");
            } catch (\Throwable $e) {
                $fail++;
                $this->error('  Gagal: '.$e->getMessage());
            }
        }

        $this->info("Selesai. Berhasil: {$ok}, Gagal: {$fail}.");
        return $fail > 0 ? self::FAILURE : self::SUCCESS;
    }
}
