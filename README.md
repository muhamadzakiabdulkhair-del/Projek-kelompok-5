# VapeStore — Aplikasi Mobile E-Commerce Toko Vape

![Expo SDK](https://img.shields.io/badge/Expo_SDK-57-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.86-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Auth_%7C_DB_%7C_Storage_%7C_Realtime-3ECF8E?logo=supabase&logoColor=white)

VapeStore adalah aplikasi mobile untuk toko vape yang dikembangkan oleh **Kelompok 5** pada mata kuliah
Pemrograman Mobile. Satu aplikasi melayani tiga jenis akun: **pelanggan** yang berbelanja, **karyawan** yang memproses
pesanan, dan **owner** yang mengelola produk, akun pengguna, dan laporan. Data produk, pesanan, akun, dan notifikasi
tersimpan di **Supabase**, sehingga perubahan dari satu pengguna langsung bisa dilihat pengguna lain.
Untuk link aplikasi, dokumen ada pada link berikut:
https://drive.google.com/drive/folders/1h-RYYNf2GFQfFlHaMoUpB8GDd_QJxSK-?usp=sharing


## Daftar Isi

1. [Anggota Kelompok](#anggota-kelompok)
2. [Fitur per Peran](#fitur-per-peran)
3. [Alur Pesanan dan Notifikasi](#alur-pesanan-dan-notifikasi)
4. [Akses Menu per Peran](#akses-menu-per-peran)
5. [AI Rekomendasi Produk](#ai-rekomendasi-produk)
6. [Teknologi](#teknologi)
7. [Arsitektur dan Struktur Folder](#arsitektur-dan-struktur-folder)
8. [Database dan Keamanan](#database-dan-keamanan)
9. [Cara Menjalankan](#cara-menjalankan)
10. [Skrip Database di Repositori](#skrip-database-di-repositori)
11. [Tangkapan Layar](#tangkapan-layar)
12. [Dokumentasi dan Laporan](#dokumentasi-dan-laporan)
13. [Batasan Saat Ini](#batasan-saat-ini)

---

## Anggota Kelompok

| No | Nama | NIM |
|---|---|---|
| 1 | Wahyu Ramdhani | 2488010037 |
| 2 | Khajizatu Sidqiyah | 2488010044 |
| 3 | Muhamad Zaki Abdul Khair | 2488010053 |
| 4 | Faqih Huddin SM | 2488010061 |
| 5 | Naula Alfiyatul Fauziyyah | 2488010063 |

---

## Fitur per Peran

Menu bawah aplikasi berbeda untuk tiap peran:

| Peran | Menu |
|---|---|
| Pelanggan (dan pengunjung) | Beranda, Keranjang, Pesanan, Profil |
| Karyawan | Produk, Pesanan, Profil |
| Owner | Dashboard, Produk, Laporan, AI, Profil |

### Pelanggan

| Fitur | Penjelasan |
|---|---|
| Beranda dan katalog | Banner, penanda usia 21+, pencarian produk **berdasarkan nama atau kategori**, dan filter kategori: Pod, Mod, Liquid, Coil, Aksesoris. Hanya produk yang aktif yang tampil. |
| Rekomendasi | Bagian "Rekomendasi untuk Kamu" dari hasil model AI. Bila pelanggan belum punya rekomendasi, tampil "Produk Terpopuler". Hanya muncul untuk pelanggan yang login. |
| Detail produk | Foto, harga, kategori, deskripsi, dan status stok ("Stok tersedia", "Stok menipis" untuk 5 atau kurang, atau "Stok habis"). Jumlah yang dipilih tidak bisa melebihi stok, dan tombol **Tambah ke Keranjang** nonaktif saat stok habis. |
| Keranjang | Mengubah jumlah per produk (maksimal sebanyak stok), menghapus produk, dan melihat ringkasan biaya. Ongkos kirim tetap **Rp15.000**. Ada pernyataan usia minimal 21 tahun sebelum memesan. |
| Checkout | Pilihan pembayaran **Transfer Bank**, **QRIS**, atau **COD (Bayar di Tempat)**. Pesanan yang dibuat mendapat nomor faktur `INV-xxxx` dari database dan statusnya **Menunggu Bayar**. |
| Pesanan Saya | Daftar pesanan dengan filter status (Semua, Menunggu Bayar, Diproses, Selesai). Saat status Menunggu Bayar, tersedia tombol **Konfirmasi Pembayaran via WhatsApp** yang membuka WhatsApp toko dengan pesan berisi nomor pesanan, total, dan metode bayar. |
| Notifikasi | Pemberitahuan setiap status pesanan miliknya berubah. |

Pengunjung yang belum login bisa melihat katalog, tetapi saat menambah ke keranjang diarahkan ke halaman login.
Akun owner dan karyawan tidak bisa berbelanja (muncul pop-up pemberitahuan).

### Karyawan

| Fitur | Penjelasan |
|---|---|
| Pengelolaan Pesanan | Melihat semua pesanan, menyaring berdasarkan status, dan menaikkan status: **Proses** (Menunggu Bayar → Diproses) lalu **Selesaikan** (Diproses → Selesai). |
| Produk (lihat saja) | Halaman Kelola Produk dalam mode baca: daftar produk dengan foto, pencarian nama, filter kategori, ringkasan jumlah stok menipis dan habis. **Tombol Tambah, Edit, dan Nonaktifkan tidak tersedia untuk karyawan.** |
| Notifikasi | Pemberitahuan setiap ada pesanan baru. |

### Owner

| Fitur | Penjelasan |
|---|---|
| Kelola produk | Satu-satunya peran yang dapat **menambah, mengubah, dan menonaktifkan/mengaktifkan produk**. Isian: nama produk, deskripsi singkat, kategori, **harga jual**, **harga beli**, stok, dan foto. Produk nonaktif tidak tampil di katalog pelanggan. |
| Foto produk | Diunggah dari galeri ke penyimpanan cloud. Saat foto diganti, file lama dihapus dari penyimpanan. |
| Kelola Karyawan | Dibuka dari Dashboard. Menambah karyawan baru (nama, email, password awal), mengubah nama dan nomor telepon, mereset password, dan menonaktifkan atau mengaktifkan akun. Ada pencarian nama atau email. |
| Kelola Pelanggan | Dibuka dari Dashboard. Sama seperti Kelola Karyawan, tetapi **tanpa tambah akun** karena pelanggan mendaftar sendiri. |
| Dashboard | Statistik stok saat ini (stok aman, menipis, habis), nilai stok, modal stok, dan potensi laba dari data produk di database. Juga ada kartu ringkasan penjualan bulanan dengan filter periode (lihat [Batasan Saat Ini](#batasan-saat-ini)). |
| Laporan | Filter tanggal, **Penjualan Harian**, **Laporan Keuangan** (total omzet, estimasi modal/HPP, estimasi laba bruto), dan **Stok Akhir** (nilai stok, modal stok, potensi laba, tabel stok per produk). |
| AI | Halaman "Model AI": status model (Aktif atau Belum Dilatih), penanda apakah data latih sintetis atau nyata, metrik evaluasi model, dan produk terpopuler. |
| Notifikasi | Pemberitahuan saat stok produk turun ke 5 atau kurang, atau habis. |

### Semua Pengguna

| Fitur | Penjelasan |
|---|---|
| Register dan login | Daftar dengan nama, email, dan kata sandi disertai **verifikasi email**, atau masuk dengan **Google** (alur PKCE). Akun yang dinonaktifkan owner tidak bisa masuk ("Akun nonaktif. Hubungi owner."). |
| Edit Profil | Mengubah nama, nomor telepon, dan **foto profil**. |
| Ubah Kata Sandi | Memerlukan kata sandi lama. Menu hanya tampil untuk akun yang punya login email. Akun yang hanya masuk lewat Google tidak punya kata sandi di aplikasi. |
| Notifikasi dalam aplikasi | Daftar notifikasi yang bisa ditandai dibaca, ditandai semua dibaca, dan dihapus. Notifikasi baru muncul **langsung tanpa memuat ulang** (realtime) berupa banner di atas layar disertai bunyi. |
| Tentang dan Syarat & Ketentuan | Halaman informasi aplikasi dari menu Profil. |

---

## Alur Pesanan dan Notifikasi

Notifikasi dibuat oleh **trigger di database** (`004_notifikasi.sql`), bukan oleh aplikasi. Skrip itu juga mencabut
izin INSERT dari aplikasi, sehingga notifikasi tidak bisa dibuat atau dipalsukan dari sisi aplikasi.

```mermaid
flowchart LR
    A[Pelanggan checkout] --> B[(Tabel orders)]
    B -->|trigger| C[Notifikasi pesanan baru ke karyawan]
    D[Karyawan mengubah status pesanan] --> B
    B -->|trigger| E[Notifikasi status ke pelanggan pemilik pesanan]
    F[Owner mengubah stok produk] --> G[(Tabel products)]
    G -->|trigger| H[Notifikasi stok menipis ke owner]
    C --> I[Realtime: banner dan bunyi di aplikasi]
    E --> I
    H --> I
```

| Kejadian | Penerima | Contoh isi |
|---|---|---|
| Pesanan baru dibuat | Semua karyawan yang berstatus Aktif | "Pesanan INV-1035 dari (nama), Rp23.000" |
| Status pesanan berubah | Pelanggan pemilik pesanan itu saja | "Pesanan INV-1035 kini berstatus Diproses." |
| Stok turun ke 5 atau kurang, atau habis | Semua owner yang berstatus Aktif | "Stok (nama produk) tinggal 3." |

Notifikasi stok dikirim sekali saat stok melewati batas, bukan setiap kali stok berubah. Pesanan yang dibuat sebelum
skrip 004 dijalankan tidak punya pemilik, sehingga perubahan statusnya tidak memicu notifikasi ke pelanggan.

---

## Akses Menu per Peran

Tabel ini menunjukkan fitur yang **tersedia di menu** tiap peran. Halaman tertentu juga dijaga oleh penjaga rute:
pengguna yang tidak berhak dialihkan ke beranda perannya.

| Fitur | Pengunjung | Pelanggan | Karyawan | Owner |
|---|:---:|:---:|:---:|:---:|
| Katalog dan detail produk | ✔ | ✔ | ✘ | ✘ |
| Keranjang dan checkout | ✘ (diarahkan ke login) | ✔ | ✘ | ✘ |
| Daftar pesanan | ✘ | Milik sendiri | Semua | ✘ |
| Mengubah status pesanan | ✘ | ✘ | ✔ | ✘ |
| Melihat daftar produk dan stok | ✘ | ✘ | ✔ | ✔ |
| Tambah, ubah, nonaktifkan produk | ✘ | ✘ | ✘ | ✔ |
| Dashboard, Laporan, dan Model AI | ✘ | ✘ | ✘ | ✔ |
| Kelola Karyawan dan Kelola Pelanggan | ✘ | ✘ | ✘ | ✔ |
| Profil, Edit Profil, Notifikasi | ✘ | ✔ | ✔ | ✔ |

Untuk data pesanan, pembatasan juga dijaga di database lewat Row Level Security (`005_rls_orders.sql`): pelanggan hanya
dapat membaca pesanannya sendiri, sedangkan owner dan karyawan yang Aktif dapat membaca semua pesanan dan mengubah
statusnya.

---

## AI Rekomendasi Produk

- AI Rekomendasi Produk (TensorFlow Lite; saat ini dilatih pada data sintetis, data real menyusul)

```mermaid
flowchart LR
    A[Pelanggan melihat produk, menambah ke keranjang, atau membeli] --> B[(Tabel interactions)]
    B --> C[update_rekomendasi.py mengambil data dan melatih ulang model]
    C --> D[model.tflite]
    D --> E[buat_rekomendasi.py menghasilkan 5 produk per pelanggan]
    E --> F[(Tabel rekomendasi)]
    F --> G[Beranda pelanggan: Rekomendasi untuk Kamu]
    B -->|trigger 006| H[(Tabel produk_populer)]
    H -.cadangan.-> G
```

**Cara kerja**

1. **Pencatatan interaksi.** Aplikasi mencatat tiga jenis interaksi **pelanggan yang login** ke tabel `interactions`:
   `view` (membuka detail produk), `cart` (menambah ke keranjang), dan `beli` (checkout).
2. **Pelatihan dan pembuatan rekomendasi (offline).** Skrip Python ada di folder `k5_recommender/`:

   | File | Fungsi |
   |---|---|
   | `train.py` | Melatih model berbasis embedding pengguna dan produk (dot product), menghasilkan `model.tflite` dan `metrics.json` |
   | `buat_rekomendasi.py` | Membuat 5 rekomendasi per pengguna (produk yang sudah pernah dilihat atau dibeli tidak diulang) dan menulis `rekomendasi.sql` |
   | `update_rekomendasi.py` | Menjalankan seluruh langkah sekaligus: ambil interaksi dari Supabase, latih ulang, buat SQL, jalankan ke Supabase, lalu salin `metrics.json` ke `assets/ai/` |
   | `buat_data_sintetis.py`, `data.csv` | Data latih sintetis |

   Syarat: `pip install tensorflow numpy requests`. Menjalankan SQL otomatis memerlukan `SUPABASE_SERVICE_KEY` yang
   diisi di file `.env` lokal (jangan di-commit).
3. **Penayangan di aplikasi.** Aplikasi tidak menjalankan model di HP. Aplikasi hanya membaca hasilnya dari tabel
   `rekomendasi` milik pelanggan yang login. Bila kosong, aplikasi menampilkan 5 produk dari `produk_populer`, yang
   diperbarui otomatis oleh trigger (`006_auto_produk_populer.sql`) setiap ada interaksi baru.
4. **Pemantauan owner.** Halaman **AI** menampilkan status model, apakah datanya sintetis atau nyata, dan metrik
   evaluasi.

Saat ini model dilatih pada data sintetis. Data nyata menyusul setelah interaksi pelanggan terkumpul.

---

## Teknologi

| Bagian | Teknologi |
|---|---|
| Framework | Expo SDK 57, React Native 0.86, React 19 |
| Bahasa | TypeScript |
| Navigasi | Expo Router (navigasi berbasis file) |
| Backend | Supabase: Auth, PostgreSQL, Storage, Realtime, Edge Functions |
| Login Google | Supabase Auth (alur PKCE) dengan `expo-web-browser` |
| AI | TensorFlow Lite (model dilatih dengan Python, hasilnya disimpan ke Supabase) |
| Suara notifikasi | `expo-audio` |
| Pemilih foto | `expo-image-picker` |
| Build Android | EAS Build, profil `preview` menghasilkan APK |

---

## Arsitektur dan Struktur Folder

Layar tidak berbicara langsung ke database, melainkan lewat lapisan context dan service:

```
Layar (src/app)  →  Context (src/context)  →  Service (src/services)  →  Supabase
   tampilan            state global              akses data
```

```
Projek-kelompok-5/
├── Kelompok5/                   ← kode aplikasi (jalankan semua perintah dari sini)
│   ├── src/
│   │   ├── app/                 ← layar, satu file = satu halaman (Expo Router)
│   │   │   ├── admin/           ← halaman owner: dashboard, laporan, karyawan, pelanggan, rekomendasi
│   │   │   ├── produk/[id].tsx  ← detail produk
│   │   │   ├── auth/callback    ← penerima balasan login Google
│   │   │   └── ...              ← login, dashboard, keranjang, pesanan, profil, notifikasi, kelola-produk, tentang, syarat
│   │   ├── components/          ← komponen UI yang dipakai ulang
│   │   ├── context/             ← state global: auth, keranjang, pesanan, notifikasi
│   │   ├── hooks/               ← logika bersama (mis. aksi belanja)
│   │   ├── services/            ← akses data ke Supabase
│   │   ├── constants/           ← warna dan navigasi tiap peran
│   │   └── data/                ← tipe dan konstanta (kategori produk, status pesanan)
│   ├── lib/supabase.ts          ← konfigurasi koneksi Supabase
│   ├── supabase/
│   │   ├── sql/                 ← skrip SQL database
│   │   └── functions/           ← Edge Function (buat-karyawan)
│   └── assets/                  ← gambar, suara notifikasi, metrik model AI
├── k5_recommender/              ← skrip Python dan model untuk AI rekomendasi
├── screenshots/                 ← tangkapan layar
└── *.md                         ← laporan progress dan praktikum
```

**Service** (`src/services`): `authService`, `productService`, `orderService`, `notifikasiService`,
`karyawanService`, `interactionService`, `rekomendasiService`, `aiService`.

**Komponen yang dipakai ulang** (`src/components`):

| Komponen | Fungsi |
|---|---|
| `AppButton`, `AppInput` | Tombol dan kolom input |
| `AppDialog`, `ModalTengah` | Pop-up kustom di tengah layar |
| `BottomNav` | Tab bawah yang berpindah halaman, dipakai semua peran |
| `ScreenHeader`, `SearchBar`, `FilterChips` | Header, pencarian, dan filter |
| `ProductCard`, `QtyStepper`, `EmptyState` | Kartu produk, pengatur jumlah, tampilan kosong |
| `DatePickerInput` | Pemilih tanggal |
| `PenandaUsia`, `DisclaimerUsia` | Penanda 18+ di beranda dan pernyataan usia di keranjang |
| `RekomendasiSection` | Bagian rekomendasi di beranda |
| `NotifikasiBanner` | Banner dan bunyi saat notifikasi masuk |
| `EditProfilSheet`, `UbahPasswordSheet` | Pop-up edit profil dan ubah kata sandi |
| `AkunSheet`, `KelolaAkunScreen` | Pengelolaan akun karyawan dan pelanggan oleh owner |
| `AuthLayout`, `LoginForm`, `BrandLogo` | Kerangka dan form halaman login |

---

## Database dan Keamanan

**Tabel yang dipakai aplikasi**

| Tabel | Isi |
|---|---|
| `profiles` | Profil akun: nama, email, telepon, foto, **peran** (owner, karyawan, pelanggan), dan **status** (Aktif atau Nonaktif) |
| `products` | Produk: harga jual dan beli, stok, kategori, foto, status aktif |
| `orders` | Pesanan: pemilik (`user_id`), nama pelanggan, item, total, metode bayar, status |
| `notifications` | Notifikasi tiap pengguna beserta status sudah dibaca |
| `interactions` | Catatan view, cart, dan beli untuk melatih model |
| `rekomendasi`, `produk_populer` | Rekomendasi per pelanggan dan cadangan produk terpopuler |

**Penyimpanan file (Storage):** bucket `produk` untuk foto produk. Foto profil juga disimpan di Storage.

**Edge Function**

| Fungsi | Tugas |
|---|---|
| `buat-karyawan` | Membuat akun karyawan. Di server memeriksa bahwa pemanggil adalah **owner yang berstatus Aktif**, lalu membuat akun dengan peran karyawan dan email yang sudah terverifikasi |
| `kelola-akun` | Dipanggil aplikasi untuk menonaktifkan/mengaktifkan akun dan mereset password. Kode sumbernya belum ada di folder `supabase/functions/` |
# Projek-kelompok-5

# VapeStore — Aplikasi Mobile E-Commerce

**Prinsip keamanan**

- **Peran karyawan hanya bisa diberikan lewat server.** Skrip 001 dan 002 membaca peran dari `app_metadata` yang hanya
  bisa diisi lewat Admin API. Pendaftaran biasa dari aplikasi selalu menghasilkan peran `pelanggan`, dan peran `owner`
  tidak pernah dibuat lewat jalur ini.
- **Row Level Security** untuk pesanan (`005`) dan notifikasi (`004`), seperti dijelaskan di atas.
- **Notifikasi hanya dibuat oleh trigger database.**
- **Kata sandi diproses oleh Supabase Auth**, tidak disimpan oleh aplikasi.
- **Tidak ada kunci rahasia di repositori.** File `.env` diabaikan Git. Aplikasi hanya memakai kunci publik (`anon`/
  publishable). Kunci `service_role` hanya dipakai skrip AI dari `.env` lokal.

---

## Cara Menjalankan

Kode aplikasi ada di subfolder `Kelompok5`, bukan di folder utama. Semua perintah di bawah dijalankan dari dalam
folder itu.

**Persyaratan:** Node.js (versi LTS), npm, dan aplikasi **Expo Go** versi terbaru di HP, atau emulator Android.
### 2.1 Dashboard

**Fitur UI:**

- Menampilkan banner aplikasi.
- Menampilkan kategori produk.
- Menyediakan kolom pencarian.
- Menampilkan daftar produk terbaru dan produk pilihan.
- Menyediakan navigasi ke halaman lainnya.
- Menampilkan indikator jumlah produk dalam keranjang jika tersedia.

**1. Clone dan masuk ke folder aplikasi**

```bash
git clone https://github.com/muhamadzakiabdulkhair-del/Projek-kelompok-5.git
cd Projek-kelompok-5/Kelompok5
```

**2. Pasang dependensi**

```bash
npm install
```

**3. Buat file `.env`** di dalam folder `Kelompok5` dengan dua variabel berikut. Nilainya minta ke anggota kelompok
yang mengelola Supabase.

```env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
```

**4. Jalankan aplikasi**
### 2.2 Katalog Produk

**Fitur UI:**

- Menampilkan daftar produk.
- Menampilkan gambar, nama, dan harga produk.
- Memudahkan pengguna memilih produk.

```bash
npx expo start
```

**5. Buka aplikasi.** Scan kode QR di terminal dengan Expo Go, tekan `a` untuk emulator Android, atau tekan `w`
untuk membukanya di browser.

**Akun untuk mencoba:** Pelanggan dapat mendaftar sendiri lewat tab **Daftar** (perlu verifikasi email). Akun owner dan
karyawan diminta ke anggota kelompok. Akun uji tidak dicantumkan di sini karena repositori ini publik.
### 2.3 Detail Produk

**Fitur UI:**

- Menampilkan informasi produk yang dipilih.
- Menampilkan gambar, nama, dan harga produk.
- Menyediakan tombol tambah ke keranjang jika sudah diimplementasikan.

**Masalah yang sering muncul**

| Gejala | Penyebab dan solusi |
|---|---|
| Error "EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY belum diisi di file .env" | File `.env` belum dibuat atau berada di folder yang salah. Letakkan di `Kelompok5/`, lalu jalankan `npx expo start -c`. |
| Perubahan `.env` tidak terbaca | Hentikan server, jalankan ulang dengan `npx expo start -c` agar cache dibersihkan. |
| Layar error "Unable to resolve module" | Jalankan `npm install` lagi, lalu `npx expo start -c`. |
| Login Google tidak kembali ke aplikasi | Alamat callback harus didaftarkan di Redirect URLs pada pengaturan Auth Supabase. |
| Bunyi notifikasi tidak terdengar di browser | Browser memblokir suara sebelum halaman pernah disentuh. Klik halaman sekali. |

**Membuat APK Android:** `eas build -p android --profile preview` (memerlukan akun Expo dan EAS CLI).
### 2.4 Keranjang

**Fitur UI:**

- Menampilkan produk yang telah ditambahkan.
- Menampilkan informasi produk dalam keranjang.
- Menyediakan kontrol jumlah atau penghapusan produk jika sudah tersedia.

---

## Skrip Database di Repositori

Skrip ada di `Kelompok5/supabase/sql/` dan dijalankan di **SQL Editor** Supabase:
### 2.5 Login

**Fitur UI:**

- Menampilkan formulir masuk.
- Menyediakan kolom input sesuai desain yang dibuat.

| File | Fungsi |
|---|---|
| `001_handle_new_user_karyawan.sql` | Membuat profil saat akun baru dibuat, dan memberi peran karyawan hanya untuk akun yang dibuat lewat server |
| `002_sinkron_peran_karyawan.sql` | Menyinkronkan peran karyawan bila `app_metadata` baru terisi setelah akun dibuat |
| `004_notifikasi.sql` | Kolom `orders.user_id`, tabel `notifications`, aturan akses, dan trigger notifikasi |
| `005_rls_orders.sql` | Aturan akses pesanan: pelanggan hanya melihat pesanannya sendiri |
| `006_auto_produk_populer.sql` | Trigger yang memperbarui `produk_populer` setiap ada interaksi baru |

Skrip pembuatan tabel dasar (`profiles`, `products`, `orders`, `interactions`, `rekomendasi`) dan bucket Storage belum
ada di repositori. Tabel-tabel itu dibuat lewat dashboard Supabase.

Edge Function `buat-karyawan` ada di `Kelompok5/supabase/functions/buat-karyawan`.
### 2.6 Register

**Fitur UI:**

- Menampilkan formulir pendaftaran pengguna.

---

## Tangkapan Layar

| Dashboard | Katalog | Detail Produk |
|---|---|---|
| ![Dashboard](screenshots/dashboaard.png) | ![Katalog](screenshots/katalogg.png) | ![Detail Produk](screenshots/detail-produk.png) |
### 2.7 Kelola Produk

**Fitur UI:**

- Menampilkan antarmuka pengelolaan produk.
- Menyediakan kontrol pengelolaan produk sesuai fitur yang telah dibuat.

| Keranjang | Login | Register |
|---|---|---|
| ![Keranjang](screenshots/keranjang.png) | ![Login](screenshots/login.png) | ![Register](screenshots/register.png) |

| Kelola Produk | Produk Nonaktif |
|---|---|
| ![Kelola Produk](screenshots/kelola-produk.png) | ![Produk Nonaktif](screenshots/non-aktif_produk.png) |

---

## Dokumentasi dan Laporan

- [Laporan Progress Kelompok 5](<Laporan Progress Kelompok 5 .md>)
- [Laporan Progress Pengembangan Jilid 2](<Laporan progress pengembangan jilid 2.md>)
- [Laporan Praktikum Pertemuan 9](<Laporan praktikum ptmn9.md>)
- [Laporan Praktikum Pertemuan 10](<Laporan Praktikum ptmn10.md>)
- [Perbaikan UTS](PerbaikanUTS.md)
- [Bukti Penambahan Produk](penambahan_produk.md)
- [[User Guide, Skrip Video demo, dan Aplikasi](https://drive.google.com/drive/folders/1h-RYYNf2GFQfFlHaMoUpB8GDd_QJxSK-)]
### Persyaratan

- Node.js
- npm
- Expo
- Perangkat Android atau emulator, jika diperlukan

### Langkah Menjalankan

1. Clone repository proyek dari GitHub.
2. Masuk ke subfolder aplikasi. Kode aplikasi ada di folder `Kelompok5`, bukan di folder utama:

   ```bash
   cd Kelompok5
   ```

3. Instal dependensi dengan perintah:

---

## Batasan Saat Ini
4. Buat file `.env` di dalam folder `Kelompok5` yang berisi alamat dan kunci Supabase (minta ke anggota kelompok yang mengelola Supabase). File ini tidak ikut diunggah ke GitHub.
5. Jalankan proyek dengan perintah:

Hal-hal berikut belum selesai. Dicantumkan agar jelas mana yang sudah dan belum dikerjakan:

- **Angka penjualan di Dashboard dan Laporan owner masih data contoh.** Kartu penjualan bulanan di Dashboard (omzet,
  laba bruto, biaya operasional, volume terjual, piutang, saldo kas) dan data Penjualan Harian di Laporan berasal dari
  data contoh yang tertulis di kode, belum dihitung dari tabel `orders`. Estimasi modal dan laba di Laporan dihitung
  dari omzet contoh itu dengan rata-rata margin produk dari database. Bagian yang sudah memakai data database adalah
  statistik stok, nilai stok, modal stok, dan potensi laba.
- **Stok belum berkurang otomatis saat checkout.** Stok berubah ketika owner mengubahnya lewat Kelola Produk.
- **Notifikasi hanya muncul saat aplikasi terbuka.** Push notification (saat aplikasi ditutup) belum tersedia.
- **Model rekomendasi masih dilatih pada data sintetis.** Data nyata menyusul.
- **Ongkos kirim tetap** (Rp15.000), belum dihitung berdasarkan alamat.
- **Pencarian di beranda** mencari berdasarkan nama dan kategori, belum berdasarkan merek.
6. Buka aplikasi menggunakan Expo Go atau emulator yang sesuai dengan konfigurasi proyek.

**Catatan:** Semua perintah `npm` dan `npx` dijalankan dari dalam folder `Kelompok5`, yaitu folder yang berisi `package.json`.

## 4. Informasi Pengembang

**Nama aplikasi:** VapeStore  
**Teknologi:** React Native dan Expo  
**Kelompok:** Kelompok 5

1. Wahyu Ramdhani: Keranjang Checkout
2. Khajizatu Sidqiyah: katalog, kelola produk dan stok
3. Muhamad Zaki Abdul Khair: Login, register
4. Faqih huddin SM: Pengelolaan Pesanan

## 5. Informasi Pengembang

![alt text](Kelompok5/screenshots/link_expo.go.png)
› Scan the QR code above to open in Expo Go.
› Metro: exp://10.170.23.44:8081
› Web: http://localhost:8081
