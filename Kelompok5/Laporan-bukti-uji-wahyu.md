# Bukti Pengujian APK VapeStore: Bagian Wahyu Ramdhani

| Keterangan | Isi |
|---|---|
| Penguji | Wahyu Ramdhani (2488010037) |
| Build | APK profil preview, versionName 1.0.0 (versionCode 4), build ID 99595e38-a674-4e0a-b892-fea60bc59c34 |
| Perangkat | BlueStacks 5 (Android 11) di laptop. Bukan Expo Go |
| Waktu uji | [isi: tanggal dan jam uji] |
| Catatan data pribadi | Email, nama akun, dan ID akun penuh tidak ditulis. Screenshot harus disensor sebelum di-push |

Status yang dipakai: **Terbukti** (hasil sesuai klaim), **Sebagian** (ada bagian yang belum teruji), **Belum terbukti** (perlu uji ulang).

## Ringkasan

| No | Uji | Status | Screenshot |
|---|---|---|---|
| 1 | Stok berkurang | Terbukti | 01-stok-sebelum, 02-stok-sesudah |
| 2 | Notifikasi langsung | Sebagian | 03-notifikasi |
| 3 | RLS tabel lain | Terbukti (RLS aktif) | 04-rls |
| 4 | Login Google, akun baru | Terbukti | 05-google-profil |
| 5 | Pengalihan per peran | Belum terbukti (karyawan dan owner belum diuji) | 06-peran |
| 6 | Tiga kondisi rekomendasi | Sebagian | 07-populer, 08-tanpa-login |
| 7 | Izin saat pertama dibuka | Terbukti | 09-izin |
| 8 | Tanpa jaringan | Terbukti (ditemukan masalah) | 10-offline-dashboard, 11-offline-google, 12-offline-email |

---

## Uji 1: Stok berkurang

**Cara:** catat stok produk di Supabase (Table Editor, tabel `products`), pesan produk itu dari aplikasi, lalu refresh tabel.

| Produk | Metode | Jumlah | Stok sebelum | Stok sesudah | Selisih |
|---|---|---|---|---|---|
| Cartridge Smok (harga 40.000) | QRIS | 1 | 21 | 20 | -1 |
| Baterai Sony VTC6 18650 (harga 85.000) | QRIS | 1 | 9 | 8 | -1 |

**Hasil:** stok di tabel `products` turun tepat sesuai jumlah pesanan pada kedua produk.

**Batasan:** pesanan serentak tidak diuji, jadi sifat atomik fungsi `kurangi_stok_produk` hanya mengikuti rancangan SQL 007, bukan hasil uji.

**Bukti:**

![Stok sebelum pesanan](/screenshot/bukti-01-stok-sebelum.png)

![Stok sesudah pesanan](/screenshots/bukti-02-stok-sesudah.png)
![Stok sesudah pesanan](/screenshot/bukti-02-stok-sesudah2.png)

---

## Uji 2: Notifikasi langsung

**Cara:** masuk sebagai karyawan, ubah status pesanan menjadi Diproses, lalu lihat akun pelanggan tanpa menyegarkan halaman.

**Hasil:**
- Di dashboard karyawan muncul notifikasi pesanan, dan status pesanan berhasil diubah menjadi Diproses.
- Di akun pelanggan, status pesanan berubah menjadi Diproses tanpa menyegarkan halaman.
- Tombol centang ganda (tandai semua dibaca) membuat semua notifikasi berstatus terbaca (tanda merah hilang) tanpa menyegarkan halaman.

**Batasan:** uji dilakukan dengan bergantian akun di satu perangkat, bukan dua perangkat bersamaan. Teks notifikasi "status berubah" di sisi pelanggan belum dicatat: [isi: teks notifikasi bila sempat diuji ulang].

**Bukti:**

![Notifikasi dan status pesanan](screenshot/bukti-03-notifikasi.jpeg)

---

## Uji 3: RLS tabel lain

**Query:**

```sql
select tablename, rowsecurity from pg_tables where schemaname='public' order by tablename;
```

| Tabel | rowsecurity |
|---|---|
| interactions | true |
| notifications | true |
| orders | true |
| pemetaan_users | true |
| products | true |
| produk_populer | true |
| profiles | true |
| rekomendasi | true |

**Hasil:** RLS aktif pada 8 dari 8 tabel di skema `public`. Hasil ini hanya menunjukkan RLS aktif, bukan isi kebijakan tiap tabel. Kebijakan yang sudah diperiksa hanya `orders` (SQL 005) dan `notifications` (SQL 004).

**Bukti:**

![Hasil query pg_tables](screenshot/bukti-04-rls.png)

---

## Uji 4: Login Google, akun baru

**Cara:** masuk dengan akun Google yang belum pernah dipakai, lalu periksa tabel `profiles` di Supabase.

| Kolom | Nilai |
|---|---|
| peran | pelanggan |
| created_at | 2026-12-06 18:40:31 UTC (7 Des 2026 01:40 WIB) |
| email, nama, id | disensor |

**Hasil:** login Google dengan akun baru berhasil dan akun otomatis berperan `pelanggan`. Halaman pertama setelah masuk: [isi: nama halaman yang tampil].

**Bukti:**

![Baris akun baru di tabel profiles](screenshot/bukti-05-google-profil.jpeg)

---

## Uji 5: Pengalihan per peran

**Hasil:** yang diuji baru dua akun pelanggan (satu berriwayat, satu baru). Keduanya diarahkan ke halaman pelanggan. Pengalihan untuk karyawan dan owner serta penolakan halaman peran lain **belum diuji dan tidak diklaim**.

| Peran | Halaman pertama | Mencoba halaman peran lain |
|---|---|---|
| Pelanggan | [isi] | [isi] |
| Karyawan | [isi: belum diuji] | [isi] |
| Owner | [isi: belum diuji] | [isi] |

**Bukti:**

![Halaman pertama tiap peran](screenshot/bukti-06-peran.jpeg)

---

## Uji 6: Tiga kondisi rekomendasi

| Kondisi | Yang tampil | Status |
|---|---|---|
| Pelanggan berriwayat (3 kali pembelian, akun baru) | Produk Terpopuler | Rekomendasi untuk Kamu belum terbukti |
| Pelanggan baru (tanpa riwayat) | Produk Terpopuler | Sesuai rancangan |
| Tanpa login | Bagian rekomendasi tidak tampil | Sesuai rancangan |

**Penjelasan:** tabel `rekomendasi` diisi oleh skrip Python yang dijalankan manual (Bab 3.2). Akun yang baru dibuat belum ada di data latih, sehingga belum mendapat Rekomendasi untuk Kamu sebelum skrip dijalankan ulang. Ini bukan kerusakan aplikasi, tetapi bagian Rekomendasi untuk Kamu perlu diuji dengan akun yang ada di data latih: [isi: hasil uji ulang].

**Bukti:**

![Produk Terpopuler pada akun yang sudah masuk](screenshot/bukti-07-populer.jpeg)

![Beranda tanpa login, tanpa bagian rekomendasi](screenshot/bukti-08-tanpa-login.jpwg)

---

## Uji 7: Izin saat pertama dibuka

**Cara:** hapus aplikasi, pasang ulang APK versionCode 4, buka pertama kali.

**Hasil:** tidak ada izin yang diminta saat pertama dibuka (Android 11, BlueStacks 5).

**Bukti:**

![Layar pertama setelah instal bersih](screenshot/bukti-09-izin.png)

---

## Uji 8: Tanpa jaringan

**Cara:** matikan Wi-Fi di BlueStacks, buka aplikasi, coba login dan buka katalog.

| Yang dicoba | Yang tampil |
|---|---|
| Dashboard | Loading tanpa henti, tanpa pesan apa pun |
| Masuk dengan Google | Notifikasi merah "Login Google dibatalkan" |
| Masuk dengan email dan kata sandi | "Email atau kata sandi salah" |

**Temuan:** pesan untuk login email menyesatkan karena menyalahkan kredensial padahal penyebabnya tidak ada jaringan. Dashboard juga tidak punya batas waktu atau pesan kesalahan. Saran perbaikan: tampilkan "Tidak ada koneksi internet" dan beri batas waktu pemuatan.

**Bukti:**

![Dashboard memuat tanpa henti](screenshot/bukti-10-offline-dashboard.png)

![Login Google tanpa jaringan](screenshot/bukti-11-offline-google.png)

![Login email tanpa jaringan](screenshot/bukti-12-offline-email.png)

---

## Daftar periksa sebelum dikumpulkan

- [ ] Semua gambar di atas sudah disimpan di `docs/screenshot/` dengan nama persis seperti di berkas ini
- [ ] Email, nama akun Google, ID akun, dan data customer asli sudah disensor
- [ ] Semua tanda `[isi]` sudah diisi atau dihapus
- [ ] Uji 2 diuji ulang dengan dua perangkat (bila sempat)
- [ ] Uji 5 dilengkapi dengan akun karyawan dan owner
- [ ] Uji 6 dilengkapi dengan akun yang ada di data latih
- [ ] Berkas dikirim ke Zaki, bukan di-push sebelum screenshot disensor