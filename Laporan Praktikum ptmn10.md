# Laporan Praktikum Pertemuan 11

## Anggota Kelompok

1. Wahyu Ramdhani (2488010037)
2. Khajizatu Sidqiyah (2488010044)
3. Muhamad Zaki Abdul Khair (2488010053)
4. Faqih Huddin SM (2488010061)
5. Naula Alfiyatul Fauziyyah (2488010063)

# Sistem Rekomendasi Produk dengan TensorFlow Lite

## Studi Kasus: Vapestore

## Ringkasan Implementasi

Fitur AI Vapestore merekomendasikan produk kepada pelanggan dari riwayat interaksinya (membuka detail, menambah ke keranjang, membeli). Alurnya:

1. Aplikasi mencatat setiap interaksi pelanggan ke tabel `interactions` di Supabase (`view`, `cart`, `beli`).
2. Data latih disiapkan sebagai `k5_recommender/data.csv` dengan kolom `user_id,item_id`.
3. `train.py` melatih model: embedding pengguna dan embedding produk (masing-masing 16 dimensi), dihubungkan dengan dot product dan sigmoid. Tiap interaksi positif dipasangkan dengan 3 produk negatif, dilatih 20 epoch. Hasilnya `model.tflite` dan `metrics.json`.
4. `buat_rekomendasi.py` memuat `model.tflite`, memberi skor ke semua produk untuk tiap pengguna, lalu mengambil 5 produk teratas yang belum pernah dilihat atau dibeli. Hasilnya berkas `rekomendasi.sql`.
5. `rekomendasi.sql` dijalankan di Supabase SQL Editor untuk mengisi tabel `rekomendasi` dan `produk_populer`. Tabel `pemetaan_user` memetakan kode pengguna di CSV ke `user_id` akun.
6. Aplikasi membaca hasilnya. Beranda pelanggan menampilkan **Rekomendasi untuk Kamu** (atau **Produk Terpopuler** bila belum ada rekomendasi), dan halaman **AI** milik owner menampilkan status model.

| Komponen | Berkas |
|---|---|
| Pencatatan interaksi | `Kelompok5/src/services/interactionService.ts` |
| Pelatihan model | `k5_recommender/train.py` |
| Pembuat rekomendasi | `k5_recommender/buat_rekomendasi.py` |
| Hasil untuk Supabase | `k5_recommender/rekomendasi.sql` |
| Pengambil rekomendasi di aplikasi | `Kelompok5/src/services/rekomendasiService.ts` |
| Tampilan beranda | `Kelompok5/src/components/rekomendasi-section.tsx` |
| Halaman status model (owner) | `Kelompok5/src/app/admin/rekomendasi.tsx` |

Metode awal berbasis SQL (item-based collaborative filtering, fungsi `hitung_rekomendasi()`) juga masih tersimpan di Supabase.

## Catatan tentang Data Latih

`k5_recommender/data.csv` pada pengujian ini **dibuat oleh `buat_data_sintetis.py`**, yaitu interaksi acak untuk 22 akun dan 5 produk yang ada di Supabase. Data real dari aplikasi baru 49 interaksi dari 6 pelanggan (27 November 2026), jauh di bawah target dosen (500 interaksi dari 50 pelanggan).

Akibatnya, nilai **P@5 = 40%** dan **R@5 = 100%** pada `metrics.json` **bukan ukuran akurasi**. Dengan hanya 5 produk dan K = 5, lima produk teratas selalu mencakup seluruh katalog, sehingga dua produk yang ditahan pada pengujian selalu "ditemukan" (P@5 = 2/5 dan R@5 = 2/2) untuk model apa pun. Model akan dilatih ulang memakai data real, dengan katalog yang lebih besar, sebelum nilai evaluasinya dipakai.

# Hasil Uji Coba End-to-End

## Pencatatan interaksi

### 1. Pelanggan membuka detail produk (aksi `view` tercatat)

Hasil yang diharapkan: setelah detail produk dibuka, muncul baris baru di tabel `interactions` dengan aksi `view`.

![Pelanggan membuka detail produk](hasil_tes_ai/hasil_1.gif)

### 2. Pelanggan menambahkan produk ke keranjang (aksi `cart` tercatat)

Hasil yang diharapkan: produk masuk keranjang dan muncul baris baru dengan aksi `cart`.

![Pelanggan menambahkan produk ke keranjang](hasil_tes_ai/hasil_2.gif)

### 3. Pelanggan membuat pesanan, pesanan muncul di halaman Pesanan (aksi `beli` tercatat)

Hasil yang diharapkan: pesanan berhasil, tampil di halaman Pesanan, dan muncul baris dengan aksi `beli` untuk tiap produk dalam pesanan.

![Pelanggan membuat pesanan](hasil_tes_ai/hasil_3.gif)

### 4. Isi tabel `interactions` di Supabase setelah ketiga aksi

Kueri: `select aksi, count(*), count(distinct user_id) from public.interactions group by aksi order by aksi;`

![Isi tabel interactions](hasil_tes_ai/hasil_4.png)

## Pelatihan model dan pembuatan rekomendasi

### 5. Melatih model dengan `train.py`

Perintah: `python k5_recommender/train.py --data k5_recommender/data.csv`. Hasil yang diharapkan: baris `[data]`, `[eval]`, dan `[ok] tersimpan: model.tflite, metrics.json`.

![Hasil train.py di terminal](hasil_tes_ai/hasil_5.png)

### 6. Membuat rekomendasi dengan `buat_rekomendasi.py`

Perintah: `python k5_recommender/buat_rekomendasi.py --data k5_recommender/data.csv`. Hasil yang diharapkan: baris `[rekomendasi]` dan `[ok] tersimpan: ...rekomendasi.sql`.

![Hasil buat_rekomendasi.py di terminal](hasil_tes_ai/hasil_6.png)

### 7. Menjalankan `rekomendasi.sql` di Supabase SQL Editor

Hasil yang diharapkan: `Success. No rows returned`, tanpa pesan error.

![Menjalankan rekomendasi.sql](hasil_tes_ai/hasil_7.png)

### 8. Jumlah baris tabel `rekomendasi`, `produk_populer`, dan `pemetaan_user`

Kueri: `select (select count(*) from public.rekomendasi) as rekomendasi, (select count(*) from public.produk_populer) as populer, (select count(*) from public.pemetaan_user) as pemetaan;`

![Jumlah baris tabel hasil](hasil_tes_ai/hasil_8.png)

## Tampilan di aplikasi

### 9. Pelanggan yang punya riwayat: muncul "Rekomendasi untuk Kamu"

Hasil yang diharapkan: di beranda, tepat di bawah banner, muncul bagian **Rekomendasi untuk Kamu** dengan keterangan "Dihitung model dari riwayatmu".

![Rekomendasi untuk Kamu](hasil_tes_ai/hasil_9.gif)

### 10. Pelanggan baru tanpa riwayat: muncul "Produk Terpopuler"

Hasil yang diharapkan: bagian **Produk Terpopuler** dengan keterangan "Belum ada riwayat untukmu".

![Produk Terpopuler](hasil_tes_ai/hasil_10.gif)

### 11. Pengunjung yang belum login: bagian rekomendasi tidak tampil

Hasil yang diharapkan: beranda hanya menampilkan banner, **Semua Produk**, dan **Produk Pilihan**.

![Beranda pengunjung](hasil_tes_ai/hasil_11.gif)

### 12. Owner membuka halaman AI: status model dan statistik

Hasil yang diharapkan: badge **Aktif**, nilai P@5 dan R@5, jumlah interaksi, jumlah pengguna yang direkomendasikan, dan daftar produk populer. Nilai metrik pada gambar ini berasal dari data sintetis (lihat Catatan tentang Data Latih).

![Halaman AI owner](hasil_tes_ai/hasil_12.gif)

### 13. Penanda usia 18+ di beranda dan disclaimer di keranjang

Hasil yang diharapkan: strip **18+** di beranda, dan kotak disclaimer tepat di atas tombol **Buat Pesanan**.

![Penanda usia 18+](hasil_tes_ai/hasil_13.gif)

## Keamanan akses data

### 14. Aturan akses tabel hasil rekomendasi

Kueri: `select tablename, policyname, cmd, qual from pg_policies where schemaname = 'public' and tablename in ('interactions', 'rekomendasi', 'produk_populer');`

Hasil yang diharapkan: `interactions` hanya INSERT, `rekomendasi` hanya SELECT milik sendiri (`user_id = auth.uid()`), `produk_populer` SELECT untuk pelanggan yang login.

![Aturan akses tabel](hasil_tes_ai/hasil_14.png)