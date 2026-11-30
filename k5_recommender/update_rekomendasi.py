#!/usr/bin/env python3
"""
update_rekomendasi.py — Satu script untuk semua langkah update rekomendasi.

Cara pakai:
    python k5_recommender/update_rekomendasi.py

Yang dilakukan otomatis:
    1. Ambil data interaksi terbaru dari Supabase → data.csv
    2. Latih ulang model (train.py)
    3. Buat SQL rekomendasi (buat_rekomendasi.py)
    4. Jalankan SQL ke Supabase langsung (tidak perlu copy-paste)
    5. Salin metrics.json ke assets/ai/

Syarat:
    pip install tensorflow numpy requests
"""
import csv
import json
import os
import subprocess
import sys
import urllib.request
import urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
ENV_PATH = os.path.join(ROOT, "Kelompok5", ".env")
METRICS_SRC = os.path.join(HERE, "metrics.json")
METRICS_DST = os.path.join(ROOT, "Kelompok5", "assets", "ai", "metrics.json")
DATA_CSV = os.path.join(HERE, "data.csv")
SQL_PATH = os.path.join(HERE, "rekomendasi.sql")

# ── Baca .env ────────────────────────────────────────────────────────────────
env = {}
if os.path.exists(ENV_PATH):
    with open(ENV_PATH, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if "=" in line and not line.startswith("#"):
                k, _, v = line.partition("=")
                env[k.strip()] = v.strip()

SUPABASE_URL = env.get("EXPO_PUBLIC_SUPABASE_URL", "").strip()
SUPABASE_KEY = env.get("EXPO_PUBLIC_SUPABASE_ANON_KEY", "").strip()
# Untuk menjalankan SQL butuh service_role key (bukan anon key).
# Isi SUPABASE_SERVICE_KEY di .env jika ingin SQL dijalankan otomatis.
SERVICE_KEY = env.get("SUPABASE_SERVICE_KEY", "").strip()

if not SUPABASE_URL or not SUPABASE_KEY:
    sys.exit("[error] SUPABASE_URL / ANON_KEY tidak ditemukan di .env")

HEADERS_ANON = {
    "apikey": SUPABASE_KEY,
    "Authorization": f"Bearer {SUPABASE_KEY}",
}

def fetch_json(endpoint: str, headers: dict) -> list:
    url = SUPABASE_URL.rstrip("/") + endpoint
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=15) as r:
        return json.loads(r.read())

def step(n: int, label: str):
    print(f"\n{'='*50}")
    print(f"  Langkah {n}: {label}")
    print(f"{'='*50}")

# ── Langkah 1: Ambil interaksi dari Supabase ─────────────────────────────────
step(1, "Ambil data interaksi dari Supabase")
try:
    rows = fetch_json(
        "/rest/v1/interactions?select=user_id,item_id&order=created_at.asc&limit=10000",
        HEADERS_ANON,
    )
    print(f"[ok] {len(rows)} interaksi ditemukan")
except Exception as e:
    print(f"[warn] Gagal ambil dari Supabase: {e}")
    rows = []

if len(rows) < 30:
    print(f"[warn] Hanya {len(rows)} interaksi — butuh minimal 30.")
    print("       Menggunakan data.csv yang sudah ada (jika ada).")
    if not os.path.exists(DATA_CSV):
        sys.exit("[error] data.csv tidak ada dan interaksi kurang dari 30. Hentikan.")
    print(f"[ok]   Lanjut dengan data.csv lama.")
else:
    # Tulis ke data.csv
    with open(DATA_CSV, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["user_id", "item_id"])
        w.writeheader()
        w.writerows([{"user_id": r["user_id"], "item_id": r["item_id"]} for r in rows])
    print(f"[ok] data.csv diperbarui: {len(rows)} baris")

# ── Langkah 2: Latih model ───────────────────────────────────────────────────
step(2, "Latih ulang model AI")
result = subprocess.run(
    [sys.executable, os.path.join(HERE, "train.py"), "--data", DATA_CSV],
    cwd=ROOT,
)
if result.returncode != 0:
    sys.exit("[error] train.py gagal. Hentikan.")

# ── Langkah 3: Buat SQL rekomendasi ─────────────────────────────────────────
step(3, "Buat SQL rekomendasi")
result = subprocess.run(
    [sys.executable, os.path.join(HERE, "buat_rekomendasi.py"), "--data", DATA_CSV],
    cwd=ROOT,
)
if result.returncode != 0:
    sys.exit("[error] buat_rekomendasi.py gagal. Hentikan.")

# ── Langkah 4: Jalankan SQL ke Supabase ─────────────────────────────────────
step(4, "Jalankan SQL ke Supabase")
if SERVICE_KEY:
    sql_content = open(SQL_PATH, encoding="utf-8").read()
    # Hapus komentar dan jalankan via REST API rpc
    try:
        url = SUPABASE_URL.rstrip("/") + "/rest/v1/rpc/exec_sql"
        data = json.dumps({"query": sql_content}).encode()
        req = urllib.request.Request(
            url,
            data=data,
            headers={
                "apikey": SERVICE_KEY,
                "Authorization": f"Bearer {SERVICE_KEY}",
                "Content-Type": "application/json",
            },
        )
        with urllib.request.urlopen(req, timeout=30) as r:
            print(f"[ok] SQL berhasil dijalankan via API")
    except Exception as e:
        print(f"[warn] Gagal jalankan SQL via API: {e}")
        print(f"[info] Jalankan manual: buka rekomendasi.sql di Supabase SQL Editor")
else:
    print("[info] SUPABASE_SERVICE_KEY tidak ada di .env")
    print(f"[info] Jalankan manual: buka {SQL_PATH} di Supabase SQL Editor → Run")

# ── Langkah 5: Salin metrics.json ───────────────────────────────────────────
step(5, "Salin metrics.json ke app")
import shutil
shutil.copy2(METRICS_SRC, METRICS_DST)
print(f"[ok] metrics.json disalin ke assets/ai/")

# Tampilkan metrik
with open(METRICS_SRC, encoding="utf-8") as f:
    m = json.load(f)
print(f"\n{'='*50}")
print(f"  HASIL MODEL")
print(f"{'='*50}")
print(f"  Precision@5 : {m.get('precision@5', 0)*100:.1f}%")
print(f"  Recall@5    : {m.get('recall@5', 0)*100:.1f}%")
print(f"  User dilatih: {m.get('n_users', 0)}")
print(f"  Item dikenal: {m.get('n_items', 0)}")
print(f"  Sumber data : {m.get('data_source', '-')}")
print(f"{'='*50}")
print(f"\n[selesai] Rekomendasi sudah diperbarui!")
if not SERVICE_KEY:
    print(f"[aksi]   Jalankan rekomendasi.sql di Supabase SQL Editor, lalu upload ulang dist ke Netlify.")
