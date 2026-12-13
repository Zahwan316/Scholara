<?php

namespace Database\Seeders;

use App\Models\Kbk;
use App\Models\Lecturer;
use App\Models\LecturerBookmark;
use App\Models\Publication;
use App\Models\Research;
use App\Models\ResearchNews;
use App\Models\SyncLog;
use App\Models\ThesisTopic;
use App\Models\TopicApplication;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $kbks = $this->seedKbks();
        $admin = $this->seedAdminAndStudents();
        $lecturers = $this->seedLecturers($kbks);
        $this->seedPublications($lecturers);
        $this->seedResearches($lecturers);
        $topics = $this->seedThesisTopics($lecturers);
        $this->seedApplications($topics);
        $this->seedNews($admin);
        $this->seedBookmarks($lecturers);
        $this->seedSyncLogs($lecturers);

        // Sinkronkan status topik dengan jumlah pengajuan yang disetujui.
        foreach (ThesisTopic::all() as $topic) {
            if ($topic->status === 'ditutup') {
                continue;
            }
            $approved = $topic->applications()->where('status', 'disetujui')->count();
            $topic->update(['status' => $approved >= $topic->quota ? 'penuh' : 'tersedia']);
        }
    }

    private function seedKbks(): array
    {
        return [
            'rpl' => Kbk::create([
                'name' => 'Rekayasa Perangkat Lunak',
                'description' => 'Pengembangan, pengujian, dan evolusi perangkat lunak yang andal serta mudah dipelihara.',
                'coordinator_name' => 'Dr. Budi Santoso, M.Kom.',
                'color_tag' => '#7C6FF6',
            ]),
            'ai' => Kbk::create([
                'name' => 'Kecerdasan Buatan',
                'description' => 'Pembelajaran mesin, pengolahan bahasa alami, visi komputer, dan sistem cerdas.',
                'coordinator_name' => 'Prof. Dr. Siti Aminah, M.T.',
                'color_tag' => '#3B82F6',
            ]),
            'sij' => Kbk::create([
                'name' => 'Sistem Informasi & Jaringan',
                'description' => 'Tata kelola sistem informasi, keamanan siber, infrastruktur, dan jaringan komputer.',
                'coordinator_name' => 'Dr. Rina Kartika, M.Kom.',
                'color_tag' => '#14B8A6',
            ]),
        ];
    }

    private function seedAdminAndStudents(): User
    {
        $admin = User::create([
            'name' => 'Admin Prodi',
            'email' => 'admin@scholara.test',
            'role' => 'admin',
            'is_active' => true,
            'password' => '123456',
        ]);

        User::create([
            'name' => 'Muhammad Zahwan Sidqi',
            'email' => 'zahwan@scholara.test',
            'nim' => '2506630',
            'role' => 'mahasiswa',
            'is_active' => true,
            'password' => '123456',
        ]);

        User::create([
            'name' => 'Nadia Putri Ramadhani',
            'email' => 'nadia@scholara.test',
            'nim' => '2506612',
            'role' => 'mahasiswa',
            'is_active' => true,
            'password' => '123456',
        ]);

        return $admin;
    }

    private function seedLecturers(array $kbks): array
    {
        $definitions = [
            'budi' => [
                'name' => 'Budi Santoso, M.Kom.', 'email' => 'budi@scholara.test', 'kbk' => 'rpl',
                'nidn' => '0412038501', 'title' => 'Dr.', 'position' => 'Lektor Kepala',
                'expertise' => 'Software Engineering, Clean Architecture, DevOps',
                'education' => "S3 Ilmu Komputer — Institut Teknologi Bandung (2016)\nS2 Ilmu Komputer — Universitas Indonesia (2009)\nS1 Teknik Informatika — Universitas Pendidikan Indonesia (2005)",
                'bio' => 'Fokus pada rekayasa perangkat lunak, arsitektur aplikasi modular, dan otomatisasi pengujian. Aktif membina tim pengembang mahasiswa serta kolaborasi industri.',
                'sinta_id' => '6012345', 'scholar_id' => 'AbCdEf1234',
                'sinta_overall' => 742.50, 'sinta_3yr' => 318.40, 'h_index' => 12, 'citations' => 486,
                'sync_days' => 3,
            ],
            'siti' => [
                'name' => 'Siti Aminah, M.T.', 'email' => 'siti@scholara.test', 'kbk' => 'ai',
                'nidn' => '0021057802', 'title' => 'Prof. Dr.', 'position' => 'Guru Besar',
                'expertise' => 'Deep Learning, Computer Vision, Smart Agriculture',
                'education' => "S3 Computer Science — University of Tokyo (2012)\nS2 Informatika — Institut Teknologi Bandung (2006)\nS1 Ilmu Komputer — Universitas Pendidikan Indonesia (2003)",
                'bio' => 'Meneliti penerapan deep learning untuk pertanian presisi, klasifikasi citra medis, dan sistem cerdas yang dapat dijelaskan (explainable AI).',
                'sinta_id' => '6019876', 'scholar_id' => 'JkLmNo5678',
                'sinta_overall' => 1120.80, 'sinta_3yr' => 502.70, 'h_index' => 21, 'citations' => 1240,
                'sync_days' => 20,
            ],
            'rina' => [
                'name' => 'Rina Kartika, M.Kom.', 'email' => 'rina@scholara.test', 'kbk' => 'sij',
                'nidn' => '0315098703', 'title' => 'Dr.', 'position' => 'Lektor',
                'expertise' => 'Network Security, Zero Trust, IoT Infrastructure',
                'education' => "S3 Teknik Informatika — Institut Teknologi Sepuluh Nopember (2019)\nS2 Ilmu Komputer — Universitas Indonesia (2011)\nS1 Sistem Informasi — Universitas Pendidikan Indonesia (2008)",
                'bio' => 'Mengembangkan penelitian keamanan jaringan kampus, segmentasi trafik, dan monitoring infrastruktur berbasis IoT.',
                'sinta_id' => '6023456', 'scholar_id' => 'PqRsTu9012',
                'sinta_overall' => 588.20, 'sinta_3yr' => 276.50, 'h_index' => 9, 'citations' => 312,
                'sync_days' => 42,
            ],
            'ahmad' => [
                'name' => 'Ahmad Fauzi, M.Kom.', 'email' => 'ahmad@scholara.test', 'kbk' => 'rpl',
                'nidn' => '0508119004', 'title' => '', 'position' => 'Asisten Ahli',
                'expertise' => 'Mobile Development, UI/UX, Digitalisasi UMKM',
                'education' => "S2 Ilmu Komputer — Universitas Pendidikan Indonesia (2017)\nS1 Teknik Informatika — Universitas Pendidikan Indonesia (2013)",
                'bio' => 'Berfokus pada pengembangan aplikasi mobile, perancangan pengalaman pengguna, dan pendampingan digitalisasi UMKM.',
                'sinta_id' => '6034567', 'scholar_id' => 'VwXyZa3456',
                'sinta_overall' => 221.40, 'sinta_3yr' => 180.20, 'h_index' => 4, 'citations' => 96,
                'sync_days' => 55,
            ],
            'dewi' => [
                'name' => 'Dewi Lestari, M.Sc.', 'email' => 'dewi@scholara.test', 'kbk' => 'ai',
                'nidn' => '0612078805', 'title' => 'Dr.', 'position' => 'Lektor Kepala',
                'expertise' => 'Natural Language Processing, Large Language Models, Text Mining',
                'education' => "S3 Computational Linguistics — Universiteit van Amsterdam (2018)\nS2 Computer Science — Universitas Gadjah Mada (2010)\nS1 Ilmu Komputer — Universitas Pendidikan Indonesia (2007)",
                'bio' => 'Meneliti pemrosesan bahasa alami untuk bahasa Indonesia, chatbot akademik, deteksi plagiarisme, dan evaluasi model bahasa besar.',
                'sinta_id' => '6045678', 'scholar_id' => 'BcDeFg7890',
                'sinta_overall' => 684.90, 'sinta_3yr' => 402.30, 'h_index' => 15, 'citations' => 731,
                'sync_days' => 6,
            ],
            'rizky' => [
                'name' => 'Rizky Pratama, M.T.', 'email' => 'rizky@scholara.test', 'kbk' => 'sij',
                'nidn' => '0714129306', 'title' => '', 'position' => 'Asisten Ahli',
                'expertise' => 'Computer Networks, Load Balancing, IoT Monitoring',
                'education' => "S2 Teknik Informatika — Institut Teknologi Bandung (2020)\nS1 Teknik Komputer — Universitas Pendidikan Indonesia (2016)",
                'bio' => 'Mengelola laboratorium jaringan dan meneliti kinerja server web, load balancing, serta monitoring ruang server berbasis IoT.',
                'sinta_id' => '6056789', 'scholar_id' => 'HiJkLm2468',
                'sinta_overall' => 198.60, 'sinta_3yr' => 165.70, 'h_index' => 3, 'citations' => 64,
                'sync_days' => null,
            ],
        ];

        $lecturers = [];

        foreach ($definitions as $key => $definition) {
            $user = User::create([
                'name' => $definition['name'],
                'email' => $definition['email'],
                'role' => 'dosen',
                'is_active' => true,
                'password' => '123456',
            ]);

            $lecturers[$key] = Lecturer::create([
                'user_id' => $user->id,
                'kbk_id' => $kbks[$definition['kbk']]->id,
                'nidn' => $definition['nidn'],
                'title' => $definition['title'] ?: null,
                'functional_position' => $definition['position'],
                'education' => $definition['education'],
                'bio' => $definition['bio'],
                'expertise' => $definition['expertise'],
                'sinta_id' => $definition['sinta_id'],
                'scholar_id' => $definition['scholar_id'],
                'sinta_score_overall' => $definition['sinta_overall'],
                'sinta_score_3yr' => $definition['sinta_3yr'],
                'h_index' => $definition['h_index'],
                'total_citations' => $definition['citations'],
                'last_synced_at' => $definition['sync_days'] === null ? null : now()->subDays($definition['sync_days']),
            ]);
        }

        return $lecturers;
    }

    private function seedPublications(array $lecturers): void
    {
        $publications = [
            'budi' => [
                ['Analisis Kualitas Perangkat Lunak Menggunakan Metode SonarQube pada Sistem Informasi Akademik', 2024, 'Jurnal Sistem Informasi (JSI)', 28, 'sinta', 2, false, true],
                ['Penerapan Clean Architecture pada Pengembangan Aplikasi Web Modular', 2023, 'Jurnal Teknologi Informasi dan Ilmu Komputer (JTIIK)', 34, 'scholar', 2, false, true],
                ['Pengujian Otomatis REST API dengan Pendekatan Behavior-Driven Development', 2025, 'International Journal of Software Engineering', 12, 'scholar', 1, true, false],
                ['Refactoring Berbasis Code Smell untuk Meningkatkan Maintainability Aplikasi Laravel', 2022, 'Jurnal Edukasi dan Penelitian Informatika', 19, 'sinta', 3, false, false],
                ['Model DevOps untuk Percepatan Rilis Perangkat Lunak di Lingkungan Pendidikan', 2026, 'Jurnal RESTI', 4, 'sinta', 2, false, false],
            ],
            'siti' => [
                ['Deteksi Dini Penyakit Daun Padi Menggunakan Convolutional Neural Network', 2024, 'IEEE Access', 86, 'scholar', 1, true, true],
                ['Optimasi Hyperparameter CNN dengan Algoritma Genetika untuk Klasifikasi Citra Medis', 2023, 'International Journal of Intelligent Systems', 64, 'scholar', 1, true, true],
                ['Analisis Sentimen Kebijakan Pendidikan pada Media Sosial X Menggunakan IndoBERT', 2025, 'Jurnal Ilmu Komputer dan Informasi', 31, 'sinta', 2, false, false],
                ['Sistem Rekomendasi Mata Kuliah Pilihan Berbasis Collaborative Filtering', 2022, 'Jurnal Teknologi Informasi dan Pendidikan', 22, 'sinta', 2, false, false],
                ['Explainable AI untuk Transparansi Model Prediksi Kelulusan Mahasiswa', 2026, 'Jurnal RESTI', 7, 'sinta', 2, false, false],
                ['Segmentasi Citra Histopatologi dengan U-Net dan Attention Gate', 2021, 'Computers in Biology and Medicine', 118, 'scholar', 1, true, false],
            ],
            'rina' => [
                ['Evaluasi Keamanan Jaringan Kampus Menggunakan Metode Penetration Testing', 2023, 'Jurnal Sistem Informasi dan Teknologi', 17, 'sinta', 3, false, true],
                ['Implementasi Software Defined Network pada Laboratorium Komputer', 2024, 'International Journal of Computer Networks', 25, 'scholar', 2, true, true],
                ['Analisis Kinerja Protokol MQTT untuk Sistem Monitoring IoT', 2025, 'Jurnal Teknik Informatika', 9, 'scholar', 3, false, false],
                ['Klasifikasi Trafik Jaringan Menggunakan Machine Learning', 2022, 'Jurnal Media Informatika', 14, 'sinta', 4, false, false],
            ],
            'ahmad' => [
                ['Pengembangan Aplikasi Mobile Learning Berbasis Flutter untuk Pembelajaran Daring', 2024, 'Jurnal Pendidikan Teknologi Informasi', 11, 'sinta', 3, false, true],
                ['Perancangan UI/UX Aplikasi Koperasi Sekolah dengan Metode Design Thinking', 2025, 'Jurnal Desain Komunikasi Visual', 5, 'sinta', 4, false, false],
                ['Implementasi Microservices pada Sistem Informasi Perpustakaan', 2023, 'Jurnal Informatika', 8, 'scholar', 3, false, false],
            ],
            'dewi' => [
                ['Penerapan Natural Language Processing untuk Chatbot Layanan Akademik', 2024, 'International Journal of Advanced Computer Science', 42, 'scholar', 1, true, true],
                ['Deteksi Plagiarisme Teks Bahasa Indonesia Menggunakan Sentence-BERT', 2023, 'Jurnal Ilmu Komputer dan Informasi', 29, 'sinta', 2, false, true],
                ['Prediksi Prestasi Mahasiswa Menggunakan Ensemble Learning', 2025, 'Jurnal RESTI', 18, 'sinta', 2, false, false],
                ['Augmentasi Data untuk Meningkatkan Robustness Model Klasifikasi Teks', 2022, 'Jurnal Teknologi Informasi', 13, 'scholar', 3, false, false],
                ['Analisis Emosi Ulasan E-Commerce Menggunakan IndoBERT', 2026, 'Jurnal Sistem Informasi', 3, 'sinta', 2, false, false],
            ],
            'rizky' => [
                ['Implementasi Load Balancing pada Server Web Menggunakan Nginx', 2025, 'Jurnal Sistem Informasi & Jaringan', 4, 'manual', 4, false, true],
                ['Monitoring Suhu dan Kelembaban Ruang Server Berbasis IoT', 2024, 'Jurnal Teknik Elektro', 6, 'sinta', 3, false, false],
            ],
        ];

        foreach ($publications as $key => $items) {
            foreach ($items as [$title, $year, $venue, $citations, $source, $tier, $scopus, $featured]) {
                Publication::create([
                    'lecturer_id' => $lecturers[$key]->id,
                    'title' => $title,
                    'year' => $year,
                    'venue' => $venue,
                    'citations' => $citations,
                    'source' => $source,
                    'link' => 'https://scholar.google.com/scholar?q='.urlencode($title),
                    'sinta_tier' => $tier,
                    'is_scopus' => $scopus,
                    'is_featured' => $featured,
                ]);
            }
        }
    }

    private function seedResearches(array $lecturers): void
    {
        $researches = [
            'budi' => [
                ['Pengembangan Framework Pengujian Otomatis Aplikasi Web Berbasis AI', 'penelitian', 'Hibah Penelitian Internal UPI', 2025, 'Ketua'],
                ['Pelatihan DevOps untuk Guru SMK di Jawa Barat', 'abdimas', 'DRPM Kemdikbudristek', 2024, 'Ketua'],
            ],
            'siti' => [
                ['Model Deteksi Dini Hama Tanaman Berbasis Deep Learning', 'penelitian', 'Hibah Penelitian Dasar Unggulan', 2025, 'Ketua'],
                ['Implementasi Smart Farming di Desa Cibiru', 'abdimas', 'Program Kemitraan Masyarakat', 2024, 'Anggota'],
            ],
            'rina' => [
                ['Optimasi Keamanan Jaringan Kampus Berbasis Zero Trust', 'penelitian', 'Hibah Penelitian Internal UPI', 2024, 'Ketua'],
                ['Pelatihan Keamanan Digital untuk Perangkat Desa', 'abdimas', 'DRPM Kemdikbudristek', 2025, 'Ketua'],
            ],
            'ahmad' => [
                ['Aplikasi Digitalisasi UMKM Berbasis Web dan Mobile', 'abdimas', 'Hibah Abdimas Terpadu', 2025, 'Ketua'],
            ],
            'dewi' => [
                ['Chatbot Akademik Multibahasa Berbasis Large Language Model', 'penelitian', 'Hibah Kompetitif Nasional', 2026, 'Ketua'],
                ['Pengembangan Korpus Bahasa Indonesia untuk Evaluasi Model Bahasa', 'penelitian', 'Kerja Sama Internasional', 2024, 'Anggota'],
            ],
            'rizky' => [
                ['Sistem Monitoring Infrastruktur Jaringan Berbasis IoT', 'penelitian', 'Hibah Penelitian Internal UPI', 2024, 'Anggota'],
            ],
        ];

        foreach ($researches as $key => $items) {
            foreach ($items as [$title, $type, $funding, $year, $role]) {
                Research::create([
                    'lecturer_id' => $lecturers[$key]->id,
                    'title' => $title,
                    'type' => $type,
                    'funding_source' => $funding,
                    'year' => $year,
                    'role' => $role,
                ]);
            }
        }
    }

    private function seedThesisTopics(array $lecturers): array
    {
        return [
            'budi_micro' => ThesisTopic::create([
                'lecturer_id' => $lecturers['budi']->id,
                'title' => 'Pengembangan Sistem Informasi Akademik Berbasis Microservices',
                'description' => 'Perancangan dan implementasi sistem informasi akademik modular menggunakan arsitektur microservices, API gateway, dan container orchestration.',
                'quota' => 3,
                'status' => 'tersedia',
            ]),
            'budi_test' => ThesisTopic::create([
                'lecturer_id' => $lecturers['budi']->id,
                'title' => 'Otomatisasi Pengujian Perangkat Lunak Menggunakan AI',
                'description' => 'Eksplorasi pemanfaatan model bahasa besar untuk membangkitkan skenario pengujian dan mendeteksi kerentanan pada aplikasi web.',
                'quota' => 2,
                'status' => 'tersedia',
            ]),
            'siti_vision' => ThesisTopic::create([
                'lecturer_id' => $lecturers['siti']->id,
                'title' => 'Deteksi Objek Berbasis Deep Learning untuk Pertanian',
                'description' => 'Implementasi model deteksi objek real-time untuk identifikasi hama dan penyakit tanaman pada citra drone maupun kamera lapangan.',
                'quota' => 3,
                'status' => 'tersedia',
            ]),
            'siti_sentiment' => ThesisTopic::create([
                'lecturer_id' => $lecturers['siti']->id,
                'title' => 'Analisis Sentimen Media Sosial Berbahasa Indonesia',
                'description' => 'Pengembangan pipeline analisis sentimen untuk kebijakan publik menggunakan IndoBERT dan teknik domain adaptation.',
                'quota' => 2,
                'status' => 'tersedia',
            ]),
            'rina_zero' => ThesisTopic::create([
                'lecturer_id' => $lecturers['rina']->id,
                'title' => 'Implementasi Zero Trust Network pada Kampus',
                'description' => 'Perancangan arsitektur keamanan Zero Trust untuk lingkungan kampus dengan identitas terpusat dan segmentasi akses.',
                'quota' => 2,
                'status' => 'tersedia',
            ]),
            'rina_monitor' => ThesisTopic::create([
                'lecturer_id' => $lecturers['rina']->id,
                'title' => 'Monitoring Jaringan Berbasis Machine Learning',
                'description' => 'Deteksi anomali trafik jaringan menggunakan model unsupervised learning dan visualisasi dashboard real-time.',
                'quota' => 1,
                'status' => 'penuh',
            ]),
            'ahmad_mobile' => ThesisTopic::create([
                'lecturer_id' => $lecturers['ahmad']->id,
                'title' => 'Aplikasi Mobile untuk Digitalisasi UMKM',
                'description' => 'Perancangan aplikasi mobile pencatatan transaksi dan katalog produk untuk UMKM dengan pendekatan design thinking.',
                'quota' => 2,
                'status' => 'tersedia',
            ]),
            'dewi_chatbot' => ThesisTopic::create([
                'lecturer_id' => $lecturers['dewi']->id,
                'title' => 'Chatbot Akademik Berbasis Large Language Model',
                'description' => 'Pengembangan asisten virtual akademik dengan retrieval-augmented generation dan evaluasi kualitas jawaban.',
                'quota' => 3,
                'status' => 'tersedia',
            ]),
            'dewi_plagiarism' => ThesisTopic::create([
                'lecturer_id' => $lecturers['dewi']->id,
                'title' => 'Deteksi Plagiarisme Teks Bahasa Indonesia',
                'description' => 'Implementasi model sentence embedding untuk mendeteksi kemiripan semantik pada dokumen akademik berbahasa Indonesia.',
                'quota' => 1,
                'status' => 'penuh',
            ]),
        ];
    }

    private function seedApplications(array $topics): void
    {
        $zahwan = User::where('nim', '2506630')->firstOrFail();
        $nadia = User::where('nim', '2506612')->firstOrFail();

        $applications = [
            [$topics['siti_vision'], $zahwan, 'disetujui', 'Silakan lanjutkan proposal Bab 1-3 dan koordinasikan jadwal bimbingan minggu depan.', 18],
            [$topics['budi_micro'], $zahwan, 'menunggu', null, 6],
            [$topics['rina_zero'], $zahwan, 'ditolak', 'Topik kurang sesuai dengan rekam jejak riset Anda. Silakan pertimbangkan topik monitoring jaringan.', 25],
            [$topics['dewi_chatbot'], $nadia, 'menunggu', null, 4],
            [$topics['siti_sentiment'], $nadia, 'revisi', 'Perjelas sumber data dan metrik evaluasi yang akan digunakan pada proposal.', 12],
            [$topics['rina_monitor'], $nadia, 'disetujui', 'Diterima. Mohon siapkan dataset trafik lab untuk bimbingan pertama.', 30],
        ];

        foreach ($applications as [$topic, $student, $status, $note, $daysAgo]) {
            $application = TopicApplication::create([
                'topic_id' => $topic->id,
                'student_id' => $student->id,
                'proposal_summary' => 'Rencana penelitian mencakup studi literatur, perancangan model, implementasi prototipe, evaluasi, dan penyusunan laporan akhir sesuai dengan topik yang diajukan.',
                'status' => $status,
                'lecturer_note' => $note,
            ]);
            $application->created_at = now()->subDays($daysAgo);
            $application->updated_at = now()->subDays($daysAgo);
            $application->save();
        }
    }

    private function seedNews(User $admin): void
    {
        $news = [
            ['Pendaftaran Hibah Penelitian DRPM 2027 Dibuka', 'Hibah', 'Pendaftaran hibah penelitian dan pengabdian masyarakat DRPM Kemdikbudristek tahun 2027 resmi dibuka. Dosen diharapkan menyiapkan proposal dan berkoordinasi dengan koordinator KBK masing-masing sebelum batas pengumpulan internal.', '2026-12-08'],
            ['Seminar Nasional Riset Informatika 2026', 'Seminar', 'Program Studi Ilmu Komputer akan menyelenggarakan Seminar Nasional Riset Informatika 2026 dengan tema "AI for Sustainable Society". Kegiatan menghadirkan pembicara dari industri dan akademisi nasional.', '2026-12-05'],
            ['Dosen Ilmu Komputer Raih Best Paper di ICACSIS 2026', 'Prestasi', 'Tim peneliti dari KBK Kecerdasan Buatan meraih Best Paper Award pada konferensi ICACSIS 2026 untuk penelitian deteksi dini penyakit tanaman berbasis deep learning.', '2026-11-28'],
            ['Batas Pengumpulan Proposal Skripsi Ganjil 2026/2027', 'Akademik', 'Mahasiswa tingkat akhir diharapkan mengumpulkan proposal skripsi paling lambat 20 Desember 2026. Pastikan topik telah disetujui oleh dosen pembimbing melalui portal pengajuan minat.', '2026-12-10'],
            ['Workshop Penulisan Artikel Ilmiah Terindeks Scopus', 'Workshop', 'Workshop penulisan artikel ilmiah akan dilaksanakan secara hybrid pada 15 Januari 2027. Peserta akan mendapatkan pendampingan struktur artikel, pemilihan jurnal, dan strategi respons reviewer.', '2026-11-20'],
            ['Kerja Sama Riset dengan Universitas di Jepang', 'Kerja Sama', 'Prodi Ilmu Komputer menjalin kerja sama riset bidang computer vision dan smart agriculture dengan universitas mitra di Jepang. Peluang mobilitas dosen dan mahasiswa akan diumumkan pada semester berikutnya.', '2026-11-12'],
        ];

        foreach ($news as [$title, $category, $content, $publishedAt]) {
            ResearchNews::create([
                'author_id' => $admin->id,
                'title' => $title,
                'category' => $category,
                'content' => $content,
                'published_at' => $publishedAt,
            ]);
        }
    }

    private function seedBookmarks(array $lecturers): void
    {
        $zahwan = User::where('nim', '2506630')->firstOrFail();
        $nadia = User::where('nim', '2506612')->firstOrFail();

        $pairs = [
            [$zahwan, $lecturers['budi']],
            [$zahwan, $lecturers['siti']],
            [$zahwan, $lecturers['dewi']],
            [$nadia, $lecturers['rina']],
            [$nadia, $lecturers['dewi']],
        ];

        foreach ($pairs as [$student, $lecturer]) {
            LecturerBookmark::firstOrCreate([
                'student_id' => $student->id,
                'lecturer_id' => $lecturer->id,
            ]);
        }
    }

    private function seedSyncLogs(array $lecturers): void
    {
        $logs = [
            ['budi', 'success', '3 publikasi baru • 2 publikasi diperbarui', 3, 2, 2],
            ['dewi', 'success', '2 publikasi baru • 4 publikasi diperbarui', 2, 4, 5],
            ['siti', 'success', '1 publikasi baru • 3 publikasi diperbarui', 1, 3, 19],
            ['rina', 'error', 'SINTA: koneksi timeout setelah 12 detik. Data cache lama dipertahankan.', 0, 0, 40],
            ['ahmad', 'success', '2 publikasi baru • 1 publikasi diperbarui', 2, 1, 54],
            ['budi', 'success', '4 publikasi baru • 1 publikasi diperbarui', 4, 1, 6],
            ['rizky', 'error', 'SCHOLAR: ID Google Scholar belum diisi.', 0, 0, 60],
            ['rina', 'success', '3 publikasi baru • 2 publikasi diperbarui', 3, 2, 41],
        ];

        foreach ($logs as [$key, $status, $message, $added, $updated, $daysAgo]) {
            $log = SyncLog::create([
                'lecturer_id' => $lecturers[$key]->id,
                'lecturer_name' => $lecturers[$key]->displayName(),
                'source' => $status === 'error' ? 'sinta' : 'both',
                'status' => $status,
                'message' => $message,
                'publications_added' => $added,
                'publications_updated' => $updated,
                'triggered_by' => $daysAgo > 10 ? 'Admin Prodi' : 'Dr. Budi Santoso, M.Kom.',
            ]);
            $log->created_at = now()->subDays($daysAgo);
            $log->updated_at = now()->subDays($daysAgo);
            $log->save();
        }
    }
}
