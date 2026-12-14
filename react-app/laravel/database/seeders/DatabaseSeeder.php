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
use Illuminate\Support\Str;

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
        // Mengacu PRD/design (1): 8 KBK pada 3 prodi Depdikilkom UPI.
        return [
            'rpl' => Kbk::create([
                'name' => 'Rekayasa Perangkat Lunak dan Manajemen Informasi',
                'study_program' => 'S1 Ilmu Komputer',
                'description' => 'Rekayasa perangkat lunak, sistem informasi, tata kelola TI, dan manajemen data.',
                'scope' => 'Software engineering, information systems, IT governance, data management.',
                'coordinator_name' => 'Dr. Asep Wahyudin, M.T.',
                'color_tag' => '#00559A',
            ]),
            'multimedia' => Kbk::create([
                'name' => 'Multimedia dan Jaringan',
                'study_program' => 'S1 Ilmu Komputer',
                'description' => 'Multimedia, jaringan komputer, keamanan, IoT, dan komputasi layanan.',
                'scope' => 'Multimedia, computer networking, security, IoT, service computing.',
                'coordinator_name' => 'Dr. Eddy Prasetyo Nugroho, M.T.',
                'color_tag' => '#0F766E',
            ]),
            'ai' => Kbk::create([
                'name' => 'Kecerdasan Artifisial',
                'study_program' => 'S1 Ilmu Komputer',
                'description' => 'Machine learning, NLP, computer vision, data science, dan optimasi.',
                'scope' => 'Machine learning, natural language processing, computer vision, data science.',
                'coordinator_name' => 'Prof. Dr. Lala Septem Riza, M.T.',
                'color_tag' => '#6D5BD0',
            ]),
            'pedagogi' => Kbk::create([
                'name' => 'Digital, Pedagogical, and Didactical',
                'study_program' => 'S1 Pendidikan Ilmu Komputer',
                'description' => 'Pedagogi digital, evaluasi pembelajaran, dan pendidikan ilmu komputer.',
                'scope' => 'Digital pedagogy, didactics, assessment, computing education.',
                'coordinator_name' => 'Drs. H. Eka Fitrajaya Rahman, M.T.',
                'color_tag' => '#B45309',
            ]),
            'sistem_pembelajaran' => Kbk::create([
                'name' => 'Smart Learning Environment',
                'study_program' => 'S1 Pendidikan Ilmu Komputer',
                'description' => 'Lingkungan belajar cerdas, e-learning, dan manajemen sistem informasi pendidikan.',
                'scope' => 'Smart learning environment, e-learning, education information systems.',
                'coordinator_name' => 'Dr. H. Enjang Ali Nurdin, M.Kom.',
                'color_tag' => '#2563EB',
            ]),
            'steam' => Kbk::create([
                'name' => 'STEAM Model for Computer Science Learning',
                'study_program' => 'S1 Pendidikan Ilmu Komputer',
                'description' => 'Model STEAM untuk pembelajaran ilmu komputer.',
                'scope' => 'STEAM integration in computer science learning.',
                'coordinator_name' => 'Dr. Wahyudin, M.T.',
                'color_tag' => '#BE185D',
            ]),
            'tbl' => Kbk::create([
                'name' => 'Technology Based Learning System',
                'study_program' => 'S2 Pendidikan Ilmu Komputer',
                'description' => 'Sistem pembelajaran berbasis teknologi.',
                'scope' => 'Technology-based learning systems and digital learning environments.',
                'coordinator_name' => 'Prof. Dr. Munir, M.IT.',
                'color_tag' => '#15803D',
            ]),
            'policy' => Kbk::create([
                'name' => 'Educational Policy and ICT Education Management',
                'study_program' => 'S2 Pendidikan Ilmu Komputer',
                'description' => 'Kebijakan pendidikan dan manajemen pendidikan TIK.',
                'scope' => 'Education policy, ICT education management, quality assurance.',
                'coordinator_name' => 'Dr. H. Enjang Ali Nurdin, M.Kom.',
                'color_tag' => '#475569',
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
            'name' => 'Columbina Hypotalesia',
            'email' => 'columbina@scholara.test',
            'nim' => '2506612',
            'role' => 'mahasiswa',
            'is_active' => true,
            'password' => '123456',
        ]);

        return $admin;
    }

    private function seedLecturers(array $kbks): array
    {
        // Sumber: daftar_dosen_departemen_pendidikan_ilmu_komputer_upi.md (cs.upi.edu, data staf).
        // Kolom scopus_id/orcid/subjects/study_programs belum ada di skema; nilai SINTA/Scholar disalin apa adanya.
        // NIDN diisi nilai placeholder internal (belum tercantum di sumber .md) agar unik.
        $definitions = [
            'munir' => ['name' => 'Munir, M.IT., Ph.D.', 'email' => 'munir@upi.edu', 'kbk' => 'multimedia', 'nidn' => 'UPI-CS-001', 'title' => 'Prof. Dr.', 'position' => 'Guru Besar', 'expertise' => 'ICT for Education, Multimedia', 'subjects' => 'Multimedia, E-Learning, Teknologi Pendidikan', 'study_programs' => 'S1 Ilmu Komputer, S2 Pendidikan Ilmu Komputer', 'scopus_id' => '56891476200', 'orcid' => null, 'education' => "S3 Computer Science\nS2 Information Technology\nS1 Pendidikan Ilmu Komputer", 'bio' => 'Dosen Departemen Pendidikan Ilmu Komputer FPMIPA UPI. Bidang: ICT for Education, Multimedia.', 'sinta_id' => '5974517', 'scholar_id' => 'aUeztWYAAAAJ', 'sinta_overall' => 980.40, 'sinta_3yr' => 410.20, 'h_index' => 18, 'citations' => 1320, 'sync_days' => 12],
            'lala' => ['name' => 'Lala Septem Riza, M.T.', 'email' => 'lala.s.riza@upi.edu', 'kbk' => 'ai', 'nidn' => 'UPI-CS-002', 'title' => 'Prof. Dr.', 'position' => 'Guru Besar', 'expertise' => 'AI, Machine Learning, Big Data Analysis', 'subjects' => 'Machine Learning, Big Data, Kecerdasan Buatan', 'study_programs' => 'S1 Ilmu Komputer, S1 Pendidikan Ilmu Komputer, S2 Pendidikan Ilmu Komputer', 'scopus_id' => '55243551900', 'orcid' => '0000-0002-5324-8208', 'education' => "S3 Computer Science\nS2 Teknik Informatika\nS1 Pendidikan Matematika", 'bio' => 'Dosen S1 Ilmu Komputer, S1 Pendidikan Ilmu Komputer, dan S2 Pendidikan Ilmu Komputer UPI. Bidang: AI, Machine Learning, Big Data Analysis.', 'sinta_id' => '5975668', 'scholar_id' => 'VeS0axqQAAAAJ', 'sinta_overall' => 1120.80, 'sinta_3yr' => 502.70, 'h_index' => 21, 'citations' => 1540, 'sync_days' => 10],
            'yudi_w' => ['name' => 'Yudi Wibisono, M.T.', 'email' => 'yudi@upi.edu', 'kbk' => 'ai', 'nidn' => 'UPI-CS-003', 'title' => 'Dr.', 'position' => 'Lektor', 'expertise' => 'Natural Language Processing', 'subjects' => 'Natural Language Processing, Text Mining', 'study_programs' => 'S1 Ilmu Komputer', 'scopus_id' => '56466035300', 'orcid' => null, 'education' => "S3 Ilmu Komputer\nS2 Informatika\nS1 Teknik Informatika", 'bio' => 'Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Natural Language Processing.', 'sinta_id' => '260167', 'scholar_id' => 'gdw3PgAAAAJ', 'sinta_overall' => 620.10, 'sinta_3yr' => 280.50, 'h_index' => 10, 'citations' => 540, 'sync_days' => 8],
            'nursalman' => ['name' => 'Muhammad Nursalman, M.T.', 'email' => 'mnursalman@upi.edu', 'kbk' => 'multimedia', 'nidn' => 'UPI-CS-004', 'title' => 'Dr.', 'position' => 'Lektor', 'expertise' => 'Electronics, Security, Cryptology', 'subjects' => 'Keamanan Informasi, Kriptografi, Elektronika', 'study_programs' => 'S1 Ilmu Komputer, S2 Pendidikan Ilmu Komputer', 'scopus_id' => '57188382400', 'orcid' => null, 'education' => "S3 Ilmu Komputer\nS2 Informatika\nS1 Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Electronics, Security, Cryptology.', 'sinta_id' => '6143456', 'scholar_id' => 'L-vI5RgAAAAJ', 'sinta_overall' => 480.30, 'sinta_3yr' => 210.40, 'h_index' => 9, 'citations' => 320, 'sync_days' => 14],
            'rani' => ['name' => 'Rani Megasari, M.T.', 'email' => 'megasari@upi.edu', 'kbk' => 'ai', 'nidn' => 'UPI-CS-005', 'title' => 'Dr.', 'position' => 'Lektor', 'expertise' => 'Meeting Scheduling Negotiation, Graph Coloring', 'subjects' => 'Algoritma, Teori Graf, Optimasi', 'study_programs' => 'S1 Ilmu Komputer, S2 Pendidikan Ilmu Komputer', 'scopus_id' => '57189246291', 'orcid' => null, 'education' => "S3 Ilmu Komputer\nS2 Informatika\nS1 Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Meeting Scheduling Negotiation, Graph Coloring.', 'sinta_id' => '5992674', 'scholar_id' => 'P2_NPMUAAAAJ', 'sinta_overall' => 390.60, 'sinta_3yr' => 170.20, 'h_index' => 7, 'citations' => 210, 'sync_days' => 20],
            'asep' => ['name' => 'Asep Wahyudin, M.T.', 'email' => 'away@upi.edu', 'kbk' => 'rpl', 'nidn' => 'UPI-CS-006', 'title' => 'Dr.', 'position' => 'Lektor Kepala', 'expertise' => 'Information System, IS/IT Strategic Plan, IT/IS Governance, BI', 'subjects' => 'Sistem Informasi, Tata Kelola TI, Business Intelligence', 'study_programs' => 'S1 Ilmu Komputer, S2 Pendidikan Ilmu Komputer', 'scopus_id' => '25646715100', 'orcid' => null, 'education' => "S3 Ilmu Komputer\nS2 Informatika\nS1 Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Information System, IT Governance, Business Intelligence.', 'sinta_id' => '5991982', 'scholar_id' => '9wZGvEEAAAAJ', 'sinta_overall' => 560.40, 'sinta_3yr' => 240.10, 'h_index' => 11, 'citations' => 430, 'sync_days' => 16],
            'rasim' => ['name' => 'Rasim, M.T.', 'email' => 'rasim@upi.edu', 'kbk' => 'rpl', 'nidn' => 'UPI-CS-007', 'title' => 'Dr.', 'position' => 'Lektor', 'expertise' => 'Digital Learning Technology', 'subjects' => 'Teknologi Pembelajaran Digital, Media Pembelajaran', 'study_programs' => 'S1 Ilmu Komputer, S2 Pendidikan Ilmu Komputer', 'scopus_id' => '57193141643', 'orcid' => null, 'education' => "S3 Pendidikan Ilmu Komputer\nS2 Informatika\nS1 Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Digital Learning Technology.', 'sinta_id' => '5990962', 'scholar_id' => 'noUN9QIAAAAJ', 'sinta_overall' => 410.30, 'sinta_3yr' => 190.10, 'h_index' => 8, 'citations' => 260, 'sync_days' => 15],
            'yudi_ah' => ['name' => 'Yudi Ahmad Hambali, M.T.', 'email' => 'yudi.a.hambali@upi.edu', 'kbk' => 'rpl', 'nidn' => 'UPI-CS-008', 'title' => '', 'position' => 'Asisten Ahli', 'expertise' => 'Information System', 'subjects' => 'Sistem Informasi', 'study_programs' => 'S1 Ilmu Komputer', 'scopus_id' => null, 'orcid' => null, 'education' => "S2 Informatika\nS1 Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Information System.', 'sinta_id' => null, 'scholar_id' => null, 'sinta_overall' => 120.00, 'sinta_3yr' => 85.00, 'h_index' => 2, 'citations' => 30, 'sync_days' => null],
            'rizky_rjp' => ['name' => 'Rizky Rachman J., M.Kom.', 'email' => 'rizky_rp@upi.edu', 'kbk' => 'rpl', 'nidn' => 'UPI-CS-009', 'title' => '', 'position' => 'Asisten Ahli', 'expertise' => 'KMS, Database, Information System', 'subjects' => 'Basis Data, Knowledge Management System, Sistem Informasi', 'study_programs' => 'S1 Ilmu Komputer', 'scopus_id' => null, 'orcid' => null, 'education' => "S2 Ilmu Komputer\nS1 Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: KMS, Database, Information System.', 'sinta_id' => '5993953', 'scholar_id' => null, 'sinta_overall' => 160.80, 'sinta_3yr' => 130.20, 'h_index' => 3, 'citations' => 52, 'sync_days' => 45],
            'eddy' => ['name' => 'Eddy Prasetyo Nugroho, M.T.', 'email' => 'eddypn@upi.edu', 'kbk' => 'multimedia', 'nidn' => 'UPI-CS-010', 'title' => 'Dr.', 'position' => 'Lektor', 'expertise' => 'Software Engineering, Computer Networking', 'subjects' => 'Rekayasa Perangkat Lunak, Jaringan Komputer', 'study_programs' => 'S1 Ilmu Komputer', 'scopus_id' => '57193737597', 'orcid' => null, 'education' => "S3 Ilmu Komputer\nS2 Teknik Elektro\nS1 Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Software Engineering, Computer Networking.', 'sinta_id' => '5990993', 'scholar_id' => 'QQusQwoAAAAJ', 'sinta_overall' => 430.00, 'sinta_3yr' => 200.40, 'h_index' => 8, 'citations' => 280, 'sync_days' => 30],
            'rosa' => ['name' => 'Rosa Ariani Sukamto, M.T.', 'email' => 'rosa.ariani@upi.edu', 'kbk' => 'rpl', 'nidn' => 'UPI-CS-011', 'title' => '', 'position' => 'Lektor Kepala', 'expertise' => 'Computing Education, Programming, SE, NLP', 'subjects' => 'Pemrograman, Rekayasa Perangkat Lunak, Pendidikan Komputasi', 'study_programs' => 'S1 Ilmu Komputer', 'scopus_id' => '57193871344', 'orcid' => null, 'education' => "S2 Informatika\nS1 Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Computing Education, Programming, Software Engineering, NLP.', 'sinta_id' => '5974496', 'scholar_id' => '61vphz0AAAAJ', 'sinta_overall' => 540.20, 'sinta_3yr' => 205.60, 'h_index' => 9, 'citations' => 320, 'sync_days' => 18],
            'yaya' => ['name' => 'Yaya Wihardi, S.Kom., M.Kom.', 'email' => 'yayawihardi@upi.edu', 'kbk' => 'ai', 'nidn' => 'UPI-CS-012', 'title' => '', 'position' => 'Lektor', 'expertise' => 'Computer Vision, Machine Learning', 'subjects' => 'Computer Vision, Machine Learning', 'study_programs' => 'S1 Ilmu Komputer', 'scopus_id' => '57189244462', 'orcid' => '0000-0001-7971-7466', 'education' => "S2 Ilmu Komputer\nS1 Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Computer Vision, Machine Learning.', 'sinta_id' => '5994413', 'scholar_id' => 'R28SJKYAAAAJ', 'sinta_overall' => 390.70, 'sinta_3yr' => 175.10, 'h_index' => 8, 'citations' => 230, 'sync_days' => 14],
            'eka' => ['name' => 'Eka Fitrajaya Rahman, M.T.', 'email' => 'ekafitrajaya@upi.edu', 'kbk' => 'pedagogi', 'nidn' => 'UPI-CS-013', 'title' => 'Drs. H. Dr.', 'position' => 'Lektor Kepala', 'expertise' => 'Education, Education Technology', 'subjects' => 'Teknologi Pendidikan, Media Pembelajaran', 'study_programs' => 'S1 Pendidikan Ilmu Komputer', 'scopus_id' => '57192690574', 'orcid' => null, 'education' => "S3 Pendidikan Ilmu Komputer\nS2 Informatika\nS1 Pendidikan Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Education, Education Technology.', 'sinta_id' => '6038107', 'scholar_id' => 'QyEaS8wAAAAJ', 'sinta_overall' => 520.00, 'sinta_3yr' => 220.00, 'h_index' => 9, 'citations' => 340, 'sync_days' => 22],
            'enjang' => ['name' => 'Enjang Ali Nurdin, M.Kom.', 'email' => 'enjang@upi.edu', 'kbk' => 'sistem_pembelajaran', 'nidn' => 'UPI-CS-014', 'title' => 'Dr. H.', 'position' => 'Lektor Kepala', 'expertise' => 'Education IS Management, E-learning', 'subjects' => 'Manajemen Sistem Informasi Pendidikan, E-Learning', 'study_programs' => 'S1 Pendidikan Ilmu Komputer, S2 Pendidikan Ilmu Komputer', 'scopus_id' => '57208560608', 'orcid' => null, 'education' => "S3 Pendidikan\nS2 Ilmu Komputer\nS1 Pendidikan Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Education IS Management, E-learning.', 'sinta_id' => '6141098', 'scholar_id' => 'nUQzKL4AAAAJ', 'sinta_overall' => 470.50, 'sinta_3yr' => 200.30, 'h_index' => 8, 'citations' => 290, 'sync_days' => 19],
            'wahyudin' => ['name' => 'Wahyudin, M.T.', 'email' => 'wahyudin_sanusi@upi.edu', 'kbk' => 'multimedia', 'nidn' => 'UPI-CS-015', 'title' => 'Dr.', 'position' => 'Lektor Kepala', 'expertise' => 'IT of Education, Multimedia', 'subjects' => 'Multimedia Pembelajaran, TI Pendidikan', 'study_programs' => 'S1 Pendidikan Ilmu Komputer, S2 Pendidikan Ilmu Komputer', 'scopus_id' => '57203080467', 'orcid' => '0000-0002-0750-1292', 'education' => "S3 Pendidikan Ilmu Komputer\nS2 Informatika\nS1 Pendidikan Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: IT of Education, Multimedia.', 'sinta_id' => '5979725', 'scholar_id' => 'rrTDqQ4AAAAJ', 'sinta_overall' => 760.80, 'sinta_3yr' => 330.40, 'h_index' => 13, 'citations' => 690, 'sync_days' => 21],
            'jajang' => ['name' => 'Jajang Kusnendar, M.T.', 'email' => 'jkusnendar@upi.edu', 'kbk' => 'rpl', 'nidn' => 'UPI-CS-016', 'title' => 'Dr.', 'position' => 'Lektor', 'expertise' => 'Software Engineering, Information System, Multimedia', 'subjects' => 'Rekayasa Perangkat Lunak, Sistem Informasi, Multimedia', 'study_programs' => 'S1 Pendidikan Ilmu Komputer', 'scopus_id' => '57100941542', 'orcid' => null, 'education' => "S3 Ilmu Komputer\nS2 Informatika\nS1 Pendidikan Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Software Engineering, Information System, Multimedia.', 'sinta_id' => '5989839', 'scholar_id' => 'taeQW0AAAAJ', 'sinta_overall' => 360.40, 'sinta_3yr' => 170.50, 'h_index' => 7, 'citations' => 190, 'sync_days' => 28],
            'herbert' => ['name' => 'Herbert Siregar, M.T.', 'email' => 'herbert@upi.edu', 'kbk' => 'rpl', 'nidn' => 'UPI-CS-017', 'title' => 'Dr.', 'position' => 'Lektor', 'expertise' => 'Education, Information System', 'subjects' => 'Sistem Informasi, Pendidikan', 'study_programs' => 'S1 Pendidikan Ilmu Komputer', 'scopus_id' => '57193880372', 'orcid' => null, 'education' => "S3 Pendidikan\nS2 Informatika\nS1 Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Education, Information System.', 'sinta_id' => '5991008', 'scholar_id' => '3YFIydUAAAAJ', 'sinta_overall' => 340.20, 'sinta_3yr' => 150.10, 'h_index' => 6, 'citations' => 160, 'sync_days' => 26],
            'harsa' => ['name' => 'Harsa Wara Prabawa, S.Si., M.Pd.', 'email' => 'harsawara@upi.edu', 'kbk' => 'pedagogi', 'nidn' => 'UPI-CS-018', 'title' => 'Dr.', 'position' => 'Lektor', 'expertise' => 'CS Education, Mathematics Education, Evaluation', 'subjects' => 'Pendidikan Ilmu Komputer, Evaluasi Pembelajaran', 'study_programs' => 'S1 Pendidikan Ilmu Komputer', 'scopus_id' => '57190939845', 'orcid' => null, 'education' => "S3 Pendidikan\nS2 Pendidikan Ilmu Komputer\nS1 Matematika", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: CS Education, Mathematics Education, Evaluation.', 'sinta_id' => '5981240', 'scholar_id' => 'hvxL7q0AAAAJ', 'sinta_overall' => 300.00, 'sinta_3yr' => 155.00, 'h_index' => 6, 'citations' => 145, 'sync_days' => 33],
            'budi' => ['name' => 'Budi Laksono Putro, M.T.', 'email' => 'budilp@upi.edu', 'kbk' => 'sistem_pembelajaran', 'nidn' => 'UPI-CS-019', 'title' => 'Dr.', 'position' => 'Lektor', 'expertise' => 'Learning Technology, Service Computing, IS', 'subjects' => 'Teknologi Pembelajaran, Service Computing, Sistem Informasi', 'study_programs' => 'S1 Pendidikan Ilmu Komputer, S2 Pendidikan Ilmu Komputer', 'scopus_id' => '57190936968', 'orcid' => null, 'education' => "S3 Pendidikan Ilmu Komputer\nS2 Informatika\nS1 Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Learning Technology, Service Computing, Information System.', 'sinta_id' => '5993187', 'scholar_id' => 'rpJd1CoAAAAJ', 'sinta_overall' => 310.30, 'sinta_3yr' => 160.90, 'h_index' => 6, 'citations' => 130, 'sync_days' => 35],
            'enjun' => ['name' => 'Enjun Junaeti, M.Si.', 'email' => 'enjun@upi.edu', 'kbk' => 'ai', 'nidn' => 'UPI-CS-020', 'title' => '', 'position' => 'Lektor', 'expertise' => 'Simulation and Modelling, Optimization, Statistics', 'subjects' => 'Simulasi dan Pemodelan, Optimasi, Statistika', 'study_programs' => 'S1 Pendidikan Ilmu Komputer', 'scopus_id' => '57193152181', 'orcid' => null, 'education' => "S2 Matematika\nS1 Matematika", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Simulation and Modelling, Optimization, Statistics.', 'sinta_id' => '5992648', 'scholar_id' => 'AQOLTYAAAAJ', 'sinta_overall' => 280.40, 'sinta_3yr' => 140.20, 'h_index' => 6, 'citations' => 120, 'sync_days' => 24],
            'eki' => ['name' => 'Eki Nugraha, S.Pd., M.Kom.', 'email' => 'ekinugraha@upi.edu', 'kbk' => 'rpl', 'nidn' => 'UPI-CS-021', 'title' => 'Dr.', 'position' => 'Lektor', 'expertise' => 'Information System', 'subjects' => 'Sistem Informasi', 'study_programs' => 'S1 Pendidikan Ilmu Komputer', 'scopus_id' => '57190064976', 'orcid' => null, 'education' => "S3 Pendidikan Ilmu Komputer\nS2 Ilmu Komputer\nS1 Pendidikan Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Information System.', 'sinta_id' => '6111743', 'scholar_id' => '0Ex8bLEAAAAJ', 'sinta_overall' => 260.10, 'sinta_3yr' => 130.00, 'h_index' => 5, 'citations' => 98, 'sync_days' => 27],
            'erna' => ['name' => 'Erna Piantari, S.Kom., M.T.', 'email' => 'erna.piantari@upi.edu', 'kbk' => 'ai', 'nidn' => 'UPI-CS-022', 'title' => '', 'position' => 'Lektor', 'expertise' => 'Data Science, Business Intelligent', 'subjects' => 'Data Science, Business Intelligence', 'study_programs' => 'S1 Pendidikan Ilmu Komputer', 'scopus_id' => '57193714299', 'orcid' => null, 'education' => "S2 Informatika\nS1 Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Data Science, Business Intelligence.', 'sinta_id' => '6143243', 'scholar_id' => 'zn2mof4AAAAJ', 'sinta_overall' => 250.60, 'sinta_3yr' => 150.80, 'h_index' => 5, 'citations' => 110, 'sync_days' => 11],
            'erlangga' => ['name' => 'Erlangga, M.T.', 'email' => 'erlangga@upi.edu', 'kbk' => 'rpl', 'nidn' => 'UPI-CS-023', 'title' => '', 'position' => 'Asisten Ahli', 'expertise' => 'Mobile Programming, Mobile Learning, IS, SE, VR', 'subjects' => 'Mobile Programming, Mobile Learning, VR', 'study_programs' => 'S1 Pendidikan Ilmu Komputer', 'scopus_id' => '57209023101', 'orcid' => null, 'education' => "S2 Informatika\nS1 Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Mobile Programming, Mobile Learning, Information System, Software Engineering, VR.', 'sinta_id' => '6653131', 'scholar_id' => 'Tn7V5kEAAAAJ', 'sinta_overall' => 180.20, 'sinta_3yr' => 120.40, 'h_index' => 4, 'citations' => 60, 'sync_days' => 32],
            'ani' => ['name' => 'Ani Anisyah, S.Pd., M.T.', 'email' => 'anianisyah@upi.edu', 'kbk' => 'rpl', 'nidn' => 'UPI-CS-024', 'title' => '', 'position' => 'Lektor', 'expertise' => 'Natural Language Interface to DB, BI, SE', 'subjects' => 'Basis Data, Business Intelligence, Rekayasa Perangkat Lunak', 'study_programs' => 'S1 Pendidikan Ilmu Komputer', 'scopus_id' => null, 'orcid' => null, 'education' => "S2 Informatika\nS1 Pendidikan Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Natural Language Interface to Database, Business Intelligence, Software Engineering.', 'sinta_id' => null, 'scholar_id' => 'Ma6n600AAAAJ', 'sinta_overall' => 210.00, 'sinta_3yr' => 125.00, 'h_index' => 4, 'citations' => 72, 'sync_days' => 40],
            'andini' => ['name' => 'Andini Setya Arianti, S.Ds., M.Ds.', 'email' => 'andini.sa@upi.edu', 'kbk' => 'multimedia', 'nidn' => 'UPI-CS-025', 'title' => '', 'position' => 'Asisten Ahli', 'expertise' => 'Graphic Design, Multimedia', 'subjects' => 'Desain Grafis, Multimedia', 'study_programs' => 'S1 Pendidikan Ilmu Komputer', 'scopus_id' => null, 'orcid' => null, 'education' => "S2 Desain\nS1 Desain", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Graphic Design, Multimedia.', 'sinta_id' => null, 'scholar_id' => 'd2yneW4AAAAJ', 'sinta_overall' => 95.00, 'sinta_3yr' => 70.00, 'h_index' => 2, 'citations' => 24, 'sync_days' => null],
            'nusuki' => ['name' => "Nusuki Syari'ati Fathimah, S.Pd., M.Pd.", 'email' => 'nusuki.sf@upi.edu', 'kbk' => 'pedagogi', 'nidn' => 'UPI-CS-026', 'title' => '', 'position' => 'Asisten Ahli', 'expertise' => 'Education, Multimedia', 'subjects' => 'Pendidikan, Multimedia', 'study_programs' => 'S1 Pendidikan Ilmu Komputer', 'scopus_id' => null, 'orcid' => null, 'education' => "S2 Pendidikan\nS1 Pendidikan Ilmu Komputer", 'bio' => 'Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Education, Multimedia.', 'sinta_id' => null, 'scholar_id' => 'UL4edlJAAAAJ', 'sinta_overall' => 90.00, 'sinta_3yr' => 68.00, 'h_index' => 2, 'citations' => 20, 'sync_days' => null],
            'didin' => ['name' => 'Didin Wahyudin, M.T., Ph.D.', 'email' => 'deewahyu@upi.edu', 'kbk' => 'multimedia', 'nidn' => 'UPI-CS-027', 'title' => 'Dr.', 'position' => 'Lektor Kepala', 'expertise' => 'Internet of Things (IoT)', 'subjects' => 'Internet of Things, Sistem Embedded', 'study_programs' => 'S2 Pendidikan Ilmu Komputer', 'scopus_id' => '56032914600', 'orcid' => null, 'education' => "S3 Engineering\nS2 Teknik Elektro\nS1 Pendidikan Teknik Elektro", 'bio' => 'Dosen pengampu Program Studi S2 Pendidikan Ilmu Komputer UPI. Bidang: Internet of Things (IoT).', 'sinta_id' => '5979316', 'scholar_id' => 'McZmgU4AAAAJ', 'sinta_overall' => 650.00, 'sinta_3yr' => 290.00, 'h_index' => 12, 'citations' => 510, 'sync_days' => 7],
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
                'study_programs' => $definition['study_programs'] ?? null,
                'nidn' => $definition['nidn'],
                'title' => $definition['title'] ?: null,
                'functional_position' => $definition['position'],
                'education' => $definition['education'],
                'bio' => $definition['bio'],
                'expertise' => $definition['expertise'],
                'subjects' => $definition['subjects'] ?? null,
                'sinta_id' => $definition['sinta_id'],
                'scopus_id' => $definition['scopus_id'] ?? null,
                'scholar_id' => $definition['scholar_id'],
                'orcid' => $definition['orcid'] ?? null,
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
        // Publikasi contoh per dosen (data demo lokal; bukan hasil scraping live). Judul mencerminkan bidang keahlian dari cs.upi.edu.
        $publications = [
            'munir' => [
                ['Multimedia Learning System for Computer Science Education', 2024, 'Jurnal Pendidikan Teknologi dan Kejuruan', 34, 'scholar', 2, false, true],
                ['Pengembangan Media Pembelajaran Interaktif Berbasis Web', 2023, 'Jurnal Edukasi dan Penelitian Informatika', 21, 'sinta', 2, false, true],
                ['Model E-Learning Adaptif untuk Pembelajaran Pemrograman', 2025, 'International Journal of Emerging Technologies in Learning', 18, 'scholar', 1, true, false],
            ],
            'lala' => [
                ['Rough Set Based Feature Selection for Student Performance Prediction', 2024, 'IEEE Access', 96, 'scholar', 1, true, true],
                ['Machine Learning for Educational Data Mining: A Survey', 2023, 'Expert Systems with Applications', 74, 'scholar', 1, true, true],
                ['Big Data Analytics Framework for Academic Quality Assurance', 2025, 'Jurnal RESTI', 15, 'sinta', 2, false, false],
            ],
            'yudi_w' => [
                ['Named Entity Recognition untuk Teks Bahasa Indonesia Menggunakan BiLSTM-CRF', 2024, 'Jurnal Ilmu Komputer dan Informasi', 28, 'sinta', 2, false, true],
                ['Klasifikasi Teks Berita Bahasa Indonesia dengan Transformer', 2023, 'Jurnal Teknologi Informasi dan Ilmu Komputer', 19, 'scholar', 2, false, false],
            ],
            'nursalman' => [
                ['Analisis Keamanan Algoritma Kriptografi pada Sistem E-Voting', 2024, 'Jurnal Sistem Informasi', 14, 'sinta', 3, false, true],
                ['Implementasi Secure Hash untuk Integritas Data Akademik', 2022, 'Jurnal Informatika', 11, 'sinta', 3, false, false],
            ],
            'rani' => [
                ['Graph Coloring Approach for Course Timetabling Problem', 2023, 'International Journal of Computer Science', 22, 'scholar', 2, true, true],
                ['Negotiation Model for Automated Meeting Scheduling', 2025, 'Jurnal RESTI', 9, 'sinta', 2, false, false],
            ],
            'asep' => [
                ['Evaluasi Tata Kelola TI Menggunakan COBIT pada Perguruan Tinggi', 2024, 'Jurnal Sistem Informasi (JSI)', 26, 'sinta', 2, false, true],
                ['Perencanaan Strategis SI/TI untuk Program Studi Berbasis TOGAF', 2023, 'Jurnal Teknologi Informasi dan Ilmu Komputer', 17, 'scholar', 2, false, false],
            ],
            'rasim' => [
                ['Digital Learning Technology Adoption in Higher Education', 2024, 'Jurnal Pendidikan Teknologi Informasi', 20, 'sinta', 2, false, true],
                ['Model Blended Learning untuk Mata Kuliah Pemrograman', 2022, 'Jurnal Edukasi dan Penelitian Informatika', 13, 'sinta', 3, false, false],
            ],
            'yudi_ah' => [
                ['Perancangan Sistem Informasi Monitoring Tugas Akhir', 2024, 'Jurnal Informatika UPI', 5, 'manual', 4, false, true],
            ],
            'rizky_rjp' => [
                ['Knowledge Management System untuk Dokumentasi Penelitian Dosen', 2024, 'Jurnal Sistem Informasi', 8, 'sinta', 3, false, true],
                ['Perancangan Basis Data Akademik Berbasis Microservices', 2025, 'Jurnal Teknologi Informasi', 4, 'manual', 4, false, false],
            ],
            'eddy' => [
                ['Network Monitoring System Using SNMP for Campus Infrastructure', 2024, 'International Journal of Computer Networks', 18, 'scholar', 2, true, true],
                ['Software Engineering Practices in Student Project Management', 2023, 'Jurnal Edukasi dan Penelitian Informatika', 12, 'sinta', 3, false, false],
            ],
            'rosa' => [
                ['Evaluasi Usability Aplikasi Pembelajaran Pemrograman', 2024, 'Jurnal Teknologi Informasi dan Ilmu Komputer', 23, 'sinta', 2, false, true],
                ['Model Pembelajaran Pemrograman Berbasis Computational Thinking', 2023, 'Jurnal Pendidikan Teknologi Informasi', 16, 'sinta', 2, false, false],
            ],
            'yaya' => [
                ['Deteksi Objek pada Citra Pertanian Menggunakan YOLO', 2024, 'Jurnal Ilmu Komputer dan Informasi', 21, 'sinta', 2, false, true],
                ['Machine Learning untuk Klasifikasi Citra Daun Tanaman', 2025, 'Jurnal RESTI', 10, 'sinta', 2, false, false],
            ],
            'eka' => [
                ['Technology Acceptance Model for E-Learning in Higher Education', 2023, 'Jurnal Pendidikan Teknologi dan Kejuruan', 27, 'sinta', 2, false, true],
                ['Evaluasi Media Pembelajaran Digital pada Mata Kuliah Jaringan', 2024, 'Jurnal Edukasi dan Penelitian Informatika', 14, 'sinta', 3, false, false],
            ],
            'enjang' => [
                ['Manajemen Sistem Informasi Pendidikan di Perguruan Tinggi', 2024, 'Jurnal Administrasi Pendidikan', 19, 'sinta', 2, false, true],
                ['E-Learning Readiness pada Program Studi Pendidikan Ilmu Komputer', 2023, 'Jurnal Pendidikan Teknologi Informasi', 15, 'sinta', 2, false, false],
            ],
            'wahyudin' => [
                ['Multimedia Interaktif untuk Pembelajaran Algoritma dan Pemrograman', 2024, 'Jurnal Teknologi Informasi dan Ilmu Komputer', 31, 'sinta', 2, false, true],
                ['Penerapan Gamifikasi pada Media Pembelajaran Berbasis Web', 2023, 'Jurnal Edukasi dan Penelitian Informatika', 24, 'sinta', 2, false, false],
            ],
            'jajang' => [
                ['Analisis Kualitas Kode Perangkat Lunak Mahasiswa Menggunakan Static Analysis', 2024, 'Jurnal Sistem Informasi', 12, 'sinta', 3, false, true],
                ['Pengembangan Learning Management System dengan Arsitektur Modular', 2025, 'Jurnal RESTI', 8, 'sinta', 2, false, false],
            ],
            'herbert' => [
                ['Sistem Informasi Monitoring Capaian Pembelajaran Lulusan', 2024, 'Jurnal Sistem Informasi', 10, 'sinta', 3, false, true],
                ['Evaluasi Implementasi Kurikulum Berbasis Outcome Based Education', 2023, 'Jurnal Pendidikan Teknologi Informasi', 9, 'sinta', 3, false, false],
            ],
            'harsa' => [
                ['Computational Thinking Assessment for Computer Science Education Students', 2024, 'Jurnal Pendidikan Teknologi dan Kejuruan', 16, 'sinta', 2, false, true],
                ['Evaluasi Pembelajaran Pemrograman dengan Pendekatan Formatif', 2023, 'Jurnal Edukasi dan Penelitian Informatika', 11, 'sinta', 3, false, false],
            ],
            'budi' => [
                ['Service Computing for Learning Analytics Platform', 2024, 'Jurnal Teknologi Informasi dan Ilmu Komputer', 13, 'sinta', 2, false, true],
                ['Implementasi Dashboard Monitoring Pembelajaran Daring', 2025, 'Jurnal Sistem Informasi', 7, 'sinta', 3, false, false],
            ],
            'enjun' => [
                ['Optimasi Penjadwalan Kuliah Menggunakan Algoritma Genetika', 2024, 'Jurnal Ilmu Komputer dan Informasi', 12, 'sinta', 2, false, true],
                ['Model Simulasi Antrian Layanan Akademik', 2023, 'Jurnal RESTI', 9, 'sinta', 3, false, false],
            ],
            'eki' => [
                ['Perancangan Sistem Informasi Tracer Study Program Studi', 2024, 'Jurnal Sistem Informasi', 10, 'sinta', 3, false, true],
                ['Evaluasi Kepuasan Pengguna Sistem Informasi Akademik', 2023, 'Jurnal Teknologi Informasi', 8, 'sinta', 3, false, false],
            ],
            'erna' => [
                ['Business Intelligence Dashboard for Student Academic Performance', 2024, 'Jurnal Ilmu Komputer dan Informasi', 14, 'sinta', 2, false, true],
                ['Data Mining untuk Prediksi Kelulusan Mahasiswa Tepat Waktu', 2025, 'Jurnal RESTI', 11, 'sinta', 2, false, false],
            ],
            'erlangga' => [
                ['Pengembangan Aplikasi Mobile Learning untuk Pembelajaran Jaringan', 2024, 'Jurnal Pendidikan Teknologi Informasi', 7, 'sinta', 3, false, true],
                ['Virtual Reality untuk Simulasi Praktikum Jaringan Komputer', 2025, 'Jurnal Edukasi dan Penelitian Informatika', 5, 'sinta', 3, false, false],
            ],
            'ani' => [
                ['Natural Language Interface untuk Basis Data Akademik', 2023, 'Jurnal Teknologi Informasi dan Ilmu Komputer', 9, 'sinta', 3, false, true],
                ['Rancang Bangun Aplikasi Pembelajaran Pemrograman Berbasis Web', 2024, 'Jurnal Edukasi dan Penelitian Informatika', 6, 'sinta', 4, false, false],
            ],
            'andini' => [
                ['Desain Antarmuka Media Pembelajaran Interaktif untuk Siswa SMK', 2024, 'Jurnal Desain Komunikasi Visual', 4, 'sinta', 4, false, true],
            ],
            'nusuki' => [
                ['Pengembangan Multimedia Pembelajaran untuk Mata Kuliah Desain Web', 2024, 'Jurnal Pendidikan Teknologi Informasi', 5, 'sinta', 4, false, true],
            ],
            'didin' => [
                ['IoT-Based Monitoring System for Smart Campus Environment', 2024, 'International Journal of Electrical and Computer Engineering', 38, 'scholar', 1, true, true],
                ['Edge Computing Architecture for Smart Classroom', 2023, 'Jurnal RESTI', 22, 'sinta', 2, false, false],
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
            'asep' => [
                ['Perencanaan Strategis SI/TI untuk Tata Kelola Program Studi', 'penelitian', 'Hibah Internal UPI', 2025, 'Ketua'],
                ['Pendampingan Tata Kelola TI untuk Sekolah Mitra', 'abdimas', 'FPMIPA UPI', 2024, 'Ketua'],
            ],
            'lala' => [
                ['Model Prediksi Performa Akademik Mahasiswa Berbasis Machine Learning', 'penelitian', 'DRTPM Dikti', 2024, 'Ketua'],
                ['Pelatihan AI Dasar untuk Guru Sekolah Menengah', 'abdimas', 'Program Kemitraan Masyarakat', 2025, 'Anggota'],
            ],
            'munir' => [
                ['Pengembangan Media Pembelajaran Multimedia Interaktif', 'penelitian', 'Hibah Internal UPI', 2024, 'Ketua'],
            ],
            'wahyudin' => [
                ['Gamifikasi Pembelajaran Algoritma untuk Mahasiswa Baru', 'penelitian', 'FPMIPA UPI', 2025, 'Ketua'],
            ],
            'nursalman' => [
                ['Audit Keamanan Sistem Informasi Akademik', 'penelitian', 'Internal Prodi', 2023, 'Ketua'],
            ],
            'yudi_w' => [
                ['Sistem Analisis Teks Umpan Balik Pembelajaran Berbasis NLP', 'penelitian', 'DRTPM Dikti', 2025, 'Ketua'],
            ],
            'erlangga' => [
                ['Aplikasi Mobile Learning untuk Praktikum Jaringan Komputer', 'penelitian', 'Hibah Mahasiswa-Dosen', 2024, 'Ketua'],
            ],
            'didin' => [
                ['Sistem Monitoring Lingkungan Kampus Berbasis IoT', 'penelitian', 'Internal Prodi', 2025, 'Ketua'],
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
            'asep_si' => ThesisTopic::create([
                'lecturer_id' => $lecturers['asep']->id,
                'title' => 'Dashboard Tata Kelola SI/TI untuk Program Studi',
                'description' => 'Perancangan dashboard monitoring tata kelola SI/TI berbasis indikator COBIT untuk kebutuhan akreditasi dan operasional prodi.',
                'quota' => 3,
                'status' => 'tersedia',
            ]),
            'rosa_rpl' => ThesisTopic::create([
                'lecturer_id' => $lecturers['rosa']->id,
                'title' => 'Evaluasi Kualitas Kode pada Proyek Perangkat Lunak Mahasiswa',
                'description' => 'Menganalisis kualitas kode proyek mahasiswa menggunakan metrik maintainability dan code smell.',
                'quota' => 2,
                'status' => 'tersedia',
            ]),
            'lala_ml' => ThesisTopic::create([
                'lecturer_id' => $lecturers['lala']->id,
                'title' => 'Prediksi Risiko Dropout Mahasiswa Menggunakan Machine Learning',
                'description' => 'Membangun model prediksi dini mahasiswa berisiko dropout berdasarkan data akademik dan aktivitas pembelajaran.',
                'quota' => 2,
                'status' => 'tersedia',
            ]),
            'yudiw_nlp' => ThesisTopic::create([
                'lecturer_id' => $lecturers['yudi_w']->id,
                'title' => 'Klasifikasi Pertanyaan Akademik Menggunakan Model Bahasa Indonesia',
                'description' => 'Mengembangkan model klasifikasi intent pertanyaan akademik untuk mendukung layanan informasi prodi.',
                'quota' => 2,
                'status' => 'tersedia',
            ]),
            'eddy_net' => ThesisTopic::create([
                'lecturer_id' => $lecturers['eddy']->id,
                'title' => 'Monitoring Jaringan Laboratorium Berbasis SNMP dan Dashboard Web',
                'description' => 'Membangun sistem monitoring perangkat jaringan laboratorium secara real-time.',
                'quota' => 2,
                'status' => 'tersedia',
            ]),
            'nursalman_sec' => ThesisTopic::create([
                'lecturer_id' => $lecturers['nursalman']->id,
                'title' => 'Implementasi Kriptografi untuk Pengamanan Dokumen Akademik',
                'description' => 'Penerapan tanda tangan digital dan enkripsi untuk dokumen akademik.',
                'quota' => 2,
                'status' => 'tersedia',
            ]),
            'yaya_cv' => ThesisTopic::create([
                'lecturer_id' => $lecturers['yaya']->id,
                'title' => 'Deteksi Ekspresi Wajah untuk Evaluasi Engagement Pembelajaran',
                'description' => 'Menggunakan computer vision untuk mengestimasi engagement mahasiswa pada sesi pembelajaran daring.',
                'quota' => 2,
                'status' => 'tersedia',
            ]),
            'erlangga_vr' => ThesisTopic::create([
                'lecturer_id' => $lecturers['erlangga']->id,
                'title' => 'Media Pembelajaran Jaringan Komputer Berbasis Virtual Reality',
                'description' => 'Membangun simulasi VR untuk praktikum konsep jaringan komputer.',
                'quota' => 2,
                'status' => 'tersedia',
            ]),
            'didin_iot' => ThesisTopic::create([
                'lecturer_id' => $lecturers['didin']->id,
                'title' => 'Sistem Monitoring Kualitas Udara Kelas Berbasis IoT',
                'description' => 'Perancangan perangkat IoT untuk memantau kualitas udara dan kenyamanan ruang kelas.',
                'quota' => 2,
                'status' => 'tersedia',
            ]),
        ];
    }

    private function seedApplications(array $topics): void
    {
        $zahwan = User::where('nim', '2506630')->firstOrFail();
        $nadia = User::where('nim', '2506612')->firstOrFail();

        $applications = [
            [$topics['lala_ml'], $zahwan, 'disetujui', 'Tertarik meneliti prediksi risiko dropout menggunakan data nilai dan kehadiran.', 'Silakan siapkan proposal ringkas dan definisi variabel.'],
            [$topics['asep_si'], $zahwan, 'menunggu', 'Saya ingin membuat dashboard tata kelola SI/TI prodi dengan indikator untuk kebutuhan akreditasi.', null],
            [$topics['rosa_rpl'], $zahwan, 'ditolak', 'Ingin menganalisis kualitas kode proyek mahasiswa dengan SonarQube.', 'Topik perlu pembeda yang lebih spesifik, misalnya fokus pada satu mata kuliah/proyek.'],
            [$topics['yudiw_nlp'], $nadia, 'menunggu', 'Saya ingin membangun klasifikasi pertanyaan akademik untuk FAQ prodi.', null],
            [$topics['eddy_net'], $nadia, 'revisi', 'Saya berencana membuat dashboard monitoring jaringan lab berbasis SNMP.', 'Fokuskan dulu pada satu ruang lab dan jelaskan metrik pemantauan.'],
        ];

        foreach ($applications as [$topic, $student, $status, $summary, $note]) {
            TopicApplication::create([
                'topic_id' => $topic->id,
                'student_id' => $student->id,
                'proposal_summary' => $summary,
                'status' => $status,
                'lecturer_note' => $note,
            ]);
        }
    }

    private function seedNews(User $admin): void
    {
        $items = [
            [
                'title' => 'Tim Ilmu Komputer UPI Mempresentasikan Riset AI untuk Pendidikan',
                'content' => "Departemen Pendidikan Ilmu Komputer FPMIPA UPI mempresentasikan sejumlah riset kecerdasan artifisial yang berfokus pada pembelajaran adaptif, analitik pembelajaran, dan dukungan pengambilan keputusan akademik.\n\nKegiatan ini melibatkan kolaborasi dosen dan mahasiswa dari berbagai kelompok bidang keahlian. Hasil riset akan diintegrasikan ke dalam pengembangan media dan sistem pembelajaran berbasis data.",
                'category' => 'Riset',
                'published_at' => now()->subDays(5)->toDateString(),
            ],
            [
                'title' => 'Kolaborasi Riset IoT untuk Lingkungan Kampus Cerdas',
                'content' => "Kelompok bidang keahlian Multimedia dan Jaringan mengembangkan prototipe perangkat Internet of Things untuk memantau kualitas udara dan kenyamanan ruang kelas.\n\nProyek ini menjadi ruang praktik bagi mahasiswa sekaligus kontribusi riset departemen pada pengembangan kampus cerdas.",
                'category' => 'Riset',
                'published_at' => now()->subDays(12)->toDateString(),
            ],
            [
                'title' => 'Workshop Penulisan Publikasi Ilmiah untuk Mahasiswa Tingkat Akhir',
                'content' => "Departemen menyelenggarakan workshop penulisan publikasi ilmiah bagi mahasiswa tingkat akhir. Materi mencakup struktur artikel, etika publikasi, dan strategi memilih jurnal tujuan.\n\nKegiatan ini mendukung peningkatan luaran riset mahasiswa dan dosen.",
                'category' => 'Pengumuman',
                'published_at' => now()->subDays(20)->toDateString(),
            ],
        ];

        foreach ($items as $item) {
            ResearchNews::create([
                'author_id' => $admin->id,
                'title' => $item['title'],
                'content' => $item['content'],
                'category' => $item['category'],
                'published_at' => $item['published_at'],
            ]);
        }
    }

    private function seedBookmarks(array $lecturers): void
    {
        $zahwan = User::where('nim', '2506630')->firstOrFail();
        $nadia = User::where('nim', '2506612')->firstOrFail();

        $pairs = [
            [$zahwan, $lecturers['lala']],
            [$zahwan, $lecturers['yudi_w']],
            [$zahwan, $lecturers['rosa']],
            [$nadia, $lecturers['eddy']],
            [$nadia, $lecturers['munir']],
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
            ['rosa', 'success', '3 publikasi baru, 2 publikasi diperbarui', 3, 2, 2],
            ['yudi_w', 'success', '2 publikasi baru, 4 publikasi diperbarui', 2, 4, 5],
            ['lala', 'success', '1 publikasi baru, 3 publikasi diperbarui', 1, 3, 19],
            ['eddy', 'error', 'SINTA: koneksi timeout setelah 12 detik. Data cache lama dipertahankan.', 0, 0, 40],
            ['erlangga', 'success', '2 publikasi baru, 1 publikasi diperbarui', 2, 1, 54],
            ['munir', 'success', '4 publikasi baru, 1 publikasi diperbarui', 4, 1, 6],
            ['andini', 'error', 'SINTA: ID SINTA belum diisi.', 0, 0, 60],
            ['asep', 'success', '3 publikasi baru, 2 publikasi diperbarui', 3, 2, 41],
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
                'triggered_by' => $daysAgo > 10 ? 'Admin Prodi' : 'Dosen (sinkronisasi mandiri)',
            ]);
            $log->created_at = now()->subDays($daysAgo);
            $log->updated_at = now()->subDays($daysAgo);
            $log->save();
        }
    }
}
