BAHAN 1 - Repo + HEAD
- Folder: C:\Naula\Projek-kelompok-5\Kelompok5
- Branch: laporan-pertemuan-11/naula
- HEAD: ce6e783 (2026-12-06 14:32)
- Catatan: HEAD beda dari modul (1f84af6a, 12 Nov) -> nama layar
  diperiksa ulang di Langkah 2
- Catatan: perubahan penanda-usia.tsx sudah di-commit di ce6e783

BAHAN 2 - APK terbaru
- Build ID: 99595e38-a674-4e0a-b892-fea60bc59c34
- Tanggal build: 6 Des 2026 (mulai 13:14, selesai 13:30)
- Profil: preview (distribution internal), status finished
- versionName: 1.0.0 (versionCode 4), cocok dengan app.json
- Commit tercatat EAS: f4df4e3. Kode yang dikemas sudah termasuk
  perubahan penanda-usia.tsx (terakhir diedit 13:03, sebelum build
  mulai 13:14; baru di-commit di ce6e783 pukul 14:32). Selisih
  f4df4e3..ce6e783 selain itu hanya docs/screenshot.
- APK: https://expo.dev/artifacts/eas/bjfglPLXB6-ENy9YAJv1DmpxhB4d8t8Jo53AkpuxZe0.apk
- Terinstal di: BlueStacks 5 (Android 11), di laptop

BAHAN 3 - metrics.json
- Lokasi: C:\Naula\Projek-kelompok-5\Kelompok5\assets\ai\metrics.json
- precision@5: 0.40, recall@5: 1.0
- n_test_users: 20, n_users: 22, n_items: 5
- data_source: k5_recommender\data.csv (70 interaksi, terverifikasi
  22 user + 5 item, cocok dengan metrics.json)
- Asal data: akun uji
- Boleh dipakai di laporan: TIDAK sebagai hasil kinerja model (data dari
  akun uji). Boleh disebut hanya sebagai keterbatasan: evaluasi belum
  memakai data pengguna nyata, dan recall@5 = 1.0 karena item hanya 5.
- Catatan: recall@5 = 1.0 karena item hanya 5 (top-5 = semua item),
  bukan klaim kualitas model. Tidak ada baseline.

BAHAN 4 - Data (Supabase)
- Tabel: orders (kolom id, customer, items, total, method, status,
  created_at, user_id)
- Jumlah pesanan: 47 (INV-1026 s.d. INV-1072, tanpa celah)
- Jumlah hari transaksi: 9 (2026-11-08 s.d. 2026-12-06)
- Customer berbeda: 17 nama
- Pesanan per menu (jumlah pesanan yang memuat menu / total unit):
  Hotcig R99 9/10, Keychan Tutup Botol Liquid 7/7, Electrical Mod 5/6,
  Kapas Cotton Bacon 5/5, Cartridge Pod Pengganti Caliburn 4/4,
  Baterai Sony VTC6 18650 2/2, Charger Baterai 2 Slot 2/2,
  Voopoo Vmate Infinity 1/1, Oxva Xlim Go 1/1,
  Liquid Naked 100 Strawberry 1/2, Baterai Samsung 30Q 18650 1/1
- Menu uji (bukan produk katalog): "Test tanpa fto" 10/11, "cek231" 9/17,
  "Coba" 7/10, "Coba-cobaa" 3/3 -> 29 dari 67 kemunculan menu (41 unit)
- Status data: CAMPURAN. Transaksi dari pemakaian aplikasi oleh anggota
  kelompok/penguji (simulasi tugas kuliah, BUKAN penjualan sungguhan);
  sebagian pesanan memakai produk uji; sebagian akun kemungkinan akun uji.
- Boleh dipakai di laporan: sebagai data hasil uji aplikasi, dengan
  status campuran ditulis apa adanya; jangan diklaim data penjualan real.
- Catatan: dashboard dan laporan penjualan masih data contoh (belum
  terhubung ke tabel orders). Nama customer disensor di laporan dan
  screenshot.

BAHAN 5 - Screenshot mentah
- Lokasi: C:\Naula\Projek-kelompok-5\Kelompok5\docs\screenshot\
  (21 gambar utama + 9 gambar kegagalan gagal-01 s.d. gagal-07,
  termasuk gagal-06.1 s.d. gagal-06.3)
- 01-09, 11-17.1 (17 gambar), diambil 6 Des 11:51-12:58 dari APK
  [isi: versionCode 3 (f1b8ca62) / lain] di BlueStacks 5 (Android 11).
  Sebelum build versionCode 4; satu-satunya selisih kode ke versionCode 4
  adalah disclaimer Keranjang (checkbox), yang tidak muncul di gambar ini.
- 10, 17.2, 18, 19 (4 gambar), diambil 6 Des 13:49-13:56 dari APK
  versionCode 4 (99595e38) di BlueStacks 5.
- gagal-01 s.d. gagal-07 (9 gambar): APK versionCode 4 di BlueStacks 5.
- Gambar bermuatan data pribadi: [isi nomor gambar / tidak ada]
- Gambar yang menampilkan menu uji: [isi nomor gambar / tidak ada]
- Tindak lanjut: konfirmasi APK yang terpasang untuk 01-09 dan 11-17.1;
  sensor data pribadi sebelum git push; putuskan penanganan menu uji.
  (Selesai: versi APK di header user guide, bagian Keranjang di
  USER-GUIDE.md sudah sesuai checkbox.)

BAHAN 6 - Daftar akun demo
- Peran tersedia: pelanggan, karyawan, owner
- Akun demo disiapkan untuk: ketiga peran (satu akun per peran), supaya
  semua layar di user guide bisa diikuti: owner (Dashboard, Produk,
  Laporan, AI, Kelola Karyawan/Pelanggan), karyawan (Produk, Pesanan,
  Profil), pelanggan (Beranda, Keranjang, Pesanan, Rekomendasi)
- Cara masuk: [isi: Google khusus demo / email + password]
- Kredensial diserahkan lewat: pesan pribadi ke dosen, tidak ditulis di
  repo, README, user guide, laporan, atau skrip video
- Sudah diuji di APK versionCode 4 (BlueStacks): ya, per peran
- Catatan: password dan alamat email lengkap TIDAK ditulis di dokumen
  mana pun

BAHAN 7 - Izin nama/merek
- Nama aplikasi: VapeStore (app.json, layar login, NAMA_TOKO), generik
- Nama toko/institusi asli: tidak ada. Izin nama: tidak diperlukan
- Nomor WhatsApp toko di pesanan.tsx: milik anggota kelompok yang
  menyetujui. Tidak ditulis di dokumen; disensor di video/screenshot.
- Merek produk di katalog: merek pihak ketiga; aplikasi dinyatakan
  simulasi tugas kuliah, tanpa penjualan atau pembayaran sungguhan

BAHAN 8 - README
- Lokasi: README.md di root repo (Projek-kelompok-5)
- README lama (versi UTS) berisi password akun demo (owner dan karyawan).
  Sudah dihapus dari README baru. Password yang sempat ada di repo
  dianggap bocor: [isi: sudah diganti di Supabase / akun tidak ada]
- README baru memuat: deskripsi, tautan USER-GUIDE.md, cara menjalankan,
  cara build, fitur, akun demo (tanpa password), anggota.
- Masih [isi]: tautan video, variabel .env, tautan modul P12, bagian Naula.

CENTANG LANGKAH 0
- [x] HEAD repo dicatat dan cocok (ce6e783; beda dari modul, nama layar
  diperiksa ulang di Langkah 2).
- [x] APK yang terinstal adalah build terbaru (versionCode 4, 6 Des,
  selesai 13:30). Gambar 01-09 dan 11-17.1 masih menunggu pengecekan
  versi APK di Bahan 5.
- [x] metrics.json sudah dibaca (precision@5 = 0.40, recall@5 = 1.0,
  n_test_users = 20). Datanya dari akun uji, tidak ada baseline.
- [x] Jumlah hari data transaksi diketahui: 9 hari (8 Nov s.d. 6 Des),
  dari query langsung ke Supabase. Status campuran, bukan data real.
- [ ] Tidak ada password di dokumen mana pun: catatan bahan bersih,
  README lama TIDAK bersih (berisi password demo). Centang setelah
  README baru dipakai dan password lama ditangani.