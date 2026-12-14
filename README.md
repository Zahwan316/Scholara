# Scholara (cs.upi.edu)

Portal profil akademik, publikasi ilmiah, penelitian, dan topik skripsi dosen Departemen Pendidikan Ilmu Komputer FPMIPA UPI.

## Teknologi

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui
- **Backend:** Laravel 11 REST API (Sanctum) di `react-app/laravel`
- **Database:** MySQL 8 / MariaDB
- **Sinkronisasi:** SINTA (`sinta.kemdiktisaintek.go.id`) dan Google Scholar / OpenAlex dengan cache database lokal

## Menjalankan Proyek

Prasyarat: **PHP 8.2+**, **Composer**, **Node.js 20+**, **npm**, dan **MySQL/MariaDB**.

```bash
./autorun.sh
```

Skrip `autorun.sh` memeriksa dependensi, memasang paket npm dan Composer jika belum ada, menyiapkan `.env` Laravel, mengimpor `database/scholara.sql` ke MySQL, lalu menjalankan Laravel API di `http://127.0.0.1:8000` dan Vite di `http://localhost:5173`.

Jika kredensial admin MySQL berbeda dari default (`root` tanpa password via socket):

```bash
MYSQL_ADMIN_USER=root MYSQL_ADMIN_PASSWORD=password_db \
DB_PASSWORD=password_baru ./autorun.sh
```

### Menjalankan Manual

```bash
# 1. Impor database
bash scripts/import-db.sh

# 2. Jalankan backend dan frontend
cd react-app
npm install
composer --working-dir=laravel install
npm run dev
```

Vite mem-proxy `/api` dan `/storage` ke `http://127.0.0.1:8000`.

### Kredensial Database Default

| Pengaturan | Nilai |
| --- | --- |
| Host / Port | `127.0.0.1` / `3306` |
| Database | `scholara` |
| User | `scholara` |
| Password | `scholara_secret` |

## Sinkronisasi SINTA & Google Scholar

Halaman publik selalu membaca data dari database lokal agar pemuatan tetap cepat. Sinkronisasi dijalankan dari panel Admin, area Dosen, atau lewat CLI:

```bash
cd react-app/laravel
php artisan scholara:sync-all --only-missing
```

Pengaturan di `react-app/laravel/.env`:
- `SYNC_MODE=http` (default): mengambil skor SINTA, tabel sitasi, h-index, dan daftar publikasi langsung dari `sinta.kemdiktisaintek.go.id` serta tab Google Scholar (atau OpenAlex API jika dosen belum memiliki ID SINTA, dan SerpAPI jika `SERPAPI_KEY` diisi).
- `SYNC_MODE=demo`: menggunakan generator data lokal tanpa koneksi eksternal.

Jika sumber eksternal gagal diakses, data cache lama di database tetap dipertahankan dan catatan kegagalan disimpan ke `sync_logs`.

## Peran Pengguna

- **Publik:** ringkasan data departemen, direktori dosen dengan filter KBK dan tahun publikasi, profil dosen, daftar publikasi, katalog topik skripsi, dan berita departemen.
- **Mahasiswa:** mencari topik skripsi, mengajukan minat bimbingan, memantau status pengajuan, dan menyimpan dosen rujukan.
- **Dosen:** mengelola profil & ID akademik (NIDN, SINTA, Scopus, Google Scholar, ORCID), publikasi, penelitian/abdimas, topik skripsi, meninjau pengajuan mahasiswa, dan menjalankan sinkronisasi.
- **Admin:** mengelola pengguna, data dosen, KBK, publikasi, penelitian, berita, sinkronisasi massal, serta ekspor laporan akreditasi CSV.

## Struktur Direktori

```text
.
├── autorun.sh                 # Setup otomatis dan menjalankan API + frontend
├── database/scholara.sql      # Skema dan data awal MySQL
├── scripts/
│   ├── import-db.sh           # Impor database MySQL
│   └── setup.sh               # Setup dependensi dan environment
├── react-app/
│   ├── public/                # Aset statis (favicon.svg, user.svg, og-preview.svg)
│   ├── src/pages/public/      # Halaman publik dan login
│   ├── src/pages/admin/       # Halaman admin departemen
│   ├── src/pages/dosen/       # Halaman dosen
│   ├── src/pages/mahasiswa/   # Halaman mahasiswa
│   ├── src/components/        # Komponen layout, UI, dan brand
│   └── laravel/               # REST API Laravel 11
└── design_system_ui_ux_specification_new.md
```

## Pemeriksaan Build

```bash
cd react-app
npm run build

cd laravel
php artisan migrate:status
```

## Pemecahan Masalah

- **Port 8000 sudah dipakai:** hentikan proses yang menggunakan port 8000, atau jalankan `php artisan serve --port=8001` dan sesuaikan target proxy di `react-app/vite.config.ts`.
- **Akses MySQL ditolak:** pastikan `MYSQL_ADMIN_USER` dan `MYSQL_ADMIN_PASSWORD` sesuai dengan konfigurasi lokal, atau buat database `scholara` secara manual lalu impor `database/scholara.sql`.
- **Driver `pdo_mysql` tidak ditemukan:** aktifkan ekstensi `pdo_mysql` pada instalasi PHP Anda.
