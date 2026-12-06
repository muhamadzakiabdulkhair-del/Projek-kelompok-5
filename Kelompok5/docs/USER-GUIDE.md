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

Bila gagal:

- APK tidak bisa dipasang: izinkan pemasangan dari sumber tidak dikenal, lalu unduh ulang berkasnya dan coba lagi. [belum teruji]
- Di BlueStacks berkas tidak terpasang: seret ulang APK ke jendela emulator. [belum teruji]
- Aplikasi terpasang tetapi tidak terbuka: pastikan yang dipasang adalah APK build (profil preview), bukan Expo Go. [belum teruji]

Masalah lain: bagian 6.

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

Pendaftaran ditolak bila ada kolom kosong, format email salah, kata sandi kurang dari 8 karakter, konfirmasi tidak cocok, atau umur di bawah 18 tahun.

Bila gagal:

- Pesan "Kamu harus berusia minimal 18 tahun untuk mendaftar. (Usia kamu: N tahun)": aplikasi hanya untuk pengguna 18 tahun ke atas, jadi pendaftaran tidak bisa dilanjutkan.
- Kolom kosong, format email salah, kata sandi kurang dari 8 karakter, atau konfirmasi tidak cocok: perbaiki kolom yang menampilkan pesan kesalahan, lalu tekan **Daftar** lagi.
- Tidak bisa masuk setelah mendaftar: email belum diverifikasi. Buka email, klik tautan verifikasi, lalu masuk (bagian 2.2).

Pendaftaran dengan kolom kosong [isi: screenshot]

<img src="screenshot/gagal-01-daftar-kolom-kosong.png" alt="Pendaftaran dengan kolom kosong" width="300">

Masalah lain: bagian 6.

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

Akun baru lewat Google otomatis menjadi pelanggan.

Bila gagal:

- "Email atau kata sandi salah.": periksa ejaan email dan kata sandi. Pesan yang sama muncul bila email belum terdaftar.
- "Email belum diverifikasi. Cek kotak masuk email kamu.": buka email, klik tautan verifikasi dari VapeStore, periksa juga folder spam, lalu masuk lagi.
- "Akun nonaktif. Hubungi owner.": akun Anda dinonaktifkan. Hubungi owner.
- "Profil akun tidak ditemukan. Hubungi owner.": hubungi owner.
- Lupa kata sandi: hubungi owner untuk reset (bagian 5.3, **Reset Password**).
- Masuk dengan Google gagal dengan pesan yang berakhir "Hubungi pengembang": catat pesannya dan laporkan ke tim pengembang. [belum teruji]

Pesan "Email atau kata sandi salah." [isi: screenshot]

<img src="screenshot/gagal-02-login-salah.png" alt="Pesan email atau kata sandi salah" width="300">

Pesan "Email belum diverifikasi. Cek kotak masuk email kamu." [isi: screenshot]

<img src="screenshot/gagal-03-email-belum-diverifikasi.png" alt="Pesan email belum diverifikasi" width="300">

Pesan "Akun nonaktif. Hubungi owner." [isi: screenshot]

<img src="screenshot/gagal-04-akun-nonaktif.png" alt="Pesan akun nonaktif" width="300">

Masalah lain: bagian 6.

## 2.3 Mengelola profil

**Tujuan:** mengubah data diri, foto, dan kata sandi. **Prasyarat:** sudah masuk.

Buka tab **Profil**. Menu yang tersedia:

| Menu | Fungsi |
|---|---|
| Edit Profil | Mengubah foto, **Nama Lengkap**, dan **Nomor Telepon (opsional)**, lalu tekan **Simpan** (atau **Batal**). Foto dapat dipilih dari galeri dan dapat dihapus. |
| Ubah Kata Sandi | Mengganti kata sandi akun. Bila lupa kata sandi lama, hubungi owner untuk reset. [belum teruji] |
| Notifikasi | Melihat pemberitahuan (lihat bagian 2.4). |
| Tentang VapeStore | Informasi aplikasi. |
| Syarat & Ketentuan | Aturan pemakaian aplikasi. |
| Keluar | Mengakhiri sesi dan kembali ke halaman login. |

Bila gagal:

- Foto profil tidak tersimpan dengan pesan "Penyimpanan foto belum siap. Hubungi pengembang aplikasi.": penyimpanan foto di server belum siap. Hubungi tim pengembang.
- Lupa kata sandi lama saat memakai **Ubah Kata Sandi**: hubungi owner untuk mereset kata sandi akun.

Layar Ubah Kata Sandi dengan keterangan lupa kata sandi lama [isi: screenshot]

<img src="screenshot/gagal-05-ubah-sandi-lupa.png" alt="Layar Ubah Kata Sandi" width="300">

Masalah lain: bagian 6.

Menu Profil

<img src="screenshot/04-menu-profil.png" alt="Menu Profil" width="300">

Edit Profil

<img src="screenshot/05-edit-profil.png" alt="Edit Profil" width="300">

## 2.4 Notifikasi

**Tujuan:** melihat pemberitahuan pesanan dan stok. **Prasyarat:** sudah masuk.

Buka **Profil**, lalu pilih **Notifikasi**. Notifikasi muncul langsung tanpa perlu menyegarkan halaman. Jenis pemberitahuan yang ada: pesanan baru, perubahan status pesanan, dan stok menipis.

- **Tandai semua dibaca** menandai semua notifikasi sebagai sudah dibaca.
- Satu notifikasi dapat dihapus. Aplikasi akan meminta konfirmasi "Hapus notifikasi?".

Bila gagal:

- Muncul pesan "Gagal menghapus": notifikasi belum terhapus. Periksa koneksi internet, lalu coba lagi.
- Muncul pesan "Terjadi kesalahan.": periksa koneksi internet, lalu buka ulang halaman Notifikasi. [belum teruji]

Masalah lain: bagian 6.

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

Bila gagal:

- Produk tidak muncul: pilih kategori **Semua** dan kosongkan kolom cari. Produk yang dinonaktifkan staf tidak tampil di katalog.
- Muncul pesan "Produk ini mungkin sudah dihapus atau tidak aktif.": produk itu sudah dinonaktifkan. Kembali ke Beranda dan pilih produk lain.

Pesan "Produk ini mungkin sudah dihapus atau tidak aktif." [isi: screenshot]

<img src="screenshot/gagal-06-produk-tidak-aktif.png" alt="Pesan produk tidak aktif" width="300">

Masalah lain: bagian 6.

Beranda pelanggan

<img src="screenshot/07-beranda.png" alt="Beranda pelanggan" width="300">

Detail produk

<img src="screenshot/08-detail-produk.png" alt="Detail produk" width="300">

## 3.2 Rekomendasi untuk Kamu

**Tujuan:** melihat produk yang cocok untuk Anda. **Prasyarat:** masuk sebagai pelanggan.

1. Buka tab **Beranda**.
2. Pilih kategori **Semua** dan pastikan kolom cari kosong.
3. Lihat bagian di bawah banner.

Yang terlihat: di bawah banner, aplikasi menampilkan satu dari dua bagian:

| Bagian | Muncul bila | Keterangan |
|---|---|---|
| **Rekomendasi untuk Kamu** | Anda sudah punya riwayat (membuka produk, menambah ke keranjang, atau membeli) | Dihitung model dari riwayat Anda |
| **Produk Terpopuler** | Anda belum punya riwayat | Cadangan berisi produk yang paling diminati |

Bagian ini **hanya muncul bagi pelanggan yang sudah masuk**, saat kategori **Semua** dipilih dan kolom cari kosong. Pengunjung yang belum masuk tidak melihatnya.

Rekomendasi tidak langsung berubah setelah Anda membuka produk, karena dihitung lewat skrip yang dijalankan tim (lihat bagian 8).

Bila gagal:

- Bagian rekomendasi tidak tampil: pastikan sudah masuk sebagai pelanggan, kategori **Semua** dipilih, dan kolom cari kosong.
- Yang tampil **Produk Terpopuler**, bukan **Rekomendasi untuk Kamu**: Anda belum punya riwayat. Rekomendasi pribadi baru muncul setelah ada riwayat dan tim menjalankan skripnya (bagian 8).

Bagian Produk Terpopuler pada pelanggan yang belum punya riwayat [isi: screenshot]

<img src="screenshot/gagal-07-produk-terpopuler.png" alt="Bagian Produk Terpopuler" width="300">

Masalah lain: bagian 6.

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

Bila gagal:

- Tombol **Buat Pesanan** tidak aktif: tambahkan produk ke keranjang dan centang pernyataan usia.
- Muncul pesan "Terjadi kesalahan." atau pesan lain dari server saat membuat pesanan: periksa koneksi internet, lalu tekan **Buat Pesanan** lagi. Cek dulu di tab **Pesanan** apakah pesanan sudah terbentuk supaya tidak ada pesanan ganda. [belum teruji]

Tombol Buat Pesanan tidak aktif sebelum pernyataan usia dicentang [isi: screenshot]

<img src="screenshot/gagal-08-buat-pesanan-nonaktif.png" alt="Tombol Buat Pesanan tidak aktif" width="300"> 

Masalah lain: bagian 6.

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

Pada pesanan **Transfer Bank** atau **QRIS** yang berstatus **Menunggu Bayar**, tampil juga info cara bayar. Info ini tidak tampil untuk pesanan Tunai (COD).

Pada pesanan berstatus **Menunggu Bayar**, tersedia tombol **Konfirmasi Pembayaran via WhatsApp** yang membuka WhatsApp ke toko. Setiap perubahan status akan sampai sebagai notifikasi.

Bila gagal:

- Tombol **Konfirmasi Pembayaran via WhatsApp** tidak membuka WhatsApp: pasang WhatsApp di perangkat, lalu ketuk tombolnya lagi. [belum teruji]
- Pesanan tidak terlihat: periksa penyaring status yang sedang aktif, lalu pilih **Semua**. [belum teruji]
- Muncul pesan "Terjadi kesalahan.": periksa koneksi internet, lalu buka ulang tab **Pesanan**. [belum teruji]

Masalah lain: bagian 6.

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

Bila gagal:

- Status tidak berubah atau muncul pesan "Terjadi kesalahan.": tunggu prosesnya selesai dan jangan ketuk dua kali. Periksa koneksi internet, lalu coba lagi. [belum teruji]
- Pesanan tidak terlihat: periksa penyaring status yang sedang aktif.

Masalah lain: bagian 6.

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

**Menonaktifkan produk:** ketuk **Nonaktifkan** pada produk, lalu konfirmasi dengan **Nonaktifkan** pada dialog "Nonaktifkan [nama produk]? Produk tidak akan tampil di katalog pelanggan." Produk tidak dihapus: datanya tetap ada di database dan statusnya tampil **Nonaktif**. Untuk menampilkannya lagi, ketuk **Aktifkan**. [belum teruji]

Daftar produk dapat dicari dan disaring menurut kategori.

Bila gagal:

- Form tidak mau disimpan: periksa nama, harga, dan stok. Isian yang tidak wajar ditolak.
- Produk tidak tampil di katalog pelanggan: periksa statusnya di **Kelola Produk**. Produk berstatus **Nonaktif** tidak tampil. Ketuk **Aktifkan** untuk menampilkannya lagi. [belum teruji]

Produk berstatus Nonaktif di Kelola Produk [isi: screenshot]

<img src="screenshot/gagal-09-produk-nonaktif.png" alt="Produk berstatus Nonaktif" width="300"> 

Masalah lain: bagian 6.

Daftar Kelola Produk

<img src="screenshot/13-kelola-produk.png" alt="Daftar Kelola Produk" width="300">

Form tambah produk

<img src="screenshot/14-tambah-produk.png" alt="Form tambah produk" width="300">

---

# 5. Panduan Owner

Owner memiliki lima menu: **Dashboard**, **Produk**, **Laporan**, **AI**, dan **Profil**. Tab **Produk** bekerja sama seperti panduan di bagian 4.2.

## 5.1 Dashboard dan Laporan

**Tujuan:** melihat ringkasan toko. **Prasyarat:** masuk sebagai owner. Data masih contoh.

1. Ketuk tab **Dashboard**.
2. Lihat ringkasan toko, termasuk statistik dan grafik penjualan. Di sana ada dua pintasan: **Kelola Karyawan** dan **Kelola Pelanggan**.
3. Ketuk tab **Laporan** untuk melihat laporan penjualan.

**Catatan:** statistik, grafik, dan laporan penjualan saat ini memakai **data contoh**, belum data pesanan yang tersimpan. Daftar produk dan stoknya sudah diambil dari database.

Bila gagal:

- Statistik, grafik, atau laporan tidak sesuai pesanan yang Anda buat: itu bukan kesalahan, karena Dashboard dan Laporan masih memakai data contoh (bagian 8). Jangan dibaca sebagai hasil penjualan.

Masalah lain: bagian 6.

Dashboard owner

<img src="screenshot/15-dashboard.png" alt="Dashboard owner" width="300">

Halaman Laporan

<img src="screenshot/16.1-laporan.png" alt="Halaman Laporan" width="300">
<img src="screenshot/16.2-laporan.png" alt="Halaman Laporan" width="300">

## 5.2 Halaman AI

**Tujuan:** memantau model rekomendasi. **Prasyarat:** masuk sebagai owner.

1. Ketuk tab **AI**.
2. Baca judul **Model AI: Rekomendasi Produk Personal** dan badge status: **Aktif** bila model sudah dilatih, atau **Belum Dilatih**.
3. Lihat jumlah interaksi yang dipakai dan daftar produk populer.
4. Baca keterangan sumber data. Bila tertulis **Data sintetis**, model masih dilatih dengan data buatan dan perlu dilatih ulang dengan data nyata.
5. Baca nilai evaluasi (P@5 dan R@5) sebagai ukuran awal saja. Dengan katalog yang kecil, kedua nilai itu bisa selalu sama untuk model apa pun, jadi jangan dibaca sebagai akurasi akhir.

Bila gagal:

- Badge **Belum Dilatih**: model belum dilatih. Minta tim menjalankan pelatihannya.
- Keterangan **Data sintetis**: model masih memakai data buatan, jadi hasilnya bukan akurasi sungguhan.

Masalah lain: bagian 6.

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

**Mengelola pelanggan**

1. Dari **Dashboard**, ketuk **Kelola Pelanggan**.
2. Ketuk salah satu akun pelanggan.
3. Pilih aksi: **Edit Data**, **Reset Password**, atau **Nonaktifkan Akun** / **Aktifkan Akun**. [belum teruji di APK]

Bila gagal:

- Muncul pesan "Fungsi ... belum tersedia di server. Hubungi pengembang." atau "Fungsi server tidak dapat dijalankan. Hubungi pengembang.": fungsi server belum aktif. Hubungi tim pengembang.
- Akun tidak bisa masuk setelah dinonaktifkan: itu memang perilakunya. Ketuk akunnya, lalu pilih **Aktifkan Akun**.

Keterangan pada akun yang sedang nonaktif [isi: screenshot]

<img src="screenshot/gagal-10-akun-nonaktif-sheet.png" alt="Keterangan akun nonaktif" width="300">

Masalah lain: bagian 6.

Kelola Karyawan

<img src="screenshot/18-kelola-karyawan.png" alt="Kelola Karyawan" width="300">

Aksi pada satu akun

<img src="screenshot/19-aksi-akun.png" alt="Aksi pada satu akun" width="300">

---

# 6. Pertanyaan dan Masalah yang Sering Terjadi

| Pesan atau masalah | Penyebab | Yang dilakukan |
|---|---|---|
| "Email belum diverifikasi. Cek kotak masuk email kamu." | Tautan verifikasi di email belum dibuka | Buka email, klik tautan verifikasi dari VapeStore, lalu masuk lagi. Periksa juga folder spam. |
| "Email atau kata sandi salah." | Email atau kata sandi tidak cocok, atau email belum terdaftar (pesannya sengaja dibuat umum) | Periksa ejaan. Jika lupa kata sandi, hubungi owner untuk reset. |
| "Akun nonaktif. Hubungi owner." | Owner menonaktifkan akun Anda | Hubungi owner. |
| Pendaftaran ditolak: "Kamu harus berusia minimal 18 tahun untuk mendaftar. (Usia kamu: N tahun)" | Umur di bawah 18 tahun | Aplikasi ini hanya untuk pengguna 18 tahun ke atas. |
| Tombol **Buat Pesanan** tidak bisa ditekan | Keranjang kosong, atau pernyataan usia belum dicentang | Tambahkan produk, lalu centang pernyataan usia. |
| Bagian rekomendasi tidak muncul | Belum masuk, kategori bukan **Semua**, atau kolom cari terisi | Masuk sebagai pelanggan, pilih **Semua**, kosongkan kolom cari. |
| Ikon tampil kosong di versi web | Berkas ikon belum termuat | Muat ulang halaman dengan **Ctrl + Shift + R**. Jika masih kosong, laporkan ke tim. |
| Lupa kata sandi | Aplikasi belum punya pemulihan mandiri | Hubungi owner (bagian 5.3, **Reset Password**). |
| Tombol **Konfirmasi Pembayaran via WhatsApp** tidak membuka WhatsApp | WhatsApp belum terpasang di perangkat | Pasang WhatsApp, lalu ketuk tombolnya lagi. [belum teruji, coba dulu di HP] |
| Produk tidak muncul di Beranda, atau muncul pesan "Produk ini mungkin sudah dihapus atau tidak aktif." | Produk dinonaktifkan oleh staf, atau kategori yang dipilih bukan **Semua** | Pilih kategori **Semua**. Staf dapat memeriksa produknya di **Kelola Produk**. [belum teruji] |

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
