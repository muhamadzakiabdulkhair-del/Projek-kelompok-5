# Skrip Video Presentasi: VapeStore

**Kelompok 5 · Pemrograman Mobile I · Kelas B**

Versi aplikasi: 1.0.0 (versionCode 4)
Tanggal build APK: 6 Desember 2026
Commit: f4df4e3 (4 Desember 2026), ditambah perubahan `penanda-usia.tsx` yang saat build belum di-commit (di-commit di ce6e783)
Durasi: 10 menit (versi ringkas 5 menit ada di bagian D)
Perangkat rekam: BlueStacks 5 (Android 11) di laptop
Perekam layar: https://drive.google.com/file/d/1jAsu-eoxex9uhrkh5ay6XRRepnnexf3V/view?usp=sharing
Nama file video: video-demo-vapestore-v1.0.0.mp4

Skrip ini disusun dari commit f4df4e3 (4 Desember 2026) ditambah perubahan `penanda-usia.tsx` (di-commit di ce6e783), APK 1.0.0 versionCode 4 (build EAS 99595e38, dibuild 6 Desember 2026). Batas usia di aplikasi **18 tahun**. **Urutan adegan sama dengan urutan user guide** (lihat "Bagian guide" di tiap adegan), supaya penonton bisa mengikuti panduan sambil menonton. Narasi tetap jujur tentang bagian yang masih data contoh, supaya tidak ada klaim yang tidak bisa dibuktikan saat ditanya dosen.

## A. Cek sebelum merekam (jangan dilewati)

| # | Cek | Kenapa penting |
|---|---|---|
| 1 | **Batas umur.** Daftar dengan tanggal lahir yang membuat umur 17 tahun. Harus **ditolak**. Umur 18 tahun harus diterima. | `login.tsx` (commit f4df4e3) menolak umur di bawah 18, sesuai narasi. Di keranjang ada kotak pernyataan usia, pastikan tulisannya juga menyebut 18 (bukan 21). |
| 2 | **Data AI.** Buka tab AI sebagai owner dan baca label sumber data. Ucapkan "data primer" di adegan 10 **hanya jika label menampilkan Data real**, dan jumlah interaksinya sama dengan isi tabel `interactions`. | Jika model belum dilatih ulang dari data primer (masih `data.csv` dari pembangkit data sintetis), jangan ucapkan "data primer". Pakai kalimat alternatif di adegan 10. |
| 3 | **Rekomendasi terisi.** Login sebagai pelanggan yang punya riwayat, buka Beranda. Harus muncul "Rekomendasi untuk Kamu". Login juga sebagai pelanggan baru. Harus muncul "Produk Terpopuler". | Dua tampilan ini adalah inti demo AI. |
| 4 | **Ikon tampil.** Pastikan ikon di APK tidak kosong. | Ikon kosong membuat video terlihat rusak. |
| 5 | **Login Google.** Coba satu kali sampai berhasil masuk sebelum merekam. | Adegan 1 menunjukkan login Google sampai masuk, bukan hanya tombolnya. |
| 6 | **APK benar.** Di EAS, build 6 Des (ID 99595e38) harus menunjukkan commit f4df4e3 dan versi 1.0.0 (versionCode 4). Unduh dan simpan file APK sekarang karena tautannya hanya hidup 13 hari. | Bukti bahwa video direkam dari build yang sama dengan guide. |

**Persiapan akun** (buat sebelum merekam, semua sudah terverifikasi email; tulis nama peran saja, jangan password):

| Akun | Kegunaan |
|---|---|
| Owner | Dashboard, laporan, kelola akun, tab AI |
| Karyawan | Pesanan dan kelola produk |
| Pelanggan A | Punya riwayat interaksi (untuk demo rekomendasi) |
| Pelanggan B | Baru, tanpa riwayat (untuk demo Produk Terpopuler) |
| Akun Google | Demo login Google |

**Persiapan teknis:** rekam dari **APK 1.0.0 (versionCode 4) yang terpasang di perangkat**, bukan dari browser atau Expo Go, supaya perilaku rilis yang terlihat. Resolusi 1080p, tutup notifikasi lain, sembunyikan berkas `.env` dan kunci apa pun dari layar, siapkan 4 slide (judul, arsitektur, alur AI, penutup).

## B. Pembagian pembicara (usulan, silakan ditukar)

| Pembicara | Adegan | Dasar pembagian |
|---|---|---|
| Zaki | 0, 1, 9, 12 | Arsitektur, login/register, dashboard, penutup |
| Khajizatu | 3, 8 | Beranda dan kelola produk |
| Naula | 4, 10 | Fitur AI |
| Wahyu | 5, 6 | Keranjang, checkout, pesanan pelanggan |
| Faqih | 2, 7, 11 | Profil, notifikasi, pesanan karyawan, kelola akun |

---

## C. Skrip per adegan

### Adegan 0: Pembuka dan arsitektur (0:00 – 0:50) · Zaki

**Bagian guide:** 1

**Layar:** slide judul (nama kelompok dan anggota), lalu slide arsitektur: Aplikasi (React Native + Expo) → Supabase (Auth, PostgreSQL, Storage, fungsi Edge, Realtime).

**Narasi:**
"Assalamualaikum, selamat pagi. Kami Kelompok 5, kelas B, mata kuliah Pemrograman Mobile I. Kami mempresentasikan VapeStore, aplikasi mobile e-commerce produk vape dengan tiga peran: pelanggan, karyawan, dan owner. Aplikasi dibuat dengan React Native dan Expo memakai TypeScript, dengan Supabase sebagai server: autentikasi, database, penyimpanan foto, fungsi server, dan pembaruan data langsung. Setiap tabel dilindungi aturan akses, jadi pelanggan hanya melihat data miliknya. Aplikasi ini simulasi untuk tugas kuliah. Kami akan mengikuti urutan user guide, dan di akhir kami jelaskan apa yang sudah berjalan dan apa yang masih rencana."

### Adegan 1: Daftar dan masuk (0:50 – 2:00) · Zaki

**Bagian guide:** 2.1, 2.2

**Layar:**

1. Tab **Daftar**: kirim form kosong untuk memperlihatkan pesan error.
2. Isi tanggal lahir yang membuat umur di bawah 18. Tunjukkan pesan penolakan.
3. Tunjukkan bahwa kata sandi minimal 8 karakter dan konfirmasi harus sama.
4. Tab **Masuk**: login dengan akun yang belum diverifikasi, tunjukkan pesan "Email belum diverifikasi".
5. Tekan **Masuk dengan Google** sampai berhasil masuk.
6. Login singkat sebagai pelanggan, karyawan, dan owner (beberapa detik masing-masing) untuk menunjukkan tampilan berbeda.

**Narasi:**
"Kami mulai dari daftar dan masuk, memakai Supabase Auth. Form pendaftaran memeriksa nama, format email, kata sandi minimal delapan karakter, dan kecocokan konfirmasi. Karena ini produk untuk pengguna dewasa, kami meminta tanggal lahir dan menolak pengguna di bawah 18 tahun. Setelah mendaftar, pengguna harus memverifikasi email. Kalau belum, aplikasi menolak login dan menampilkan pesannya. Aplikasi juga mendukung masuk dengan Google, dan akun baru lewat Google otomatis menjadi pelanggan. Satu form login dipakai semua peran, lalu aplikasi mengarahkan pengguna sesuai perannya. Halaman milik peran lain tidak bisa dibuka."

### Adegan 2: Profil dan notifikasi (2:00 – 2:30) · Faqih

**Bagian guide:** 2.3, 2.4

**Layar:** login pelanggan → tab **Profil** → buka **Edit Profil** sebentar → **Ubah Kata Sandi** sebentar → **Notifikasi** → ketuk **Tandai semua dibaca**.

**Narasi:**
"Di tab Profil, pengguna bisa mengubah foto, nama, dan nomor telepon, serta mengganti kata sandi. Lupa kata sandi lama belum punya pemulihan mandiri, jadi pengguna menghubungi owner. Di menu Notifikasi ada tiga jenis pemberitahuan: pesanan baru, perubahan status pesanan, dan stok menipis. Notifikasi masuk langsung tanpa menyegarkan halaman, dan bisa ditandai dibaca atau dihapus."

### Adegan 3: Beranda dan mencari produk (2:30 – 3:10) · Khajizatu

**Bagian guide:** 3.1

**Layar:** Beranda pelanggan: strip 18+, kolom cari, kategori. Pilih kategori **Pod**, cari satu kata, buka satu produk.

**Narasi:**
"Ini beranda pelanggan. Di atas ada penanda 18+, lalu kolom cari dan kategori: Pod, Mod, Liquid, Coil, dan Aksesori. Produknya diambil dari database. Kalau produk dibuka, tampil detail, harga, dan stok, serta tombol menambah ke keranjang. Setiap kali pelanggan membuka detail produk, aplikasi mencatatnya sebagai satu interaksi untuk fitur AI."

### Adegan 4: Rekomendasi untuk Kamu (3:10 – 4:00) · Naula

**Bagian guide:** 3.2

**Layar:** slide alur AI (interaksi → data latih → model → rekomendasi → beranda), lalu demo:

1. Login **Pelanggan A** (punya riwayat) → Beranda → tunjukkan **Rekomendasi untuk Kamu**.
2. Login **Pelanggan B** (baru) → Beranda → tunjukkan **Produk Terpopuler**.
3. Beranda tanpa login: bagian rekomendasi tidak tampil.

**Narasi:**
"Sekarang fitur AI: rekomendasi produk. Setiap kali pelanggan membuka detail, menambah ke keranjang, atau membeli, aplikasi mencatat satu interaksi, dengan bobot tertinggi untuk pembelian dan terendah untuk melihat. Dari pola itu sistem menghitung produk yang kemungkinan diminati tiap pelanggan dan menyimpannya di database. Pelanggan dengan riwayat melihat Rekomendasi untuk Kamu. Pelanggan baru melihat Produk Terpopuler sebagai cadangan, dan keterangannya kami bedakan dengan jujur. Pengunjung yang belum login tidak melihat bagian ini."

### Adegan 5: Keranjang dan membuat pesanan (4:00 – 5:00) · Wahyu

**Bagian guide:** 3.3

**Layar:** tambah dua produk → tab **Keranjang** → ubah jumlah → pilih metode pembayaran → tunjukkan ringkasan belanja → tunjukkan tombol **Buat Pesanan** belum aktif sebelum pernyataan usia dicentang → centang → **Buat Pesanan**.

**Narasi:**
"Produk yang ditambahkan masuk ke keranjang. Jumlah bisa diubah, dan subtotal, ongkos kirim, serta total dihitung otomatis. Pelanggan memilih metode pembayaran: transfer bank, QRIS, atau bayar di tempat. Saat ini pilihan itu sebatas dicatat, karena pembayaran belum terhubung ke penyedia sungguhan. Perhatikan tombol Buat Pesanan belum aktif sampai pelanggan mencentang pernyataan usia minimal 18 tahun. Setelah dibuat, pesanan tersimpan di database dan stok produk berkurang otomatis."

### Adegan 6: Pesanan pelanggan (5:00 – 5:20) · Wahyu

**Bagian guide:** 3.4

**Layar:** tab **Pesanan** → pesanan baru berstatus **Menunggu Bayar** → tunjukkan penyaring dan tombol **Konfirmasi Pembayaran via WhatsApp** (tidak perlu ditekan). Pada pesanan Transfer Bank atau QRIS, info cara bayar ikut tampil. Sebutkan bahwa rekening yang tampil adalah data contoh, atau pakai pesanan Tunai (COD) supaya info itu tidak tampil.

**Narasi:**
"Di tab Pesanan, pesanan tadi berstatus Menunggu Bayar. Pelanggan bisa menyaring daftar menurut status dan mengonfirmasi pembayaran lewat WhatsApp ke toko."

### Adegan 7: Pesanan oleh karyawan dan notifikasi langsung (5:20 – 6:20) · Faqih

**Bagian guide:** 4.1 (lihat juga 2.4)

**Layar:** dua jendela berdampingan: kiri karyawan (tab **Pesanan**), kanan pelanggan (lonceng notifikasi). Karyawan menekan **Proses**, lalu **Selesaikan**.

**Narasi:**
"Di sisi karyawan, pesanan masuk muncul di tab Pesanan. Karyawan menekan Proses untuk mengubah status dari Menunggu Bayar ke Diproses, lalu Selesaikan untuk menjadi Selesai. Statusnya selalu maju satu tahap. Perhatikan sisi pelanggan di sebelah kanan: begitu status berubah, notifikasi langsung masuk tanpa menyegarkan halaman, karena aplikasi mendengarkan perubahan data dari Supabase."

### Adegan 8: Kelola produk (6:20 – 7:00) · Khajizatu

**Bagian guide:** 4.2

**Layar:** login karyawan atau owner → tab **Produk** → **Tambah** (nama, deskripsi, kategori, harga jual dan beli, stok, foto) → ubah satu produk → nonaktifkan satu produk, lalu tunjukkan produk itu hilang dari beranda pelanggan.

**Narasi:**
"Di Kelola Produk, staf bisa menambah, mengubah, dan menonaktifkan produk, dengan validasi nama, harga, dan stok. Produk yang dinonaktifkan tidak dihapus: datanya tetap di database, tetapi langsung hilang dari katalog pelanggan."

### Adegan 9: Dashboard dan laporan owner (7:00 – 7:30) · Zaki

**Bagian guide:** 5.1

**Layar:** login owner → **Dashboard** → tab **Laporan**.

**Narasi:**
"Owner punya dashboard dan laporan penjualan. Kami sampaikan dengan jujur: statistik, grafik, dan laporan saat ini masih memakai data contoh. Daftar produk dan stoknya sudah diambil dari database sungguhan. Menghubungkan laporan ke data pesanan yang tersimpan adalah pekerjaan kami berikutnya."

### Adegan 10: Halaman AI owner, data, dan evaluasi (7:30 – 8:30) · Naula

**Bagian guide:** 5.2

**Layar:** login owner → tab **AI**: tunjukkan badge status model, jumlah interaksi, daftar produk populer, dan keterangan sumber data.

**Narasi (pilih satu sesuai label di layar dan asal data yang sebenarnya):**

- **Jika label Data real dan datanya terbukti dari pengguna nyata:** "Owner memantau fitur ini di tab AI: status model, jumlah interaksi, dan produk populer. Data yang dipakai adalah data primer, yaitu interaksi nyata pengguna yang kami kumpulkan dari pemakaian aplikasi, dan jumlahnya bisa dilihat langsung di halaman ini."
- **Jika label Data sintetis:** "Owner memantau fitur ini di tab AI: status model, jumlah interaksi, dan produk populer. Saat ini model masih dilatih dengan data buatan, dan perlu dilatih ulang dengan data nyata dari pemakaian aplikasi."
- **Jika data berasal dari akun uji anggota kelompok (kondisi sesuai catatan bahan):** "Owner memantau fitur ini di tab AI: status model, jumlah interaksi, dan produk populer. Saat ini model dilatih dari interaksi akun uji milik kelompok kami, bukan dari pengguna nyata, jadi hasilnya kami sebut sebagai uji fitur, bukan klaim akurasi."

**Lalu pilih satu kalimat evaluasi, sesuai kondisi aplikasi:**

- **Jika katalog masih sedikit (sekitar 5 produk):** "Nilai evaluasi di halaman ini belum bisa dibaca sebagai akurasi akhir, karena katalog kami masih sedikit, sehingga nilainya selalu sama untuk model apa pun. Kami akan memperbesar katalog dan membandingkan model dengan rekomendasi sederhana berbasis popularitas."
- **Jika katalog sudah lebih dari 10 produk:** "Evaluasi dilakukan pada data uji yang dipisahkan dari data latih. Berikutnya kami akan membandingkannya dengan rekomendasi sederhana berbasis popularitas."

**Tutup adegan dengan:** "Rencana kami berikutnya: menambah data dan katalog, membagi data menjadi latih, validasi, dan uji sesuai ketentuan dosen, serta membuat pembaruan rekomendasi berjalan otomatis."

### Adegan 11: Kelola karyawan dan pelanggan (8:30 – 9:15) · Faqih

**Bagian guide:** 5.3

**Layar:** login owner → **Dashboard** → **Kelola Karyawan** → **Tambah Karyawan** (nama, email, password awal) → ketuk satu akun: **Edit Data**, **Reset Password**, **Nonaktifkan Akun**.

**Narasi:**
"Owner juga mengelola akun. Owner mendaftarkan karyawan baru, dan pembuatan akunnya berjalan lewat fungsi server di Supabase, sehingga kunci rahasia tidak pernah ada di aplikasi. Untuk akun karyawan maupun pelanggan, owner bisa mengubah data, mereset kata sandi, atau menonaktifkan akun. Akun yang dinonaktifkan tidak bisa masuk."

### Adegan 12: Keamanan dan penutup (9:15 – 10:00) · Zaki

**Bagian guide:** 8 (Batasan), 9 (Changelog)

**Layar:** slide penutup, ringkasan tiga kolom (Sudah berjalan, Masih data contoh, Rencana).

**Narasi:**
"Dari sisi keamanan, setiap tabel punya aturan akses di database, kunci di aplikasi hanya kunci publik, dan aksi sensitif dijalankan di server. APK versi 1.0.0 sudah kami build lewat EAS pada 6 Desember. Yang sudah berjalan: login dan daftar dengan validasi umur, katalog, keranjang, checkout, pesanan dengan notifikasi langsung, kelola produk dan akun, serta alur rekomendasi. Yang masih data contoh: dashboard dan laporan penjualan, dan pembayaran yang belum terhubung ke penyedia sungguhan. Rencana kami: menambah data dan katalog, evaluasi sesuai ketentuan dosen, dan pembaruan rekomendasi otomatis. Terima kasih."

---

## D. Versi ringkas 5 menit

Kalau waktunya dibatasi, ambil adegan ini dan pangkas narasinya (urutan tetap mengikuti guide):

| Adegan | Durasi |
|---|---|
| 0 Pembuka dan arsitektur | 0:50 |
| 1 Daftar dan masuk (validasi umur, satu login per peran, Google) | 0:50 |
| 4 + 10 AI (demo dua pelanggan, satu kalimat tentang data dan evaluasi) | 1:10 |
| 5 Keranjang dan checkout | 0:50 |
| 7 Pesanan karyawan dan notifikasi | 0:50 |
| 12 Penutup | 0:30 |

## E. Pertanyaan yang mungkin muncul (siapkan jawabannya)

| Pertanyaan | Jawaban yang disarankan |
|---|---|
| Kenapa batas usianya 18, bukan 21? | "Penanda 18+ mengikuti arahan dosen di lembar feedback. Kami menyadari PP 28 Tahun 2024 menetapkan batas 21 tahun untuk penjualan rokok elektronik. Kalau aplikasi dilanjutkan ke penggunaan nyata, batasnya kami naikkan ke 21 dan ditambah verifikasi umur sungguhan, bukan hanya tanggal lahir yang diisi sendiri." |
| Bagaimana data primer dikumpulkan, dan apakah dianonimkan? | "Data dikumpulkan dari pemakaian nyata aplikasi oleh pengguna. Tabel interaksi hanya menyimpan id akun acak (UUID), produk, dan jenis interaksi, tanpa nama atau email. Untuk berkas yang dikirim ke dosen, id diganti kode anonim." Pastikan pernyataan ini sesuai dengan yang benar-benar Anda lakukan, termasuk apakah pengguna diberi tahu bahwa datanya dipakai untuk tugas. |
| Apakah pembayarannya sungguhan? | "Belum. Metode pembayaran baru berupa pilihan yang tercatat di pesanan. Integrasi payment gateway adalah pengembangan berikutnya, dan aplikasi ini adalah simulasi untuk tugas kuliah." |
| Kenapa dashboard dan laporan penjualan masih data contoh? | "Fokus tahap ini adalah alur toko dan fitur AI. Menghubungkan laporan ke data pesanan yang tersimpan adalah pekerjaan berikutnya." |
| Apakah rekomendasi diperbarui otomatis? | "Produk Terpopuler diperbarui otomatis oleh trigger di database setiap ada interaksi. Rekomendasi per pelanggan saat ini dihitung lewat skrip yang kami jalankan, dan penjadwalan otomatisnya adalah rencana kami." Pastikan SQL `006_auto_produk_populer.sql` sudah dijalankan di Supabase sebelum menjawab begini. |

## F. Tips merekam

- Rekam per adegan, lalu gabungkan. Kalau salah ucap, ulangi satu adegan saja.
- Bicara pelan dan jelas, dan biarkan layar diam 1–2 detik setiap berpindah halaman.
- Pakai data dan nama yang wajar. Hindari produk bernama uji seperti `Coba` atau `cek231` di layar.
- Jangan menampilkan alamat dan kunci Supabase, kata sandi akun, atau isi `.env`.
- Setelah selesai, tonton sekali penuh. Cek bahwa setiap klaim di narasi benar-benar terlihat di layar.
- Cek audio: narasi terdengar jelas dan tidak ada suara lain yang mengganggu. Potong bagian mati.
- Beri nama file `video-demo-vapestore-v1.0.0.mp4`. Pastikan label AI di video cocok dengan label di APK yang sama. Kalau tidak cocok, video direkam dari build lama dan harus direkam ulang.
