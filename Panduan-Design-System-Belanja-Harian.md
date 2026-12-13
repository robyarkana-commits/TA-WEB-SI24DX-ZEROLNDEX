# Panduan Design System — Aplikasi "Belanja Harian"

**Versi:** 1.0 (Prototype MVP)
**Platform:** Mobile-first (Android/iOS), frame acuan 390 × 844
**Sumber:** PRD Aplikasi Pencatatan Belanja Harian dan Prompt Google Stitch
**Bahasa UI:** Indonesia

Dokumen ini adalah acuan tunggal untuk keputusan visual: warna, tipografi, spasi, komponen, state, dan pola layar. Gunakan sebagai referensi saat membuat wireframe, menyempurnakan hasil Google Stitch, dan mengimplementasikan prototype.

---

## 1. Prinsip Desain

Prinsip ini diturunkan dari masalah utama di PRD (barang terlupakan, belanja tidak terstruktur, kurang perencanaan, lupa jadwal, sulit evaluasi) dan dari persona Dina (35, ibu rumah tangga) dan Raka (21, mahasiswa).

| Prinsip | Arti dalam desain | Alasan (dari PRD) |
| --- | --- | --- |
| **Cepat dibuat** | Form minimal (4 isian), barang boleh ditambah belakangan. | Raka butuh daftar "sederhana dan cepat dibuat" (FR-02). |
| **Terbaca sekilas** | Progres, status, dan total biaya terlihat tanpa membuka detail. | Dina berbelanja sambil bergerak; layar sering dilihat sekilas. |
| **Jujur soal angka** | Barang tanpa harga tidak pernah tampil sebagai Rp0. Estimasi selalu diberi keterangan. | FR-05.4, FR-05.5. |
| **Aman dari salah ketuk** | Aksi merusak (hapus, selesaikan) selalu lewat konfirmasi. | FR-08.7, FR-10.3, EC-14, EC-16. |
| **Hangat dan praktis** | Nuansa ramah, bukan aplikasi keuangan yang kaku. Bukan toko online. | Non-goals: tanpa pembayaran, katalog, peta. |
| **Satu tangan** | Aksi utama berada di area jempol (bawah layar). | Konteks belanja di pasar atau toko. |

---

## 2. Warna

### 2.1 Palet utama

| Token | Hex | Penggunaan |
| --- | --- | --- |
| `primary` | `#2E7D32` | Tombol utama, progress bar, checkbox aktif, ikon tab aktif. |
| `primary-light` | `#43A047` | Hover/pressed ringan, ilustrasi, aksen dekoratif. Jangan dipakai sebagai latar teks putih berukuran kecil. |
| `primary-container` | `#E8F5E9` | Latar chip "Aktif", highlight kartu Jadwal Terdekat. |
| `on-primary` | `#FFFFFF` | Teks dan ikon di atas `primary`. |
| `accent` | `#F59E0B` | Ikon lonceng/pengingat, indikator peringatan (fill, bukan teks). |
| `accent-container` | `#FEF3C7` | Latar banner peringatan, chip "Jadwal terlewat". |
| `on-accent` | `#92400E` | Teks dan ikon di atas `accent-container` atau teks peringatan di atas putih. |

### 2.2 Warna status daftar (FR-02.9)

| Status | Chip latar | Chip teks | Keterangan |
| --- | --- | --- | --- |
| **Aktif** | `#E8F5E9` | `#2E7D32` | Daftar sedang berjalan. |
| **Selesai** | `#ECEFF1` | `#455A64` | Masuk riwayat, tampilan read-only. |
| **Dibatalkan** | `#FDECEA` | `#C62828` | Pengingat nonaktif, tampilan redup. |
| **Jadwal terlewat** | `#FEF3C7` | `#92400E` | Masih aktif tapi melewati jadwal (rekomendasi OQ-03). |

### 2.3 Warna netral dan semantik

| Token | Hex | Penggunaan |
| --- | --- | --- |
| `background` | `#F8FAF5` | Latar layar. |
| `surface` | `#FFFFFF` | Kartu, bottom sheet, dialog, input. |
| `outline` | `#E0E5DA` | Garis pemisah, border input default. |
| `text-primary` | `#1B1F1A` | Judul dan isi utama. |
| `text-secondary` | `#5B645A` | Lokasi, tanggal, keterangan. |
| `text-disabled` | `#9AA39A` | Item sudah dibeli, kontrol nonaktif. |
| `error` | `#C62828` | Pesan validasi, tombol hapus. |
| `error-container` | `#FDECEA` | Latar pesan error. |
| `scrim` | `#000000` pada 40% | Latar belakang dialog dan bottom sheet. |

### 2.4 Aturan pemakaian warna

1. **Satu aksi utama per layar** memakai `primary` solid.
2. Warna tidak boleh menjadi satu-satunya pembeda status. Selalu sertakan teks ("Aktif", "Selesai") atau ikon.
3. `accent` (#F59E0B) kontrasnya rendah di atas putih, jadi **jangan dipakai untuk teks**. Untuk teks peringatan gunakan `on-accent` (#92400E).
4. Teks putih hanya di atas `primary` (#2E7D32), bukan `primary-light`.
5. Target kontras: teks biasa minimal 4.5:1, teks besar dan ikon fungsional minimal 3:1. Rasio di dokumen ini adalah perkiraan, jadi verifikasi ulang dengan alat pemeriksa kontras sebelum finalisasi.

---

## 3. Tipografi

**Font utama:** Plus Jakarta Sans (alternatif: Poppins). Fallback: system sans-serif.
Angka nominal Rupiah memakai **tabular figures** agar kolom harga rata.

| Peran | Ukuran / Line height | Berat | Contoh penggunaan |
| --- | --- | --- | --- |
| Display | 28 / 36 | Bold (700) | Angka total estimasi di kartu ringkasan. |
| Headline | 22 / 28 | Bold (700) | Judul layar ("Riwayat Belanja"), sapaan Beranda. |
| Title | 18 / 24 | SemiBold (600) | Nama daftar pada kartu dan app bar, judul bottom sheet. |
| Body | 16 / 24 | Regular (400) | Nama barang, isi dialog, teks input. |
| Body small | 14 / 20 | Regular (400) | Lokasi, tanggal, rincian "5 kg × Rp15.000". |
| Label | 14 / 20 | Medium (500) | Teks tombol, chip, label field, tab bar. |
| Caption | 12 / 16 | Regular (400) | Disclaimer estimasi, helper text, pesan validasi. |

Aturan:
- Teks isi tidak lebih kecil dari 14 px; hanya caption yang 12 px.
- Nama daftar dan lokasi dipotong dengan ellipsis maksimal 2 baris di kartu.
- Nominal Rupiah selalu rata kanan di baris barang.

---

## 4. Spasi, Grid, dan Bentuk

### 4.1 Skala spasi (kelipatan 4)

`4 · 8 · 12 · 16 · 20 · 24 · 32 · 48`

| Konteks | Nilai |
| --- | --- |
| Margin layar kiri dan kanan | 16 |
| Jarak antar kartu | 12 |
| Padding dalam kartu | 16 |
| Jarak antar bagian (section) | 24 |
| Jarak label ke field | 8 |

### 4.2 Radius dan elevasi

| Elemen | Radius | Elevasi |
| --- | --- | --- |
| Kartu | 16 | Bayangan lembut (blur 8, offset-y 2, opasitas 8%) |
| Tombol | 12 | Tanpa bayangan (flat) |
| Input | 12 | Tanpa bayangan, border 1 px `outline` |
| Chip | Penuh (pill) | Tanpa bayangan |
| Bottom sheet | 24 (sudut atas) | Dengan scrim |
| Dialog | 20 | Dengan scrim |
| FAB | 16 | Bayangan sedang |

### 4.3 Ukuran sentuh

- Target ketuk minimal **48 × 48 px** (checkbox, ikon app bar, tombol stepper).
- Jarak antar target ketuk minimal 8 px.

---

## 5. Ikonografi

Gaya: line icon sederhana, stroke 1.5–2 px, sudut membulat (misal Material Symbols Rounded atau Lucide).

| Konsep | Ikon |
| --- | --- |
| Daftar belanja / app | Keranjang belanja |
| Lokasi toko | Toko (store) |
| Tanggal | Kalender |
| Waktu | Jam |
| Pengingat | Lonceng (`bell`), `bell-off` untuk nonaktif |
| Sudah dibeli | Centang |
| Tambah | Plus |
| Menu lainnya | Tiga titik vertikal |
| Peringatan | Segitiga dengan tanda seru |
| Beranda / Riwayat | Rumah / Jam dengan panah balik (history) |

Ukuran: 24 px standar, 20 px di dalam chip, 48 px untuk ilustrasi empty state minimum.

---

## 6. Komponen

### 6.1 Tombol

| Varian | Tampilan | Dipakai untuk |
| --- | --- | --- |
| **Primary** | Latar `primary`, teks putih, tinggi 48, lebar penuh bila aksi utama layar | "Simpan Daftar", "Selesaikan Belanja", "Simpan" |
| **Secondary (outlined)** | Border `primary`, teks `primary`, latar transparan | "+ Tambah Barang", "Kembali Belanja" |
| **Text** | Hanya teks `primary` | "Nanti Saja", "Batal", "Cara mengaktifkan" |
| **Destructive** | Latar `error`, teks putih | "Hapus", "Hapus Barang" |
| **FAB** | Latar `primary`, ikon + label "Buat Daftar" | Beranda |

State: default, pressed (gelap 8%), disabled (latar `outline`, teks `text-disabled`), loading (spinner kecil menggantikan label).

### 6.2 Kartu daftar belanja (Beranda)

Isi, dari atas ke bawah:
1. Baris atas: **nama daftar** (Title) dan **chip status** di kanan.
2. Lokasi dengan ikon toko (Body small, `text-secondary`).
3. Tanggal dan jam dengan ikon kalender/jam.
4. Progress bar dan teks "2/5 barang".
5. Total estimasi (Label, `text-primary`), rata kanan.

Kartu **Jadwal Terdekat** memakai latar `primary-container` dan border `primary` 1 px agar menonjol. Seluruh kartu dapat diketuk menuju detail.

### 6.3 Kartu ringkasan (Beranda, FR-01.7)

- Label "Total estimasi daftar aktif" (Body small).
- Nominal memakai Display, `primary`.
- Keterangan "3 daftar aktif" (Caption).
- Bila ada barang tanpa harga, tampilkan baris kecil `on-accent`: "Beberapa barang belum memiliki harga".

### 6.4 Baris barang (Detail Daftar)

Susunan horizontal: **checkbox** (kiri) · blok teks · **subtotal** (kanan).

| State | Tampilan |
| --- | --- |
| Belum dibeli | Teks `text-primary`, checkbox kosong dengan border `outline` tebal. |
| Sudah dibeli | Checkbox terisi `primary` dengan centang putih, nama barang dicoret dan `text-disabled`. |
| Tanpa harga | Baris kedua "Harga belum diisi" dalam `on-accent`; **tidak ada** subtotal (tidak menampilkan Rp0). |
| Tertekan lama / geser | Opsi Edit dan Hapus (swipe atau menu). |

Format baris kedua: `5 kg × Rp15.000` (Body small, `text-secondary`). Subtotal di kanan: `Rp75.000` (Label, tabular).

Kelompokkan dengan header "Belum dibeli (3)" dan "Sudah dibeli (2)" sesuai FR-03.10 dan FR-04.3.

### 6.5 Progress belanja (FR-04.4, FR-04.5)

- Bar tinggi 8, radius penuh, trek `outline`, isi `primary`.
- Teks di atas bar: "2/5 barang" (Title).
- Teks di bawah: "2 barang sudah dibeli, 3 barang belum dibeli" (Body small).
- Saat 5/5: bar tetap `primary` dan teks berubah menjadi "Semua barang sudah dibeli".

### 6.6 Chip status

Tinggi 28, padding horizontal 12, teks Label 12–14 px. Warna mengikuti tabel di bagian 2.2. Selalu disertai teks.

### 6.7 Input dan form

| Elemen | Aturan |
| --- | --- |
| Text field | Tinggi 56, label di atas (bukan hanya placeholder), border 1 px `outline`, fokus: border 2 px `primary`. |
| Field wajib | Tanda bintang pada label atau teks "(wajib)". |
| Error | Border `error`, pesan Caption berwarna `error` di bawah field, disertai ikon. |
| Helper text | Caption `text-secondary` di bawah field. |
| Date/time picker | Field tampil seperti text field dengan ikon kalender/jam; membuka picker bawaan sistem. |
| Toggle pengingat | Switch Material; aktif `primary`. Helper: "Pengingat dikirim 15 menit sebelum jadwal". |
| Stepper kuantitas | Tombol − dan + 48 px, nilai di tengah, nilai minimum lebih dari 0. |
| Satuan | Chip pilihan (kg, pcs, liter, paket) ditambah opsi "Lainnya" untuk input bebas (OQ-10). |
| Harga | Prefix "Rp", keyboard numerik, format ribuan otomatis. |

### 6.8 Bottom sheet

- Dipakai untuk **Tambah/Edit Barang** dan konfirmasi **Selesaikan Belanja**.
- Handle bar di atas, radius atas 24, padding 16–24.
- Tombol utama di bagian bawah sheet, lebar penuh.
- Di sheet Tambah/Edit Barang tampilkan pratinjau langsung: "Subtotal: Rp75.000".

### 6.9 Dialog

- Untuk konfirmasi singkat (hapus daftar). Lebar maksimal 320.
- Judul Title, isi Body, dua tombol: aksi aman (Text) dan aksi utama.
- Aksi menghapus memakai tombol Destructive.

### 6.10 Banner peringatan

Latar `accent-container`, ikon `on-accent`, teks `on-accent`, radius 12, padding 12. Dipakai untuk:
- "Pengingat tidak aktif — izin notifikasi belum diberikan" + tautan "Cara mengaktifkan".
- "Pengingat gagal dijadwalkan" + tombol "Coba Lagi".

### 6.11 Bar total biaya (sticky di Detail Daftar)

- Menempel di atas tombol aksi bawah, latar `surface`, garis atas `outline`.
- Baris 1: "Total estimasi" (kiri) dan nominal (kanan, Title, `primary`).
- Baris 2 (jika ada): "1 barang belum memiliki estimasi harga" (Caption, `on-accent`).
- Baris 3: disclaimer "Estimasi berdasarkan harga yang kamu masukkan dan bisa berbeda dari harga sebenarnya." (Caption, `text-secondary`). Wajib ada (FR-05.5).

### 6.12 Navigasi

- **Bottom navigation** dua tab: Beranda, Riwayat. Tab aktif: ikon dan label `primary` dengan indikator pill `primary-container`.
- **App bar** di layar dalam: panah kembali, judul (Title), menu tiga titik bila perlu.
- Bottom navigation disembunyikan pada layar form dan detail agar fokus pada tombol aksi.

### 6.13 Empty state

Susunan vertikal, rata tengah: ilustrasi keranjang flat (hijau + oranye lembut) → judul (Title) → deskripsi satu kalimat (Body, `text-secondary`) → satu tombol CTA.

| Konteks | Judul | CTA |
| --- | --- | --- |
| Beranda kosong | Belum ada daftar belanja | Buat Daftar Baru |
| Detail tanpa barang | Belum ada barang | Tambah Barang |
| Riwayat kosong | Belum ada riwayat belanja | Buat Daftar Baru |

### 6.14 Notifikasi (mockup)

Judul "Waktunya belanja!", isi "Jangan lupa daftar belanja {nama daftar} di {lokasi}." Ikon aplikasi keranjang hijau. Ketukan membuka Detail Daftar terkait (FR-07.9).

---

## 7. Pola Layar

Setiap layar dipetakan ke requirement di PRD.

| Layar | Isi utama | FR terkait |
| --- | --- | --- |
| **Beranda** | Sapaan + tanggal, kartu ringkasan, Jadwal Terdekat, daftar aktif, FAB, tautan Riwayat | FR-01 |
| **Buat / Edit Daftar** | Nama, lokasi, tanggal, waktu, toggle pengingat, tombol Simpan | FR-02, FR-06, FR-07.5 |
| **Detail Daftar** | App bar + menu, kartu info, kartu progres, daftar barang, bar total, tombol Tambah Barang dan Selesaikan Belanja | FR-03, FR-04, FR-05, FR-08 |
| **Tambah / Edit Barang** | Nama, stepper kuantitas, satuan, harga opsional, pratinjau subtotal | FR-03 |
| **Konfirmasi Selesai** | Daftar barang belum dibeli, dua tombol | FR-08.7, EC-14 |
| **Konfirmasi Hapus** | Dialog dengan tombol Destructive | FR-10.3, EC-16 |
| **Riwayat** | Kartu daftar selesai (nama, lokasi, tanggal, total) | FR-09 |
| **Detail Riwayat** | Versi read-only dengan status per barang | FR-09.7, EC-20 |
| **Izin Notifikasi** | Bottom sheet permintaan izin, banner status | FR-07.8, EC-12, EC-13 |

Alur utama untuk pengujian: Beranda → Buat Daftar → Detail Daftar → Tambah Barang → Centang barang → Selesaikan Belanja → Riwayat → Detail Riwayat.

---

## 8. State dan Failure State

Setiap komponen interaktif perlu dirancang untuk state di bawah ini (sesuai bagian Edge Case di PRD).

| State | Perlakuan visual | Referensi |
| --- | --- | --- |
| **Empty** | Ilustrasi + teks + CTA (lihat 6.13) | EC-03, EC-17, EC-18 |
| **Validasi** | Border dan pesan `error` di bawah field, fokus otomatis ke field pertama yang salah | EC-01, 02, 04, 05, 06, 10 |
| **Izin notifikasi ditolak** | Banner `accent-container`, toggle pengingat nonaktif | EC-12 |
| **Pengingat gagal** | Banner + tombol "Coba Lagi" | EC-13 |
| **Konfirmasi** | Dialog atau bottom sheet dengan scrim | EC-14, EC-16 |
| **Belanja belum lengkap** | Daftar barang belum dibeli di sheet konfirmasi | EC-14 |
| **Jadwal terlewat** | Chip "Jadwal terlewat" (`accent-container`), daftar tetap aktif | OQ-03 |
| **Dibatalkan** | Chip merah, tampilan redup, toggle pengingat nonaktif, teks "Pengingat dinonaktifkan" | FR-07.7 |
| **Selesai** | Chip abu-abu, read-only, tanpa tombol edit | EC-20 |
| **Gagal menyimpan** | Snackbar `error`: "Data gagal disimpan. Coba lagi." dengan aksi "Coba Lagi" | Persistence failure |
| **Loading** | Skeleton kartu abu-abu (`outline`), bukan spinner layar penuh | Umum |

---

## 9. Format Data dan Microcopy

### 9.1 Format tampilan

| Data | Format | Contoh |
| --- | --- | --- |
| Mata uang | `Rp` + angka, titik sebagai pemisah ribuan, tanpa desimal, tanpa spasi | `Rp75.000` |
| Tanggal | Hari singkat, tanggal, bulan singkat, tahun | `Sen, 30 Nov 2026` |
| Waktu | 24 jam | `08:00` |
| Progres | `{selesai}/{total} barang` | `2/5 barang` |
| Rincian barang | `{qty} {satuan} × Rp{harga}` | `5 kg × Rp15.000` |
| Kuantitas desimal | Koma desimal bila perlu | `0,5 kg` |

### 9.2 Nada bahasa

- Sapaan akrab tapi sopan: **kamu**, bukan "Anda" atau "lo/gue".
- Kalimat pendek, kata kerja di depan pada tombol: "Simpan Daftar", "Tambah Barang".
- Pesan error menjelaskan cara memperbaiki: "Kuantitas harus lebih dari 0".
- Hindari istilah teknis ("null", "invalid", "error").

### 9.3 Daftar teks penting

| Konteks | Teks |
| --- | --- |
| Sapaan Beranda | Halo! Siap belanja hari ini? |
| Validasi nama | Nama daftar wajib diisi |
| Validasi lokasi | Lokasi belanja wajib diisi |
| Validasi jadwal | Jadwal tidak boleh di waktu yang sudah lewat |
| Validasi kuantitas | Kuantitas harus lebih dari 0 |
| Validasi harga | Harga tidak boleh negatif |
| Barang tanpa harga | Harga belum diisi |
| Disclaimer | Estimasi berdasarkan harga yang kamu masukkan dan bisa berbeda dari harga sebenarnya. |
| Konfirmasi selesai | Selesaikan belanja? Masih ada {n} barang yang belum ditandai dibeli. |
| Konfirmasi hapus | Hapus daftar belanja? Daftar dan pengingat terkait akan dihapus. Tindakan ini tidak dapat dibatalkan. |

---

## 10. Aksesibilitas

- Kontras warna sesuai bagian 2.4.
- Target sentuh minimal 48 px.
- Status tidak hanya dibedakan oleh warna; selalu ada teks atau ikon.
- Checkbox barang harus memiliki label aksesibilitas, misalnya "Beras, 5 kg, belum dibeli".
- Dukung ukuran font sistem hingga 130% tanpa teks terpotong pada tombol dan field.
- Urutan fokus mengikuti urutan baca: judul → info → daftar → aksi.
- Pesan validasi dibacakan oleh pembaca layar saat muncul.

---

## 11. Gerak (Motion)

Prototype cukup memakai animasi ringan dan fungsional.

| Interaksi | Animasi | Durasi |
| --- | --- | --- |
| Centang barang | Checkbox terisi, teks dicoret, progress bar bergeser halus | 200 ms |
| Bottom sheet | Naik dari bawah dengan ease-out | 250 ms |
| Dialog | Fade + scale 0.95 → 1 | 150 ms |
| Pindah layar | Geser horizontal standar platform | 250 ms |
| Total estimasi berubah | Angka transisi halus (cross-fade) | 150 ms |

Hindari animasi dekoratif berlebihan. Hormati pengaturan "kurangi gerakan" bila tersedia.

---

## 12. Token Ringkas (untuk implementasi)

```css
:root {
  /* Color */
  --primary: #2E7D32;
  --primary-light: #43A047;
  --primary-container: #E8F5E9;
  --on-primary: #FFFFFF;
  --accent: #F59E0B;
  --accent-container: #FEF3C7;
  --on-accent: #92400E;
  --error: #C62828;
  --error-container: #FDECEA;
  --info-container: #ECEFF1;
  --on-info: #455A64;

  --background: #F8FAF5;
  --surface: #FFFFFF;
  --outline: #E0E5DA;
  --text-primary: #1B1F1A;
  --text-secondary: #5B645A;
  --text-disabled: #9AA39A;

  /* Shape */
  --radius-card: 16px;
  --radius-button: 12px;
  --radius-input: 12px;
  --radius-chip: 999px;
  --radius-sheet: 24px;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;

  /* Type */
  --font-family: "Plus Jakarta Sans", "Poppins", system-ui, sans-serif;
}
```

---

## 13. Checklist Review Desain

Gunakan sebelum desain dianggap final.

**Konsistensi**
- [ ] Semua layar memakai token warna, tipografi, dan radius di dokumen ini.
- [ ] Hanya ada satu tombol primary per layar.
- [ ] Teks UI seluruhnya berbahasa Indonesia.

**Kesesuaian PRD**
- [ ] Barang tanpa harga tidak menampilkan Rp0 (FR-05.4).
- [ ] Disclaimer estimasi tampil di Detail Daftar (FR-05.5).
- [ ] Jumlah barang tanpa harga ditampilkan (FR-05.7).
- [ ] Progres "x/y barang" tampil di kartu dan detail (FR-04.4, FR-04.5).
- [ ] Konfirmasi tersedia untuk hapus dan selesaikan (FR-08.7, FR-10.3).
- [ ] Semua empty state dan failure state di bagian 8 sudah dibuat.
- [ ] Status Aktif, Selesai, Dibatalkan dapat dibedakan (FR-02.9).
- [ ] Tidak ada elemen peta, GPS, pembayaran, atau katalog produk (non-goals).

**Kualitas**
- [ ] Kontras teks dan tombol sudah diperiksa.
- [ ] Target sentuh minimal 48 px.
- [ ] Layar diuji pada lebar 360 dan 412 px selain 390 px.
- [ ] Teks tidak terpotong pada ukuran font besar.

---

## 14. Catatan dan Keputusan Terbuka yang Berpengaruh pada Desain

| Open Question | Asumsi desain saat ini | Dampak jika berubah |
| --- | --- | --- |
| OQ-01 Waktu pengingat | 15 menit sebelum jadwal | Teks helper di toggle pengingat; mungkin perlu dropdown pilihan waktu. |
| OQ-03 Jadwal terlewat | Tetap aktif dengan chip "Jadwal terlewat" | Chip dan warna peringatan di kartu. |
| OQ-05 Harga per satuan atau total | Harga per satuan | Label field, rincian "5 kg × Rp15.000", dan pratinjau subtotal. |
| OQ-06 Login | Tanpa login | Tidak ada layar onboarding atau profil. |
| OQ-08 Harga aktual | Tidak ada di MVP | Jika masuk MVP, perlu field dan tampilan perbandingan di Detail Riwayat. |
| OQ-10 Satuan | Chip pilihan + input bebas | Komponen pemilih satuan. |
