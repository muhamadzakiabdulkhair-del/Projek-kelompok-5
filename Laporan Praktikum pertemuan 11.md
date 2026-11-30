# LAPORAN PRAKTIKUM PERTEMUAN 11
## IMPLEMENTASI AI REKOMENDASI PRODUK PADA APLIKASI VAPESTORE

**Nama Proyek:** VapeStore  
**Kelompok:** 5  
**Mata Kuliah:** Pemrograman Mobile  
**Dosen Pengampu:** Mohamad firdaus M.Kom 
**Tanggal:** 29 November 2026

---

## 1. Anggota Kelompok dan Pembagian Tugas

| No. | Nama Anggota | NIM | Tugas |
|---|---|---|---|
| 1 | Khajizatu Shidqiyah | 2488010044 | Pengembangan katalog produk dan pengujian aplikasi |
| 2 | Wahyu Ramdhani | 2488010031 | Pengelolaan repository dan konfigurasi proyek |
| 3 | Faqih Huddin SM. | 2488010061 | Penyusunan dokumentasi dan README |
| 4 | Naula Alfiyatul Fauziyyah | 2488010063 | Pengujian fitur AI dan dokumentasi hasil pengujian |
| 5 | M. Zaki Abdul Khoir | 2488010053 | Membuat FItur AI |


## 2. Deskripsi Proyek

VapeStore merupakan aplikasi mobile yang dikembangkan menggunakan Expo dan Supabase. Salah satu fitur yang dikembangkan adalah sistem rekomendasi produk berbantuan kecerdasan buatan (Artificial Intelligence/AI).

Fitur rekomendasi bertujuan menampilkan produk berdasarkan data yang tersedia. Aplikasi juga menyediakan alternatif berupa produk populer untuk pengguna yang belum memiliki riwayat interaksi yang cukup.

Teknologi yang digunakan dalam pengembangan fitur ini meliputi TensorFlow Lite untuk model AI dan Supabase untuk penyimpanan serta pengelolaan data aplikasi.

## 3. Tujuan Pengembangan AI

Tujuan pengembangan fitur AI pada VapeStore adalah:

1. Mengimplementasikan fitur rekomendasi produk pada aplikasi mobile.
2. Menggunakan model berbasis TensorFlow Lite dalam alur rekomendasi.
3. Memanfaatkan data interaksi pengguna sebagai dasar pengembangan rekomendasi.
4. Menyediakan rekomendasi alternatif berupa produk populer.
5. Menguji hasil rekomendasi dan mencatat metrik evaluasi model.

## 4. Sumber dan Kondisi Data

Pada tahap pengembangan saat ini, model menggunakan data sintetis yang disimpan pada:

`k5_recommender/data.csv`

Data tersebut menjadi sumber data dalam proses pelatihan dan evaluasi model. Pengumpulan data interaksi pengguna secara lebih luas masih menjadi tahap pengembangan berikutnya.

Berdasarkan berkas `metrics.json`, informasi dataset dan evaluasi yang tercatat adalah:

| Informasi | Nilai |
|---|---:|
| Jumlah pengguna | 22 |
| Jumlah pengguna pengujian | 20 |
| Jumlah item/produk | 5 |
| Sumber data | `k5_recommender/data.csv` |

Data sintetis digunakan untuk menguji alur kerja sistem dan implementasi awal model. Oleh karena itu, hasil evaluasi belum dapat dianggap mewakili perilaku pelanggan sebenarnya.

## 5. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| Expo | Pengembangan aplikasi mobile |
| React Native | Antarmuka aplikasi |
| Supabase | Backend dan penyimpanan data |
| TensorFlow Lite | Model AI dalam alur rekomendasi |
| Python | Proses pengolahan data dan pelatihan model |
| SQL | Pengelolaan data rekomendasi pada Supabase |

## 6. Alur Kerja Sistem AI

Berdasarkan alur pengembangan yang digunakan, proses rekomendasi terdiri dari beberapa tahap:

1. Data interaksi diekspor ke berkas `data.csv`.
2. Script `train.py` menjalankan proses pelatihan dan menghasilkan `model.tflite` serta `metrics.json`.
3. Script `buat_rekomendasi.py` menghasilkan berkas SQL rekomendasi.
4. Berkas SQL dijalankan melalui Supabase SQL Editor.
5. Aplikasi mengambil data rekomendasi yang tersedia dari Supabase.

Alur tersebut menunjukkan adanya proses pengolahan model dan proses pembaruan data rekomendasi. Pembaruan rekomendasi tidak harus berarti model TensorFlow Lite dilatih ulang setiap kali pengguna melakukan interaksi.

## 7. Hasil Evaluasi Model

Evaluasi model tercatat pada berkas `metrics.json`.

| Metrik | Hasil |
|---|---:|
| Precision@5 | 0,40 |
| Recall@5 | 1,00 |
| Jumlah pengguna pengujian | 20 |
| Jumlah pengguna | 22 |
| Jumlah item | 5 |

### 7.1 Precision@5

Precision@5 memperoleh nilai **0,40**. Metrik ini menunjukkan proporsi rekomendasi pada lima posisi teratas yang relevan berdasarkan definisi relevansi dalam proses evaluasi.

### 7.2 Recall@5

Recall@5 memperoleh nilai **1,00**. Berdasarkan perhitungan pada dataset pengujian, seluruh item relevan yang menjadi acuan evaluasi berhasil tercakup dalam lima rekomendasi teratas.

### 7.3 Interpretasi Hasil

Hasil evaluasi menunjukkan bahwa model dapat menghasilkan rekomendasi pada dataset yang digunakan. Namun, jumlah item yang tercatat hanya lima dan data yang digunakan masih sintetis. Oleh karena itu, hasil ini merupakan evaluasi awal dan belum cukup untuk menyimpulkan performa model pada pengguna sebenarnya.

## 8. Pengujian Fitur Aplikasi

Pengujian dilakukan untuk memeriksa tampilan rekomendasi pada kondisi pengguna yang berbeda serta memeriksa data rekomendasi pada Supabase.

### 8.1 Pengujian pada Sisi Customer

1. Customer melihat bagian Rekomendasi untuk Kamu

![alt text](<rekomendasi produk ai [login].gif>)

2. Pengguna baru tanpa riwayat melihat Produk Terpopuler 

![alt text](<user baru tanpa riwayat.gif>)

### 8.2 Pengujian pada Sisi Owner

3. Status AI ditampilkan pada halaman Owner dan jumlah interaksi ditampilkan

![alt text](image-18.png)

5. Daftar produk populer ditampilkan 

![alt text](image-19.png)

### 8.3 Pengujian Data Supabase

6. Memeriksa jumlah data pada tabel rekomendasi

![alt text](image-20.png)

7. Memeriksa jumlah data pada tabel produk populer

![alt text](image-21.png)

8. Memeriksa jumlah data pada tabel pemetaan user 

![alt text](image-22.png)

Query yang digunakan:

```sql
select count(*) from public.rekomendasi;

select count(*) from public.produk_populer;

select count(*) from public.pemetaan_user;
```


## 9. Keterbatasan Sistem

Beberapa keterbatasan pada tahap pengembangan saat ini adalah:

1. Model masih menggunakan data sintetis.
2. Jumlah item pada evaluasi yang tercatat masih terbatas, yaitu lima item.
3. Metrik evaluasi belum menggambarkan performa model pada populasi pelanggan sebenarnya.
4. Pengumpulan data interaksi pengguna nyata masih perlu dikembangkan dan dievaluasi.
5. Performa rekomendasi perlu diuji kembali setelah tersedia dataset interaksi yang lebih representatif.

## 10. Rencana Pengembangan

Pengembangan selanjutnya dapat dilakukan melalui:

1. Mengumpulkan data interaksi pengguna dengan persetujuan dan perlindungan privasi yang sesuai.
2. Mengembangkan dataset yang lebih beragam.
3. Melatih ulang dan mengevaluasi model menggunakan data yang lebih representatif.
4. Membandingkan metrik evaluasi dari beberapa eksperimen.
5. Menguji konsistensi hasil rekomendasi setelah data rekomendasi diperbarui.

## 11. Kesimpulan

Fitur AI rekomendasi produk pada aplikasi VapeStore telah memiliki alur pengembangan awal menggunakan TensorFlow Lite, Python, dan Supabase. Berdasarkan berkas evaluasi `metrics.json`, model memperoleh Precision@5 sebesar 0,40 dan Recall@5 sebesar 1,00 pada dataset yang digunakan, dengan 20 pengguna pengujian dari total 22 pengguna dan lima item.

Hasil tersebut menunjukkan bahwa proses evaluasi awal telah dijalankan. Namun, karena dataset saat ini masih sintetis dan jumlah item masih terbatas, hasilnya belum dapat dijadikan gambaran performa rekomendasi pada pelanggan sebenarnya.

Pengembangan berikutnya akan difokuskan pada pengumpulan data interaksi yang lebih representatif, pengujian ulang model, dan penyempurnaan sistem rekomendasi agar hasilnya semakin relevan.