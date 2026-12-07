# VapeStore

VapeStore adalah aplikasi e-commerce mobile untuk produk vape, dibuat untuk mata kuliah Pemrograman Mobile I (Kelompok 5, Kelas B, UIN Siber Syekh Nurjati Cirebon). Aplikasi punya tiga peran: pelanggan (berbelanja), karyawan (mengelola pesanan dan produk), dan owner (dashboard, laporan, AI, dan kelola akun). Aplikasi dibuat dengan React Native (Expo) dan TypeScript, dengan Supabase sebagai server (autentikasi, database, penyimpanan foto, dan notifikasi langsung).

Aplikasi ini adalah **simulasi untuk tugas kuliah**: pembayaran belum terhubung ke penyedia pembayaran sungguhan, dan produknya hanya untuk pengguna berusia 18 tahun ke atas.

## Dokumentasi

- [User Guide](Kelompok5/docs/USER-GUIDE.md): panduan pemakaian per peran, lengkap dengan screenshot
- [Skrip video demo](Kelompok5/docs/skrip-video-demo.md)
- Video demo: https://drive.google.com/file/d/1jAsu-eoxex9uhrkh5ay6XRRepnnexf3V/view?usp=sharing

## Cara Menjalankan

```bash
git clone https://github.com/muhamadzakiabdulkhair-del/Projek-kelompok-5
cd Projek-kelompok-5/Kelompok5
npm install
npx expo start
```

Aplikasi memerlukan konfigurasi Supabase di berkas `.env`: [isi nama variabel yang dibutuhkan, tanpa nilainya]. Jangan memasukkan kunci atau password ke repo.

Untuk menguji perilaku aplikasi yang sebenarnya, pasang APK hasil build (lihat bagian berikut), bukan Expo Go.

## Cara Build (APK)

```bash
npx eas-cli login
npx eas-cli build -p android --profile preview
```

Panduan lengkapnya: [isi tautan modul P12].

Build terbaru: versi 1.0.0 (versionCode 4), 6 Desember 2026, profil preview.
Halaman build: https://expo.dev/accounts/naulas-team/projects/Proyek-kelompok-5/builds/99595e38-a674-4e0a-b892-fea60bc59c34

## Fitur

- Pendaftaran dengan validasi umur 18+, masuk dengan email atau akun Google
- Katalog produk, pencarian, kategori, dan keranjang
- Rekomendasi produk (Rekomendasi untuk Kamu dan Produk Terpopuler)
- Pesanan dengan konfirmasi pembayaran lewat WhatsApp dan notifikasi langsung
- Kelola produk, karyawan, dan pelanggan
- Dashboard dan Laporan (masih memakai data contoh)

## Akun Demo

Akun demo untuk tiga peran (pelanggan, karyawan, owner) diberikan kepada dosen lewat pesan pribadi. Pelanggan juga bisa mendaftar sendiri dari halaman login.

## Anggota Kelompok

| Nama | NIM | Bagian |
|---|---|---|
| Wahyu Ramdhani | 2488010037 | Keranjang dan checkout |
| Khajizatu Sidqiyah | 2488010044 | Katalog, kelola produk dan stok |
| Muhamad Zaki Abdul Khair | 2488010053 | Login pelanggan, karyawan, dan owner |
| Faqih Huddin SM | 2488010061 | Pengelolaan pesanan |
| Naula Alfiyatul Fauziyyah | 2488010063 | [Perbaikan login, cek fitur, dan laporan] |
