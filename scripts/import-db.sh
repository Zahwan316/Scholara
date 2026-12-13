#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# Scholara — impor database MySQL dari dump lokal.
#
# Pemakaian:
#   bash scripts/import-db.sh
#
# Override lewat environment variable bila konfigurasi lokal berbeda:
#   DB_NAME=scholara DB_USER=scholara DB_PASSWORD=rahasia \
#   MYSQL_ADMIN_USER=root MYSQL_ADMIN_PASSWORD=rahasia \
#   bash scripts/import-db.sh
# ---------------------------------------------------------------------------
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DUMP_FILE="${DUMP_FILE:-$ROOT_DIR/database/scholara.sql}"

DB_HOST="${DB_HOST:-127.0.0.1}"
DB_PORT="${DB_PORT:-3306}"
DB_NAME="${DB_NAME:-scholara}"
DB_USER="${DB_USER:-scholara}"
DB_PASSWORD="${DB_PASSWORD:-scholara_secret}"

MYSQL_ADMIN_USER="${MYSQL_ADMIN_USER:-root}"
MYSQL_ADMIN_PASSWORD="${MYSQL_ADMIN_PASSWORD:-}"
MYSQL_ADMIN_HOST="${MYSQL_ADMIN_HOST:-localhost}"
MYSQL_ADMIN_PORT="${MYSQL_ADMIN_PORT:-$DB_PORT}"

log() { printf '\033[1;35m[scholara]\033[0m %s\n' "$*"; }
fail() { printf '\033[1;31m[scholara]\033[0m %s\n' "$*" >&2; exit 1; }

if command -v mariadb >/dev/null 2>&1; then
  MYSQL_BIN="$(command -v mariadb)"
else
  command -v mysql >/dev/null 2>&1 || fail "Klien 'mysql' tidak ditemukan. Pasang MySQL/MariaDB client terlebih dahulu."
  MYSQL_BIN="$(command -v mysql)"
fi
[[ -f "$DUMP_FILE" ]] || fail "Dump database tidak ditemukan: $DUMP_FILE"

# MariaDB memakai --skip-ssl, MySQL 8 memakai --ssl-mode=DISABLED.
SSL_ARGS=()
if "$MYSQL_BIN" --version 2>/dev/null | grep -qi mariadb; then
  SSL_ARGS+=(--skip-ssl)
else
  SSL_ARGS+=(--ssl-mode=DISABLED)
fi

# Hindari peringatan "password on command line".
export MYSQL_PWD="$MYSQL_ADMIN_PASSWORD"

sql_escape() {
  printf '%s' "$1" | sed "s/'/''/g"
}

log "Menyiapkan database '${DB_NAME}' dan pengguna '${DB_USER}'…"
"$MYSQL_BIN" \
  --host="$MYSQL_ADMIN_HOST" \
  --port="$MYSQL_ADMIN_PORT" \
  --user="$MYSQL_ADMIN_USER" \
  "${SSL_ARGS[@]}" <<SQL
CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS '$(sql_escape "$DB_USER")'@'localhost' IDENTIFIED BY '$(sql_escape "$DB_PASSWORD")';
CREATE USER IF NOT EXISTS '$(sql_escape "$DB_USER")'@'127.0.0.1' IDENTIFIED BY '$(sql_escape "$DB_PASSWORD")';
ALTER USER '$(sql_escape "$DB_USER")'@'localhost' IDENTIFIED BY '$(sql_escape "$DB_PASSWORD")';
ALTER USER '$(sql_escape "$DB_USER")'@'127.0.0.1' IDENTIFIED BY '$(sql_escape "$DB_PASSWORD")';
GRANT ALL PRIVILEGES ON \`${DB_NAME}\`.* TO '$(sql_escape "$DB_USER")'@'localhost';
GRANT ALL PRIVILEGES ON \`${DB_NAME}\`.* TO '$(sql_escape "$DB_USER")'@'127.0.0.1';
FLUSH PRIVILEGES;
SQL

log "Mengimpor dump $(basename "$DUMP_FILE")…"
export MYSQL_PWD="$DB_PASSWORD"
"$MYSQL_BIN" \
  --host="$DB_HOST" \
  --port="$DB_PORT" \
  --user="$DB_USER" \
  "${SSL_ARGS[@]}" \
  "$DB_NAME" < "$DUMP_FILE"

TABLE_COUNT="$("$MYSQL_BIN" \
  --host="$DB_HOST" \
  --port="$DB_PORT" \
  --user="$DB_USER" \
  "${SSL_ARGS[@]}" \
  --batch --skip-column-names \
  -e "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = '${DB_NAME}';")"

USER_COUNT="$("$MYSQL_BIN" \
  --host="$DB_HOST" \
  --port="$DB_PORT" \
  --user="$DB_USER" \
  "${SSL_ARGS[@]}" \
  --batch --skip-column-names \
  -e "SELECT COUNT(*) FROM \`${DB_NAME}\`.users;" 2>/dev/null || echo '0')"

unset MYSQL_PWD

log "Selesai: ${TABLE_COUNT} tabel, ${USER_COUNT} akun pengguna siap digunakan."
log "Akun demo — admin@scholara.test · dosen: budi@scholara.test · mahasiswa: zahwan@scholara.test"
log "Semua password akun demo: 123456"
