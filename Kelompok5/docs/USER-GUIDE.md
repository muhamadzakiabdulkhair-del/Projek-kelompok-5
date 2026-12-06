# User Guide: VapeStore

Versi: 1.0.0 (versionCode 4), build EAS 99595e38, commit f4df4e3 (+ perubahan `penanda-usia.tsx`, di-commit di ce6e783)
Tanggal build APK: 6 Desember 2026 (EAS, profil preview, Expo SDK 58)
Tanggal dokumen: [isi sebelum dikumpulkan]
Kelompok: 5, Kelas B
Mata Kuliah: Pemrograman Mobile I
Dosen: Mohamad Firdaus, M.Kom
Universitas Islam Negeri Siber Syekh Nurjati Cirebon

Anggota:

1. Wahyu Ramdhani (2488010037)
2. Khajizatu Sidqiyah (2488010044)
3. Muhamad Zaki Abdul Khair (2488010053)
4. Faqih Huddin SM (2488010061)
5. Naula Alfiyatul Fauziyyah (2488010063)

> Panduan ini ditulis dari APK versi di atas. Bila versi aplikasi berubah, periksa kembali langkah dan screenshot. Semua screenshot diambil dari APK 1.0.0 di BlueStacks 5, bukan dari mockup. Screenshot Keranjang (10), halaman AI (17.2), Kelola Karyawan (18), dan Aksi akun (19) diambil dari APK versionCode 4.

## Daftar Isi

1. Pendahuluan
2. Panduan untuk Semua Pengguna
3. Panduan Pelanggan
4. Panduan Karyawan
5. Panduan Owner
6. Pertanyaan dan Masalah yang Sering Terjadi
7. FAQ
8. Batasan Versi Saat Ini
9. Changelog

---

# 1. Pendahuluan

VapeStore adalah aplikasi e-commerce mobile untuk produk vape. Aplikasi dibuat dengan React Native (Expo) dan TypeScript, dengan Supabase sebagai server (autentikasi, database, penyimpanan foto, dan notifikasi langsung).

**Penting dibaca lebih dulu:**

- Aplikasi ini adalah **simulasi untuk tugas kuliah**. Pembayaran belum terhubung ke penyedia pembayaran sungguhan.
- Produk vape hanya untuk pengguna **berusia 18 tahun ke atas**. Aplikasi meminta tanggal lahir saat mendaftar dan meminta persetujuan usia saat membuat pesanan.
- Dashboard penjualan dan Laporan milik owner saat ini masih memakai **data contoh**.

## 1.1 Cara mengakses dan memasang

- File APK: build EAS 99595e38 (versionCode 4, 6 Desember 2026, versi 1.0.0)
- Perangkat yang diuji: BlueStacks 5 (Android 11)
- Cara memasang:
  1. Unduh APK dari tautan yang dibagikan tim.
  2. Buka berkasnya. Bila diminta, izinkan pemasangan dari sumber tidak dikenal.
  3. Tekan **Pasang**, lalu buka aplikasi.
  4. Di BlueStacks, seret berkas APK ke jendela emulator, lalu buka aplikasinya.
- Izin saat pertama dibuka: [isi, mis. akses galeri saat memilih foto]
- Saat pertama dibuka: halaman login tampil dengan tab **Masuk** dan **Daftar**.
- Versi web: alamat situs dibagikan oleh tim pengembang.

## 1.2 Tiga peran pengguna

| Peran | Siapa | Menu bawah |
|---|---|---|
| Pelanggan | Pembeli | Beranda, Keranjang, Pesanan, Profil |
| Karyawan | Staf toko | Produk, Pesanan, Profil |
| Owner | Pemilik toko | Dashboard, Produk, Laporan, AI, Profil |

Peran ditentukan oleh akun, bukan oleh pengguna. Setelah login, aplikasi otomatis membawa pengguna ke halaman sesuai perannya. Halaman milik peran lain tidak dapat dibuka.

---

# 2. Panduan untuk Semua Pengguna

## 2.1 Mendaftar (khusus pelanggan)

**Tujuan:** membuat akun pelanggan. **Prasyarat:** email aktif dan umur minimal 18 tahun.

Akun karyawan dibuat oleh owner (lihat bagian 5.3). Pelanggan mendaftar sendiri:

1. Buka aplikasi, lalu pilih tab **Daftar** di halaman login.
2. Isi form:
   - **Nama lengkap**
   - **Email** (gunakan email aktif)
   - **Tanggal lahir** dengan format `DD/MM/YYYY`
   - **Kata sandi** (minimal 8 karakter)
   - **Konfirmasi kata sandi** (harus sama dengan kata sandi)
3. Tekan **Daftar**.
4. Buka email Anda, lalu klik tautan verifikasi dari VapeStore.
5. Kembali ke aplikasi, lalu masuk (bagian 2.2).

Pendaftaran ditolak bila ada kolom kosong, format email salah, kata sandi kurang dari 8 karakter, konfirmasi tidak cocok, atau umur di bawah 18 tahun. Jika gagal, lihat bagian 6.

Halaman login, tab Masuk

<img src="screenshot/01-login.png" alt="Halaman login, tab Masuk" width="300">

Form Pendaftaran

<img src="screenshot/02-daftar.png" alt="Form Pendaftaran" width="300">

Pesan penolakan karena umur di bawah 18 tahun

<img src="screenshot/03-tolak-umur.png" alt="Pesan penolakan karena umur di bawah 18 tahun" width="300">

## 2.2 Masuk

**Tujuan:** masuk ke aplikasi. **Prasyarat:** akun sudah terdaftar dan emailnya terverifikasi.

1. Pilih tab **Masuk**.
2. Isi **Email** dan **Kata sandi**, lalu tekan **Masuk**.
3. Atau tekan **Masuk dengan Google** lalu pilih akun Google Anda.

Akun baru lewat Google otomatis menjadi pelanggan. Jika gagal, lihat bagian 6.

## 2.3 Mengelola profil

**Tujuan:** mengubah data diri, foto, dan kata sandi. **Prasyarat:** sudah masuk.

Buka tab **Profil**. Menu yang tersedia:

| Menu | Fungsi |
|---|---|
| Edit Profil | Mengubah foto, **Nama Lengkap**, dan **Nomor Telepon (opsional)**, lalu tekan **Simpan** (atau **Batal**). Foto dapat dipilih dari galeri dan dapat dihapus. |
| Notifikasi | Melihat pemberitahuan (lihat bagian 2.4). |
| Tentang VapeStore | Informasi aplikasi. |
| Syarat & Ketentuan | Aturan pemakaian aplikasi. |
| Keluar | Mengakhiri sesi dan kembali ke halaman login. |

Menu Profil

<img src="screenshot/04-menu-profil.png" alt="Menu Profil" width="300">

Edit Profil

<img src="screenshot/05-edit-profil.png" alt="Edit Profil" width="300">

## 2.4 Notifikasi

**Tujuan:** melihat pemberitahuan pesanan dan stok. **Prasyarat:** sudah masuk.

Buka **Profil**, lalu pilih **Notifikasi**. Notifikasi muncul langsung tanpa perlu menyegarkan halaman. Jenis pemberitahuan yang ada: pesanan baru, perubahan status pesanan, dan stok menipis.

- **Tandai semua dibaca** menandai semua notifikasi sebagai sudah dibaca.
- Satu notifikasi dapat dihapus. Aplikasi akan meminta konfirmasi "Hapus notifikasi?".

Halaman Notifikasi

<img src="screenshot/06-notifikasi.png" alt="Halaman Notifikasi" width="300">

---

# 3. Panduan Pelanggan

## 3.1 Beranda dan mencari produk

**Tujuan:** mencari dan membuka produk. **Prasyarat:** sudah masuk sebagai pelanggan.

Tab **Beranda** menampilkan:

- Strip **18+** di bagian atas sebagai pengingat batas usia.
- **Kolom cari** untuk mencari produk, kategori, atau merek.
- **Kategori**: Semua, Pod, Mod, Liquid, Coil, dan Aksesori. Ketuk satu kategori untuk menyaring daftar.
- Banner, lalu daftar **Semua Produk** dan **Produk Pilihan**.

Ketuk satu produk untuk membuka halamannya. Di sana tampil detail, harga, dan stok, dan produk dapat ditambahkan ke keranjang. Setiap kali Anda membuka detail produk, aplikasi mencatatnya sebagai satu interaksi untuk fitur rekomendasi (bagian 3.2).

Beranda pelanggan

<img src="screenshot/07-beranda.png" alt="Beranda pelanggan" width="300">

Detail produk

<img src="screenshot/08-detail-produk.png" alt="Detail produk" width="300">

## 3.2 Rekomendasi untuk Kamu

**Tujuan:** melihat produk yang cocok untuk Anda. **Prasyarat:** masuk sebagai pelanggan, kategori **Semua**, kolom cari kosong.

Di Beranda, di bawah banner, aplikasi dapat menampilkan satu dari dua bagian:

| Bagian | Muncul bila | Keterangan |
|---|---|---|
| **Rekomendasi untuk Kamu** | Anda sudah punya riwayat (membuka produk, menambah ke keranjang, atau membeli) | Dihitung model dari riwayat Anda |
| **Produk Terpopuler** | Anda belum punya riwayat | Cadangan berisi produk yang paling diminati |

Bagian ini **hanya muncul bagi pelanggan yang sudah masuk**, saat kategori **Semua** dipilih dan kolom cari kosong. Pengunjung yang belum masuk tidak melihatnya.

Bagian rekomendasi di beranda

<img src="screenshot/09-rekomendasi.png" alt="Bagian rekomendasi di beranda" width="300">

## 3.3 Keranjang dan membuat pesanan

**Tujuan:** membuat pesanan. **Prasyarat:** ada produk di keranjang dan umur minimal 18 tahun.

1. Dari halaman produk, tambahkan produk ke keranjang.
2. Buka tab **Keranjang**. Ubah **jumlah** dengan tombol tambah dan kurang. Ikon tempat sampah menghapus produk dari keranjang.
3. Pilih **metode pembayaran**:
   - **Transfer Bank**
   - **QRIS**
   - **COD (Bayar di Tempat)**
4. Periksa **Ringkasan Belanja**: Subtotal, Ongkos Kirim, dan **Total Pembayaran**.
5. **Centang pernyataan usia** (Anda menyatakan berusia minimal 18 tahun). Tanpa centang ini, pesanan tidak dapat dibuat.
6. Tekan **Buat Pesanan**.

Tombol **Buat Pesanan** tidak aktif bila keranjang kosong atau pernyataan usia belum dicentang. Setelah pesanan dibuat, stok produk berkurang otomatis.

Pilihan metode pembayaran saat ini hanya dicatat pada pesanan. Pembayaran belum diproses oleh penyedia pembayaran.

Keranjang, metode pembayaran, dan pernyataan usia

<img src="screenshot/10-keranjang.png" alt="Keranjang, metode pembayaran, dan pernyataan usia" width="300">

## 3.4 Melihat pesanan

**Tujuan:** memantau status pesanan. **Prasyarat:** sudah pernah membuat pesanan.

Tab **Pesanan** menampilkan semua pesanan Anda beserta tanggal, metode pembayaran, dan total. Gunakan penyaring di atas daftar: **Semua**, **Menunggu Bayar**, **Diproses**, atau **Selesai**.

| Status | Arti |
|---|---|
| Menunggu Bayar | Pesanan sudah dibuat dan menunggu pembayaran. |
| Diproses | Toko sedang memproses pesanan. |
| Selesai | Pesanan sudah selesai. |

Pada pesanan berstatus **Menunggu Bayar**, tersedia tombol **Konfirmasi Pembayaran via WhatsApp** yang membuka WhatsApp ke toko. Setiap perubahan status akan sampai sebagai notifikasi.

Daftar pesanan pelanggan

<img src="screenshot/11-pesanan-pelanggan.png" alt="Daftar pesanan pelanggan" width="300">

---

# 4. Panduan Karyawan

Karyawan masuk dengan akun yang dibuat owner. Menu bawah: **Produk**, **Pesanan**, dan **Profil**.

## 4.1 Mengelola pesanan

**Tujuan:** memajukan status pesanan. **Prasyarat:** masuk sebagai karyawan, ada pesanan masuk.

1. Buka tab **Pesanan**. Semua pesanan toko ditampilkan, dan daftarnya dapat disaring menurut status.
2. Pada pesanan **Menunggu Bayar**, tekan **Proses** untuk mengubahnya menjadi **Diproses**.
3. Pada pesanan **Diproses**, tekan **Selesaikan** untuk mengubahnya menjadi **Selesai**.

Urutan status selalu maju satu tahap, dan pelanggan menerima notifikasi setiap kali status berubah (lihat bagian 2.4).

Pesanan di sisi karyawan

<img src="screenshot/12-pesanan-karyawan.png" alt="Pesanan di sisi karyawan" width="300">

## 4.2 Mengelola produk

**Tujuan:** menambah, mengubah, dan menonaktifkan produk. **Prasyarat:** masuk sebagai karyawan atau owner.

Buka tab **Produk** (**Kelola Produk**).

**Menambah produk**

1. Tekan **Tambah**.
2. Isi form:
   - **Nama produk** (contoh: Uwell Caliburn G2)
   - **Deskripsi singkat** (contoh: Pod System · Hitam)
   - Kategori
   - **Harga Jual (Rp)**
   - **Harga Beli (Rp)**
   - **Stok**
   - Foto produk, yang dipilih dari galeri
3. Simpan. Nama, harga, dan stok divalidasi, dan form menolak isian yang tidak wajar.

**Mengubah produk:** ketuk produk di daftar, ubah isinya, lalu simpan. **Batal** menutup form tanpa menyimpan.

**Menghapus produk:** produk yang dihapus sebenarnya **dinonaktifkan**. Datanya tetap ada di database, tetapi tidak lagi tampil di katalog pelanggan.

Daftar produk dapat dicari dan disaring menurut kategori.

Daftar Kelola Produk

<img src="screenshot/13-kelola-produk.png" alt="Daftar Kelola Produk" width="300">

Form tambah produk

<img src="screenshot/14-tambah-produk.png" alt="Form tambah produk" width="300">

---

# 5. Panduan Owner

Owner memiliki lima menu: **Dashboard**, **Produk**, **Laporan**, **AI**, dan **Profil**. Tab **Produk** bekerja sama seperti panduan di bagian 4.2.

## 5.1 Dashboard dan Laporan

**Tujuan:** melihat ringkasan toko. **Prasyarat:** masuk sebagai owner. Data masih contoh.

- **Dashboard** menampilkan ringkasan toko, termasuk statistik dan grafik penjualan, serta dua pintasan: **Kelola Karyawan** dan **Kelola Pelanggan**.
- **Laporan** menampilkan laporan penjualan.

**Catatan:** statistik, grafik, dan laporan penjualan saat ini memakai **data contoh**, belum data pesanan yang tersimpan. Daftar produk dan stoknya sudah diambil dari database.

Dashboard owner

<img src="screenshot/15-dashboard.png" alt="Dashboard owner" width="300">

Halaman Laporan

<img src="screenshot/16.1-laporan.png" alt="Halaman Laporan" width="300">
<img src="screenshot/16.2-laporan.png" alt="Halaman Laporan" width="300">

## 5.2 Halaman AI

**Tujuan:** memantau model rekomendasi. **Prasyarat:** masuk sebagai owner.

Tab **AI** menampilkan **Model AI: Rekomendasi Produk Personal**:

- Badge status: **Aktif** bila model sudah dilatih, atau **Belum Dilatih**.
- Jumlah interaksi yang dipakai, dan daftar produk populer.
- Keterangan sumber data. Bila tertulis **Data sintetis**, model masih dilatih dengan data buatan dan perlu dilatih ulang dengan data nyata.

Nilai evaluasi (P@5 dan R@5) pada halaman ini adalah ukuran awal. Dengan katalog yang kecil, kedua nilai itu bisa selalu sama untuk model apa pun, jadi jangan dibaca sebagai akurasi akhir.

Halaman AI owner

<img src="screenshot/17.1-tab-ai.png" alt="Halaman AI owner" width="300">
<img src="screenshot/17.2-tab-ai.png" alt="Halaman AI owner" width="300">

## 5.3 Mengelola karyawan dan pelanggan

**Tujuan:** membuat dan mengelola akun. **Prasyarat:** masuk sebagai owner.

Dari **Dashboard**, pilih **Kelola Karyawan** atau **Kelola Pelanggan**.

**Mendaftarkan karyawan baru**

1. Buka **Kelola Karyawan**, lalu tekan **Tambah Karyawan**.
2. Isi **Nama Lengkap**, **Email**, **Password Awal**, dan **Konfirmasi Password**.
3. Tekan **Daftarkan Karyawan**.
4. Berikan email dan password awal itu kepada karyawan yang bersangkutan.

**Mengelola akun yang ada** (karyawan maupun pelanggan): ketuk akunnya, lalu pilih:

| Aksi | Fungsi |
|---|---|
| **Edit Data** | Mengubah nama dan nomor telepon. |
| **Reset Password** | Membuat password baru, misalnya untuk pengguna yang lupa kata sandi. |
| **Nonaktifkan Akun** / **Aktifkan Akun** | Akun yang dinonaktifkan tidak dapat masuk. Data akun tidak dihapus. |

Pembuatan akun karyawan berjalan lewat fungsi di server (bukan di aplikasi), sehingga kunci rahasia tidak pernah ada di perangkat pengguna.

Kelola Karyawan

<img src="screenshot/18-kelola-karyawan.png" alt="Kelola Karyawan" width="300">

Aksi pada satu akun

<img src="screenshot/19-aksi-akun.png" alt="Aksi pada satu akun" width="300">

---

# 6. Pertanyaan dan Masalah yang Sering Terjadi

| Pesan atau masalah | Penyebab | Yang dilakukan |
|---|---|---|
| "Email belum diverifikasi" | Tautan verifikasi di email belum dibuka | Buka email, klik tautan verifikasi dari VapeStore, lalu masuk lagi. Periksa juga folder spam. |
| "Email atau kata sandi salah" | Email atau kata sandi tidak cocok | Periksa ejaan. Jika lupa kata sandi, hubungi owner untuk reset. |
| "Akun nonaktif. Hubungi owner." | Owner menonaktifkan akun Anda | Hubungi owner. |
| Pendaftaran ditolak karena umur | Umur di bawah 18 tahun | Aplikasi ini hanya untuk pengguna 18 tahun ke atas. |
| Tombol **Buat Pesanan** tidak bisa ditekan | Keranjang kosong, atau pernyataan usia belum dicentang | Tambahkan produk, lalu centang pernyataan usia. |
| Bagian rekomendasi tidak muncul | Belum masuk, kategori bukan **Semua**, atau kolom cari terisi | Masuk sebagai pelanggan, pilih **Semua**, kosongkan kolom cari. |
| Ikon tampil kosong di versi web | Berkas ikon belum termuat | Muat ulang halaman dengan **Ctrl + Shift + R**. Jika masih kosong, laporkan ke tim. |
| Lupa kata sandi | Aplikasi belum punya pemulihan mandiri | Hubungi owner (bagian 5.3, **Reset Password**). |
| Tombol **Konfirmasi Pembayaran via WhatsApp** tidak membuka WhatsApp | WhatsApp belum terpasang di perangkat | Pasang WhatsApp, lalu ketuk tombolnya lagi. [belum teruji, coba dulu di HP] |
| Produk tidak muncul di Beranda | Produk dinonaktifkan oleh staf, atau kategori yang dipilih bukan **Semua** | Pilih kategori **Semua**. Staf dapat memeriksa produknya di **Kelola Produk**. [belum teruji] |

---

# 7. FAQ

**Apakah aplikasi butuh internet?** Ya. Login, katalog, pesanan, dan notifikasi diambil dari server (Supabase). [isi: hasil uji saat offline]

**Siapa saja yang bisa memakai aplikasi?** Tiga peran: pelanggan (berbelanja), karyawan (mengelola pesanan dan produk), dan owner (dashboard, laporan, AI, kelola akun). Peran ditentukan oleh akun, bukan oleh pengguna.

**Di mana data saya disimpan?** Di Supabase (autentikasi dan database). Kata sandi tidak disimpan di perangkat.

**Bagaimana memperbarui aplikasi?** Pasang APK versi baru. Belum ada pembaruan otomatis.

**Apakah pembayarannya sungguhan?** Belum. Aplikasi ini simulasi untuk tugas kuliah.

---

# 8. Batasan Versi Saat Ini

- Aplikasi adalah simulasi untuk tugas kuliah. **Pembayaran belum terhubung ke penyedia pembayaran sungguhan.** Metode pembayaran hanya dicatat, dan konfirmasi dilakukan lewat WhatsApp.
- **Dashboard dan Laporan penjualan** masih memakai data contoh.
- **Pemulihan kata sandi** hanya lewat owner.
- Rekomendasi per pelanggan dihitung lewat skrip yang dijalankan tim, bukan otomatis pada setiap interaksi. Produk Terpopuler diperbarui oleh database.
- Pemeriksaan umur berdasarkan tanggal lahir dan pernyataan yang diisi pengguna sendiri, belum verifikasi identitas.

---

# 9. Changelog

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0.0 (versionCode 4) | 6 Des 2026 | Login dan daftar dengan validasi umur 18+, login Google, katalog, rekomendasi AI, keranjang, pesanan dengan konfirmasi WhatsApp, stok berkurang otomatis saat checkout, notifikasi langsung, kelola produk dan akun. |

> Setiap build baru wajib memeriksa ulang langkah, screenshot, dan changelog.