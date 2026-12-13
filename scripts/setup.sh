#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# Scholara — setup idempoten: dependensi, environment, database, dan cache.
# Aman dijalankan berulang kali.
# ---------------------------------------------------------------------------
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR="$ROOT_DIR/react-app"
API_DIR="$APP_DIR/laravel"

log() { printf '\033[1;35m[scholara]\033[0m %s\n' "$*"; }
fail() { printf '\033[1;31m[scholara]\033[0m %s\n' "$*" >&2; exit 1; }

require_cmd() {
  command -v "$1" >/dev/null 2>&1 || fail "Perintah '$1' tidak ditemukan. Pasang $2 terlebih dahulu."
}

log "Memeriksa kebutuhan sistem…"
require_cmd php "PHP 8.2+"
require_cmd composer "Composer"
require_cmd node "Node.js 20+"
require_cmd npm "npm"
require_cmd mysql "MySQL/MariaDB client"

PHP_VERSION="$(php -r 'echo PHP_VERSION_ID;')"
[[ "$PHP_VERSION" -ge 80200 ]] || fail "PHP minimal 8.2. Versi saat ini: $(php -r 'echo PHP_VERSION;')"

# --- Dependensi frontend ----------------------------------------------------
if [[ ! -d "$APP_DIR/node_modules" ]]; then
  log "Memasang dependensi frontend (npm install)…"
  (cd "$APP_DIR" && npm install)
else
  log "Dependensi frontend sudah tersedia."
fi

# --- Dependensi backend -----------------------------------------------------
if [[ ! -f "$API_DIR/vendor/autoload.php" ]]; then
  log "Memasang dependensi backend (composer install)…"
  (cd "$API_DIR" && composer install --no-interaction --prefer-dist)
else
  log "Dependensi backend sudah tersedia."
fi

# --- Environment Laravel ----------------------------------------------------
if [[ ! -f "$API_DIR/.env" ]]; then
  log "Membuat .env dari .env.example…"
  cp "$API_DIR/.env.example" "$API_DIR/.env"
fi

if ! grep -qE '^APP_KEY=base64:.+' "$API_DIR/.env"; then
  log "Membuat application key…"
  (cd "$API_DIR" && php artisan key:generate --force)
fi

mkdir -p \
  "$API_DIR/storage/app/public" \
  "$API_DIR/storage/framework/cache/data" \
  "$API_DIR/storage/framework/sessions" \
  "$API_DIR/storage/framework/views" \
  "$API_DIR/storage/logs" \
  "$API_DIR/bootstrap/cache"
chmod -R ug+rwX "$API_DIR/storage" "$API_DIR/bootstrap/cache" 2>/dev/null || true

# --- Database ---------------------------------------------------------------
DUMP_FILE="$ROOT_DIR/database/scholara.sql"
if [[ -f "$DUMP_FILE" ]]; then
  log "Mengimpor database dari dump bawaan…"
  bash "$ROOT_DIR/scripts/import-db.sh"
  log "Menjalankan migrasi yang belum diterapkan…"
  (cd "$API_DIR" && php artisan migrate --force)
else
  log "Dump tidak ditemukan — membuat database baru dari migration + seeder…"
  (cd "$API_DIR" && php artisan migrate:fresh --seed --force)
fi

log "Membersihkan cache konfigurasi…"
(cd "$API_DIR" && php artisan config:clear >/dev/null)

log "Setup selesai."
log "Frontend : http://localhost:5173"
log "API      : http://localhost:8000/api"
log "Akun demo (password 123456): admin@scholara.test · budi@scholara.test · zahwan@scholara.test"
