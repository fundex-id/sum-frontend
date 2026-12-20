#!/bin/sh
# Dijalankan otomatis oleh entrypoint image nginx (/docker-entrypoint.d/).
# Membuat env-config.js dari environment variable container.
# Gagal start (exit 1) bila ada variabel wajib yang kosong.
set -eu

VARS="VITE_API_BASE_URL VITE_S3_STORAGE_BASE_URL VITE_STORAGE_ACCESS_TOKEN_KEY VITE_STORAGE_REFRESH_TOKEN_KEY VITE_STORAGE_CURRENT_USER_KEY"
OUT="${ENV_CONFIG_OUT:-/tmp/env-config.js}"

missing=""
for v in $VARS; do
  eval "val=\${$v:-}"
  if [ -z "$val" ]; then
    missing="$missing $v"
  fi
done

if [ -n "$missing" ]; then
  echo "[env-config] ERROR: environment variable wajib belum diisi:$missing" >&2
  exit 1
fi

# Hilangkan CR/LF, lalu escape backslash dan tanda kutip ganda agar aman sebagai string JS
esc() {
  printf '%s' "$1" | tr -d '\r\n' | sed -e 's/\\/\\\\/g' -e 's/"/\\"/g'
}

{
  echo "window.__ENV__ = {"
  for v in $VARS; do
    eval "val=\${$v}"
    printf '  "%s": "%s",\n' "$v" "$(esc "$val")"
  done
  echo "};"
} > "$OUT"

echo "[env-config] $OUT dibuat (${VARS})"