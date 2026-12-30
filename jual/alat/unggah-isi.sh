#!/usr/bin/env bash
# Unggah isi aplikasi (hasil buat-paket.py) ke bucket privat Supabase "konten".
# Pemakaian:
#   SUPABASE_URL=https://xxxx.supabase.co SUPABASE_SECRET_KEY=... \
#     bash jual/alat/unggah-isi.sh <folder-keluaran-isi>
# SUPABASE_SECRET_KEY = "secret key" (sb_secret_...) atau service_role key.
# RAHASIA: simpan sebagai secret (GitHub Secrets / env), jangan di-commit.
set -euo pipefail
DIR=${1:?folder isi}
: "${SUPABASE_URL:?isi SUPABASE_URL}" "${SUPABASE_SECRET_KEY:?isi SUPABASE_SECRET_KEY}"
V=$(cat "$DIR/versi.txt")
P="$DIR/paket-$V.json.gz"
[ -f "$P" ] || { echo "tidak ada $P"; exit 1; }

up() { # $1 berkas lokal, $2 nama di bucket, $3 content-type, $4 cache-control detik
  curl -fsS -X POST "$SUPABASE_URL/storage/v1/object/konten/$2" \
    -H "apikey: $SUPABASE_SECRET_KEY" -H "Authorization: Bearer $SUPABASE_SECRET_KEY" \
    -H "x-upsert: true" -H "Content-Type: $3" -H "cache-control: max-age=$4" \
    --data-binary "@$1" >/dev/null
  echo "terunggah: $2"
}
# paket dulu (nama unik per versi, boleh di-cache lama), baru versi.txt
up "$P" "paket-$V.json.gz" application/octet-stream 31536000
up "$DIR/versi.txt" versi.txt text/plain 0
echo "Selesai. Pembeli menerima isi versi $V saat membuka aplikasi sambil online."
