#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# Scholara — jalankan semuanya dengan satu perintah.
#
#   ./autorun.sh
#
# Skrip ini akan:
#   1. memeriksa PHP, Composer, Node.js, npm, dan klien MySQL;
#   2. memasang dependensi frontend & backend bila belum ada;
#   3. membuat .env Laravel dan application key;
#   4. membuat database MySQL lalu mengimpor database/scholara.sql;
#   5. menjalankan Laravel API (127.0.0.1:8000) dan Vite (localhost:5173).
#
# Override kredensial MySQL bila berbeda, contoh:
#   MYSQL_ADMIN_PASSWORD=rahasia DB_PASSWORD=rahasia ./autorun.sh
# ---------------------------------------------------------------------------
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

cat <<'BANNER'

  ┌──────────────────────────────────────────────────────────────┐
  │  Scholara — Portal Profil Akademik & Riset Ilmu Komputer     │
  │  React + Laravel 11 API + MySQL                              │
  └──────────────────────────────────────────────────────────────┘

BANNER

bash "$ROOT_DIR/scripts/setup.sh"

echo
printf '\033[1;35m[scholara]\033[0m Menjalankan API Laravel dan Vite…\n'
printf '\033[1;35m[scholara]\033[0m Buka \033[1;36mhttp://localhost:5173\033[0m — tekan Ctrl+C untuk berhenti.\n\n'

cd "$ROOT_DIR/react-app"
exec npm run dev
