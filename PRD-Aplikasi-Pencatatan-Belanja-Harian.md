# PRD — Aplikasi Pencatatan Belanja Harian

**Status:** Draft PRD — Prototype MVP
**Platform:** Mobile-first (Android/iOS)
**Target:** Individu & rumah tangga
**Konteks:** Prototype tugas kuliah

---

## 1. Problem Statement

Individu dan rumah tangga sering kali melakukan belanja kebutuhan sehari-hari tanpa perencanaan daftar barang yang terstruktur. Hal ini menyebabkan barang yang seharusnya dibeli terlupakan, pembelian yang tidak diperlukan, kesulitan mengatur kebutuhan berdasarkan tempat belanja, dan kurangnya gambaran mengenai total pengeluaran sebelum belanja dilakukan.

Pengguna yang berbelanja di beberapa lokasi, seperti pasar, minimarket, toko kelontong, atau supermarket, juga berpotensi kesulitan memisahkan kebutuhan belanja berdasarkan lokasi tujuan. Selain itu, pengguna dapat lupa waktu belanja yang telah direncanakan sehingga aktivitas belanja tidak berjalan sesuai jadwal.

**Permasalahan utama:**

- **Barang terlupakan:** pengguna tidak memiliki daftar belanja yang terorganisir dan mudah dipantau.
- **Belanja tidak terstruktur:** barang kebutuhan tercampur antara beberapa lokasi belanja.
- **Kurangnya perencanaan:** pengguna kesulitan memperkirakan jumlah barang dan anggaran sebelum berbelanja.
- **Lupa jadwal:** pengguna dapat melewatkan waktu belanja yang sudah direncanakan.
- **Sulit mengevaluasi belanja:** pengguna tidak memiliki rekam jejak daftar belanja yang telah diselesaikan.

**Solusi:** Aplikasi pencatatan belanja harian yang memungkinkan pengguna membuat daftar belanja berdasarkan lokasi tujuan, menentukan jadwal belanja, mencatat barang beserta kuantitas dan estimasi harga, menandai barang yang telah dibeli, serta menyimpan riwayat belanja.

Aplikasi menyediakan pengingat otomatis berdasarkan jadwal yang ditentukan pengguna, dengan tujuan membantu aktivitas belanja menjadi lebih terencana, terstruktur, dan mudah dievaluasi.

---

## 2. Target User + 2 Persona

### Target user

- **Target utama:** Individu dan rumah tangga yang secara rutin membeli kebutuhan sehari-hari dan membutuhkan alat untuk merencanakan, mengorganisir, serta mencatat aktivitas belanja.
- **Target sekunder:** Mahasiswa, pekerja, individu yang tinggal sendiri, serta pengguna yang ingin mengontrol anggaran belanja.

### Persona 1 — Ibu rumah tangga / pengelola kebutuhan keluarga (persona utama)

**Dina, 35 tahun** — Pengelola kebutuhan rumah tangga

**Karakteristik**

- Belanja kebutuhan rumah tangga beberapa kali dalam seminggu.
- Berbelanja di pasar, minimarket, dan toko langganan.
- Membutuhkan pengelolaan daftar belanja yang praktis.

**Pain points**

- Sering lupa membeli beberapa barang.
- Daftar belanja tersebar di catatan kertas atau pesan WhatsApp.
- Sulit memperkirakan total biaya belanja.
- Sering harus mengingat sendiri jadwal belanja.

**Kebutuhan**

- Daftar belanja berdasarkan lokasi.
- Checklist barang.
- Estimasi biaya belanja.
- Pengingat jadwal.
- Riwayat belanja.

### Persona 2 — Mahasiswa / individu yang tinggal sendiri (persona sekunder)

**Raka, 21 tahun** — Mahasiswa yang mengelola kebutuhan pribadi

**Karakteristik**

- Belanja kebutuhan pribadi mingguan.
- Memiliki anggaran terbatas.
- Menggunakan smartphone untuk aktivitas sehari-hari.

**Pain points**

- Sering membeli barang di luar kebutuhan.
- Tidak mengetahui estimasi total biaya sebelum belanja.
- Lupa membeli barang yang sudah direncanakan.
- Tidak memiliki catatan pengeluaran belanja sebelumnya.

**Kebutuhan**

- Daftar belanja sederhana dan cepat dibuat.
- Estimasi harga barang.
- Checklist belanja.
- Pengingat otomatis.
- Catatan belanja sebelumnya.

---

## 3. Goals dan Non-goals

### Goals

1. Memungkinkan pengguna membuat daftar belanja berdasarkan lokasi tujuan.
2. Memungkinkan pengguna menentukan jadwal belanja dan menerima pengingat otomatis.
3. Memudahkan pengguna memantau barang melalui checklist.
4. Membantu pengguna memperkirakan total biaya belanja.
5. Menyimpan riwayat belanja untuk referensi aktivitas belanja sebelumnya.
6. Menyediakan antarmuka mobile-first yang sederhana dan mudah digunakan.
7. Mendemonstrasikan alur utama aplikasi secara lengkap pada prototype tugas kuliah.

### Non-goals

Fitur berikut tidak termasuk dalam target MVP:

- Integrasi harga produk secara real-time dari toko, supermarket, atau pasar.
- Integrasi e-commerce atau marketplace.
- Pembayaran digital dan transaksi langsung.
- Peta, GPS, navigasi, atau pencarian lokasi otomatis.
- Sistem stok barang atau inventaris toko.
- Multi-user collaboration atau berbagi daftar belanja secara langsung.
- Sinkronisasi harga antar toko.
- Sistem rekomendasi produk berbasis AI.
- Loyalty program atau membership toko.
- Analisis pengeluaran kompleks dan laporan finansial.
- Integrasi backend atau cloud yang wajib untuk prototype.
- Integrasi akun pihak ketiga.

Non-goals ini ditetapkan untuk menjaga MVP tetap sederhana dan sesuai konteks prototype akademik. Jika implementasi berubah menjadi aplikasi produksi, sebagian batasan dapat ditinjau kembali.

---

## 4. User Stories

| ID | User story | Prioritas |
| --- | --- | --- |
| US-01 | Sebagai pengguna, saya ingin membuat daftar belanja baru supaya kebutuhan belanja saya dapat terorganisir. | Must-have |
| US-02 | Sebagai pengguna, saya ingin memberikan nama daftar belanja supaya saya dapat membedakan setiap daftar. | Must-have |
| US-03 | Sebagai pengguna, saya ingin menentukan lokasi tujuan belanja supaya barang yang akan dibeli dapat dikelompokkan berdasarkan tempat. | Must-have |
| US-04 | Sebagai pengguna, saya ingin menambahkan barang ke daftar belanja supaya saya dapat mencatat kebutuhan yang akan dibeli. | Must-have |
| US-05 | Sebagai pengguna, saya ingin menentukan kuantitas barang supaya jumlah kebutuhan dapat direncanakan. | Must-have |
| US-06 | Sebagai pengguna, saya ingin mencatat estimasi harga barang supaya saya dapat memperkirakan biaya belanja. | Must-have |
| US-07 | Sebagai pengguna, saya ingin menandai barang yang telah dibeli supaya saya dapat mengetahui barang mana yang belum terpenuhi. | Must-have |
| US-08 | Sebagai pengguna, saya ingin menentukan tanggal dan waktu belanja supaya aktivitas belanja dapat direncanakan. | Must-have |
| US-09 | Sebagai pengguna, saya ingin menerima notifikasi pengingat supaya saya tidak lupa melakukan belanja. | Must-have |
| US-10 | Sebagai pengguna, saya ingin melihat total estimasi biaya daftar belanja supaya saya dapat menyesuaikan belanja dengan anggaran. | Must-have |
| US-11 | Sebagai pengguna, saya ingin menyelesaikan daftar belanja supaya daftar yang telah selesai dapat disimpan sebagai riwayat. | Must-have |
| US-12 | Sebagai pengguna, saya ingin melihat riwayat belanja supaya saya dapat mengetahui kebutuhan yang pernah saya beli. | Must-have |
| US-13 | Sebagai pengguna, saya ingin mengedit daftar belanja supaya saya dapat menyesuaikan kebutuhan sebelum atau selama belanja. | Must-have |
| US-14 | Sebagai pengguna, saya ingin menghapus barang atau daftar belanja supaya catatan yang tidak lagi dibutuhkan dapat dibersihkan. | Must-have |
| US-15 | Sebagai pengguna, saya ingin menyalin daftar belanja sebelumnya supaya saya tidak perlu memasukkan barang yang sama berulang kali. | Nice-to-have |

---

## 5. Daftar Fitur — MVP / V2 / Nanti

### MVP — Prototype versi pertama

| Fitur | Deskripsi |
| --- | --- |
| Dashboard | Menampilkan ringkasan daftar belanja aktif, jadwal terdekat, dan akses cepat membuat daftar. |
| Manajemen daftar belanja | Membuat, mengedit, menghapus, dan menyelesaikan daftar. |
| Lokasi belanja | Menambahkan nama lokasi tujuan belanja secara manual. |
| Manajemen barang | Menambahkan nama barang, kuantitas, satuan, dan estimasi harga. |
| Checklist belanja | Menandai barang yang sudah dibeli. |
| Estimasi biaya | Menghitung subtotal per barang dan total estimasi daftar. |
| Jadwal belanja | Mengatur tanggal dan waktu belanja. |
| Notifikasi pengingat | Menampilkan pengingat berdasarkan jadwal belanja. |
| Riwayat belanja | Menampilkan daftar belanja yang telah diselesaikan. |
| Detail riwayat | Melihat isi, lokasi, jadwal, dan estimasi biaya dari daftar sebelumnya. |
| Empty state | Menampilkan kondisi saat pengguna belum memiliki daftar, barang, atau riwayat. |
| Status daftar | Menampilkan status daftar belanja yang aktif, selesai, atau dibatalkan. |

### V2 — Pengembangan lanjutan

| Fitur | Deskripsi |
| --- | --- |
| Salin daftar sebelumnya | Membuat daftar baru berdasarkan daftar lama. |
| Template daftar | Template kebutuhan rutin seperti bulanan, mingguan, atau kebutuhan dapur. |
| Kategori barang | Mengelompokkan barang berdasarkan kategori. |
| Filter dan pencarian | Mencari daftar belanja atau barang berdasarkan nama, lokasi, dan periode. |
| Anggaran belanja | Menentukan anggaran maksimum untuk daftar belanja. |
| Harga aktual | Mencatat harga aktual setelah belanja dan membandingkannya dengan estimasi. |
| Pengingat tambahan | Pengingat sebelum jadwal dan pengingat lanjutan yang dapat dikonfigurasi. |
| Grafik pengeluaran | Visualisasi pengeluaran belanja per minggu atau bulan. |
| Perbandingan harga | Membandingkan harga yang dicatat pengguna pada beberapa lokasi berbeda. |

### Nanti — Future development

| Fitur | Deskripsi |
| --- | --- |
| Kolaborasi keluarga | Daftar belanja bersama dan pembaruan antar anggota keluarga. |
| Sinkronisasi cloud | Sinkronisasi data lintas perangkat. |
| Peta dan GPS | Integrasi lokasi belanja dengan peta. |
| Rekomendasi belanja | Saran barang berdasarkan riwayat dan pola belanja. |
| Integrasi toko | Integrasi katalog dan harga produk toko. |
| Integrasi pembayaran | Pembayaran digital melalui penyedia layanan. |
| AI assistant | Membantu menyusun daftar belanja berdasarkan kebutuhan atau menu. |
| Barcode scanner | Memasukkan produk dengan memindai barcode. |

---

## 6. Functional Requirement Detail per Fitur MVP

Requirement berikut merupakan spesifikasi perilaku yang harus dapat ditunjukkan pada prototype, bukan sekadar daftar elemen UI.

### FR-01 — Dashboard

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-01.1 | Sistem harus menampilkan ringkasan daftar belanja aktif milik pengguna. | Must |
| FR-01.2 | Sistem harus menampilkan daftar belanja dengan jadwal terdekat. | Must |
| FR-01.3 | Sistem harus menampilkan nama daftar, lokasi belanja, tanggal, dan status. | Must |
| FR-01.4 | Sistem harus menyediakan akses untuk membuat daftar belanja baru. | Must |
| FR-01.5 | Sistem harus menyediakan navigasi menuju riwayat belanja. | Must |
| FR-01.6 | Sistem harus menampilkan empty state jika belum ada daftar belanja. | Must |
| FR-01.7 | Sistem harus menampilkan ringkasan total estimasi biaya dari daftar aktif, jika data tersedia. | Must |

### FR-02 — Membuat dan Mengelola Daftar Belanja

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-02.1 | Pengguna harus dapat membuat daftar belanja baru. | Must |
| FR-02.2 | Pengguna harus dapat memberikan nama daftar belanja. | Must |
| FR-02.3 | Pengguna harus dapat mengisi nama lokasi tujuan belanja. | Must |
| FR-02.4 | Pengguna harus dapat mengatur tanggal dan waktu belanja. | Must |
| FR-02.5 | Pengguna harus dapat mengedit nama daftar, lokasi, dan jadwal. | Must |
| FR-02.6 | Pengguna harus dapat menghapus daftar belanja yang belum selesai. | Must |
| FR-02.7 | Pengguna harus dapat membatalkan daftar belanja. | Must |
| FR-02.8 | Daftar belanja baru harus memiliki status aktif. | Must |
| FR-02.9 | Sistem harus membedakan daftar aktif, selesai, dan dibatalkan. | Must |

**Input minimum pembuatan daftar:**

- Nama daftar belanja.
- Nama lokasi tujuan belanja.
- Tanggal belanja.
- Waktu belanja.

Barang dapat ditambahkan setelah daftar dibuat, sehingga proses pembuatan daftar tidak harus mengharuskan pengguna memasukkan semua barang sekaligus.

### FR-03 — Manajemen Barang

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-03.1 | Pengguna harus dapat menambahkan barang ke dalam daftar belanja. | Must |
| FR-03.2 | Pengguna harus dapat mengisi nama barang. | Must |
| FR-03.3 | Pengguna harus dapat mengisi kuantitas barang. | Must |
| FR-03.4 | Pengguna harus dapat mengisi satuan barang, misalnya kg, pcs, liter, atau paket. | Must |
| FR-03.5 | Pengguna dapat memasukkan estimasi harga per satuan barang. | Must |
| FR-03.6 | Pengguna dapat menambahkan barang tanpa mengisi estimasi harga. | Must |
| FR-03.7 | Pengguna harus dapat mengedit nama, kuantitas, satuan, dan harga barang. | Must |
| FR-03.8 | Pengguna harus dapat menghapus barang dari daftar. | Must |
| FR-03.9 | Sistem harus menampilkan subtotal estimasi barang apabila harga tersedia. | Must |
| FR-03.10 | Sistem harus menampilkan barang yang belum dibeli dan sudah dibeli secara terpisah atau melalui status visual. | Must |

**Contoh input barang:**

| Nama barang | Kuantitas | Satuan | Estimasi harga |
| --- | --- | --- | --- |
| Beras | 5 | kg | Rp75.000 |
| Telur | 1 | kg | Rp30.000 |
| Minyak goreng | 2 | liter | Rp36.000 |
| Gula | 1 | kg | Rp17.000 |

> Catatan: pada contoh di atas, kolom "Estimasi harga" tampak sebagai harga total, sedangkan FR-03.5 dan FR-05 menetapkan harga **per satuan**. Hal ini terkait OQ-05; sesuaikan contoh atau keputusan agar konsisten.

### FR-04 — Checklist Belanja

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-04.1 | Pengguna harus dapat menandai barang sebagai sudah dibeli. | Must |
| FR-04.2 | Pengguna harus dapat mengembalikan barang ke status belum dibeli. | Must |
| FR-04.3 | Sistem harus membedakan barang yang sudah dibeli dan belum dibeli secara visual. | Must |
| FR-04.4 | Sistem harus menampilkan progres belanja berdasarkan jumlah barang yang telah ditandai selesai. | Must |
| FR-04.5 | Sistem harus menampilkan jumlah barang selesai dan jumlah barang keseluruhan. | Must |
| FR-04.6 | Checklist harus tetap tersimpan ketika pengguna keluar dari detail daftar. | Must |

**Contoh progres:**

> **Belanja kebutuhan dapur**
> 2/5 barang
> 2 barang sudah dibeli, 3 barang belum dibeli.

### FR-05 — Estimasi Harga dan Biaya

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-05.1 | Pengguna dapat memasukkan estimasi harga per satuan barang. | Must |
| FR-05.2 | Sistem harus menghitung subtotal barang berdasarkan kuantitas dikalikan harga per satuan. | Must |
| FR-05.3 | Sistem harus menghitung total estimasi biaya berdasarkan seluruh barang dengan harga yang tersedia. | Must |
| FR-05.4 | Barang tanpa harga tidak boleh dianggap memiliki harga aktual Rp0. | Must |
| FR-05.5 | Sistem harus menampilkan informasi bahwa estimasi harga merupakan input pengguna dan dapat berbeda dari harga aktual. | Must |
| FR-05.6 | Sistem harus memperbarui total estimasi ketika harga atau kuantitas berubah. | Must |
| FR-05.7 | Sistem harus menampilkan jumlah barang yang belum memiliki estimasi harga. | Must |

**Rumus perhitungan:**

```
Subtotal       = Kuantitas × Harga per satuan
Total estimasi = Σ Subtotal barang dengan harga tersedia
```

Total estimasi hanya mencakup barang yang memiliki input harga. Sistem tidak mengambil data harga dari toko atau pasar secara otomatis.

### FR-06 — Jadwal Belanja

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-06.1 | Pengguna harus dapat menentukan tanggal belanja. | Must |
| FR-06.2 | Pengguna harus dapat menentukan waktu belanja. | Must |
| FR-06.3 | Sistem harus menampilkan jadwal pada detail daftar belanja. | Must |
| FR-06.4 | Pengguna harus dapat mengubah jadwal belanja. | Must |
| FR-06.5 | Sistem harus menyesuaikan pengingat ketika jadwal berubah. | Must |
| FR-06.6 | Sistem harus membatasi jadwal belanja agar tidak diatur pada waktu yang sudah lewat. | Must |
| FR-06.7 | Sistem harus menyimpan jadwal sebagai bagian dari daftar belanja. | Must |

### FR-07 — Notifikasi Pengingat

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-07.1 | Sistem harus menyediakan pengingat otomatis berdasarkan jadwal belanja. | Must |
| FR-07.2 | Pengingat harus terkait dengan daftar belanja tertentu. | Must |
| FR-07.3 | Notifikasi harus menampilkan nama daftar belanja dan lokasi tujuan. | Must |
| FR-07.4 | Notifikasi harus dikirim pada waktu pengingat yang telah ditentukan sistem atau pengguna, sesuai konfigurasi yang disepakati. | Must |
| FR-07.5 | Pengguna harus dapat mengaktifkan atau menonaktifkan pengingat untuk suatu daftar. | Must |
| FR-07.6 | Perubahan jadwal harus memperbarui jadwal notifikasi. | Must |
| FR-07.7 | Daftar yang selesai atau dibatalkan tidak boleh mengirim pengingat belanja berikutnya. | Must |
| FR-07.8 | Sistem harus menangani kondisi izin notifikasi tidak diberikan. | Must |
| FR-07.9 | Notifikasi harus dapat dibuka menuju detail daftar belanja terkait. | Must |

**Contoh notifikasi** (contoh prototype, bukan notifikasi sistem yang benar-benar dikirim):

> **Belanja Harian** — Pengingat belanja
> **Waktunya belanja!**
> Jangan lupa daftar belanja kebutuhan dapur di Pasar Tugu.

Waktu pengingat sebelum jadwal belanja belum ditetapkan. Rekomendasi default perlu disepakati pada bagian Open Questions.

### FR-08 — Menyelesaikan Daftar Belanja

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-08.1 | Pengguna harus dapat menyelesaikan daftar belanja. | Must |
| FR-08.2 | Sistem harus menyediakan aksi penyelesaian daftar belanja. | Must |
| FR-08.3 | Sistem harus menyimpan daftar yang diselesaikan ke riwayat. | Must |
| FR-08.4 | Sistem harus menyimpan barang, kuantitas, harga estimasi, lokasi, jadwal, dan status checklist pada daftar yang diselesaikan. | Must |
| FR-08.5 | Sistem harus menampilkan status selesai pada daftar. | Must |
| FR-08.6 | Sistem harus menghentikan pengingat aktif terkait daftar yang telah selesai. | Must |
| FR-08.7 | Sistem harus menyediakan opsi menyelesaikan daftar meskipun terdapat barang yang belum ditandai dibeli, dengan konfirmasi pengguna. | Must |

**Alur penyelesaian:**

1. Pengguna membuka daftar belanja.
2. Pengguna menekan tombol **Selesaikan Belanja**.
3. Sistem menampilkan konfirmasi.
4. Jika terdapat barang yang belum dicentang, sistem memberikan informasi bahwa barang belum terpenuhi.
5. Pengguna mengonfirmasi penyelesaian.
6. Sistem mengubah status daftar menjadi selesai.
7. Daftar masuk ke riwayat belanja.

### FR-09 — Riwayat Belanja

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-09.1 | Sistem harus menampilkan daftar belanja yang telah diselesaikan. | Must |
| FR-09.2 | Sistem harus menampilkan nama daftar belanja. | Must |
| FR-09.3 | Sistem harus menampilkan lokasi belanja. | Must |
| FR-09.4 | Sistem harus menampilkan tanggal belanja. | Must |
| FR-09.5 | Sistem harus menampilkan total estimasi biaya. | Must |
| FR-09.6 | Pengguna harus dapat membuka detail riwayat. | Must |
| FR-09.7 | Detail riwayat harus menampilkan barang, kuantitas, harga estimasi, subtotal, dan status checklist. | Must |
| FR-09.8 | Sistem harus menampilkan empty state ketika belum ada riwayat belanja. | Must |

### FR-10 — Menghapus Daftar dan Barang

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-10.1 | Pengguna harus dapat menghapus barang dari daftar aktif. | Must |
| FR-10.2 | Pengguna harus dapat menghapus daftar belanja yang belum selesai. | Must |
| FR-10.3 | Sistem harus meminta konfirmasi sebelum penghapusan daftar. | Must |
| FR-10.4 | Sistem harus memperbarui total estimasi setelah barang dihapus. | Must |
| FR-10.5 | Sistem harus menghapus atau menonaktifkan notifikasi yang terkait dengan daftar yang dihapus. | Must |

---

## 7. Sketsa Data Model

Model data berikut merupakan rancangan konseptual untuk prototype. Implementasi database dapat menyesuaikan teknologi yang digunakan.

### 7.1 Entity: User

| Field | Tipe | Deskripsi |
| --- | --- | --- |
| user_id | UUID / String | Identitas pengguna |
| name | String | Nama pengguna |
| email | String | Email pengguna, jika digunakan |
| created_at | DateTime | Waktu pembuatan akun |

Penggunaan akun belum menjadi requirement MVP. Entitas User disiapkan jika prototype menggunakan simulasi login atau data pengguna.

### 7.2 Entity: ShoppingList

| Field | Tipe | Deskripsi |
| --- | --- | --- |
| list_id | UUID / String | ID daftar belanja |
| user_id | UUID / String | ID pemilik daftar |
| list_name | String | Nama daftar belanja |
| location_name | String | Nama lokasi tujuan |
| shopping_date | Date | Tanggal belanja |
| shopping_time | Time | Waktu belanja |
| reminder_enabled | Boolean | Status pengingat |
| status | Enum | Active, Completed, Cancelled |
| total_estimated_cost | Decimal | Total estimasi biaya |
| created_at | DateTime | Waktu daftar dibuat |
| updated_at | DateTime | Waktu daftar diperbarui |
| completed_at | DateTime / Nullable | Waktu daftar diselesaikan |

### 7.3 Entity: ShoppingItem

| Field | Tipe | Deskripsi |
| --- | --- | --- |
| item_id | UUID / String | ID barang |
| list_id | UUID / String | ID daftar belanja terkait |
| item_name | String | Nama barang |
| quantity | Decimal | Kuantitas barang |
| unit | String | Satuan barang |
| estimated_price | Decimal / Nullable | Harga estimasi per satuan |
| subtotal | Decimal / Nullable | Subtotal estimasi |
| is_purchased | Boolean | Status checklist |
| created_at | DateTime | Waktu barang dibuat |
| updated_at | DateTime | Waktu barang diperbarui |

### 7.4 Entity: Reminder

| Field | Tipe | Deskripsi |
| --- | --- | --- |
| reminder_id | UUID / String | ID pengingat |
| list_id | UUID / String | ID daftar belanja terkait |
| reminder_datetime | DateTime | Waktu pengingat |
| is_enabled | Boolean | Status aktif pengingat |
| notification_status | Enum | Pending, Scheduled, Delivered, Failed, Cancelled |
| created_at | DateTime | Waktu pengingat dibuat |

Reminder dapat diimplementasikan sebagai entitas tersendiri atau sebagai bagian dari ShoppingList, bergantung pada arsitektur aplikasi.

### 7.5 Relasi Data

```mermaid
erDiagram
    USER ||--o{ SHOPPING_LIST : owns
    SHOPPING_LIST ||--o{ SHOPPING_ITEM : contains
    SHOPPING_LIST ||--o| REMINDER : has

    USER {
        string user_id
        string name
        string email
    }
    SHOPPING_LIST {
        string list_id
        string user_id
        string list_name
        string location_name
        date shopping_date
        string status
        decimal total_estimated_cost
    }
    SHOPPING_ITEM {
        string item_id
        string list_id
        string item_name
        decimal quantity
        string unit
        decimal estimated_price
        decimal subtotal
        boolean is_purchased
    }
    REMINDER {
        string reminder_id
        string list_id
        datetime reminder_datetime
        boolean is_enabled
        string notification_status
    }
```

---

## 8. Edge Case dan Failure State

| ID | Kondisi | Perilaku yang diharapkan |
| --- | --- | --- |
| EC-01 | Pengguna membuat daftar tanpa nama. | Sistem menolak penyimpanan dan menampilkan validasi nama wajib diisi. |
| EC-02 | Pengguna tidak mengisi lokasi belanja. | Sistem menolak penyimpanan daftar dan meminta lokasi diisi. |
| EC-03 | Pengguna membuat daftar tanpa barang. | Daftar dapat dibuat, tetapi sistem menampilkan empty state pada detail daftar. |
| EC-04 | Pengguna memasukkan kuantitas 0. | Sistem menolak kuantitas dan meminta nilai lebih dari 0. |
| EC-05 | Pengguna memasukkan kuantitas negatif. | Sistem menolak input. |
| EC-06 | Pengguna memasukkan harga negatif. | Sistem menolak input harga. |
| EC-07 | Barang tidak memiliki harga estimasi. | Barang tetap dapat disimpan; subtotal tidak dihitung dan total estimasi menampilkan informasi bahwa sebagian barang belum memiliki harga. |
| EC-08 | Pengguna mengubah kuantitas barang. | Sistem menghitung ulang subtotal dan total estimasi. |
| EC-09 | Pengguna mengubah harga barang. | Sistem menghitung ulang subtotal dan total estimasi. |
| EC-10 | Pengguna mengubah jadwal ke waktu yang sudah lewat. | Sistem menolak jadwal dan meminta waktu yang valid. |
| EC-11 | Pengguna mengubah jadwal belanja. | Sistem memperbarui pengingat lama dan menjadwalkan ulang pengingat. |
| EC-12 | Pengguna tidak memberikan izin notifikasi. | Sistem menampilkan status pengingat tidak aktif dan instruksi mengaktifkan izin. |
| EC-13 | Notifikasi gagal dijadwalkan. | Sistem menampilkan status pengingat gagal atau tidak aktif, jika kegagalan dapat diketahui oleh aplikasi. |
| EC-14 | Pengguna menyelesaikan daftar dengan barang belum dibeli. | Sistem meminta konfirmasi dan memberi informasi barang yang belum terpenuhi. |
| EC-15 | Pengguna menyelesaikan daftar. | Sistem menyimpan daftar ke riwayat dan menonaktifkan pengingat terkait. |
| EC-16 | Pengguna menghapus daftar yang memiliki pengingat. | Sistem meminta konfirmasi dan menghapus atau membatalkan pengingat terkait. |
| EC-17 | Pengguna membuka riwayat yang masih kosong. | Sistem menampilkan empty state dengan opsi membuat daftar baru. |
| EC-18 | Pengguna membuka detail daftar tanpa barang. | Sistem menampilkan empty state dan opsi menambahkan barang. |
| EC-19 | Pengguna menandai barang selesai kemudian mengubah statusnya kembali. | Sistem memperbarui checklist dan progres secara konsisten. |
| EC-20 | Pengguna membuka daftar yang sudah selesai. | Sistem menampilkan data daftar dalam status selesai, bukan sebagai daftar aktif. |

### Failure state UI yang harus disediakan

- **Empty state:** belum ada daftar, belum ada barang, belum ada riwayat.
- **Validation state:** nama daftar, lokasi, kuantitas, harga, atau jadwal tidak valid.
- **Notification permission state:** izin notifikasi ditolak atau tidak diberikan.
- **Confirmation state:** penghapusan daftar dan penyelesaian daftar.
- **Incomplete shopping state:** barang belum seluruhnya ditandai dibeli.
- **Reminder failure state:** pengingat gagal dijadwalkan atau tidak aktif.
- **Persistence failure state:** data gagal disimpan jika prototype menggunakan penyimpanan nyata.

---

## 9. Success Metrics

Karena proyek merupakan prototype tugas kuliah, metrics ditujukan untuk mengukur kelayakan alur, usability, dan keberhasilan demonstrasi fitur. Metrics bukan klaim keberhasilan produk di pasar.

| Metric | Definisi | Target prototype |
| --- | --- | --- |
| Task completion rate | Persentase responden yang berhasil menyelesaikan tugas pengujian tanpa bantuan. | ≥ 85% |
| Create list success | Persentase responden yang berhasil membuat daftar dengan nama, lokasi, dan jadwal. | ≥ 90% |
| Item management success | Persentase responden yang berhasil menambahkan, mengedit, dan menghapus barang. | ≥ 85% |
| Checklist completion | Persentase responden yang berhasil menggunakan checklist untuk menandai barang dibeli. | ≥ 90% |
| Estimate calculation correctness | Persentase skenario perhitungan estimasi yang menghasilkan nilai sesuai perhitungan manual. | 100% |
| Reminder configuration success | Persentase responden yang berhasil mengatur jadwal dan memahami fungsi pengingat. | ≥ 85% |
| History access success | Persentase responden yang berhasil membuka dan memahami riwayat belanja. | ≥ 85% |
| Usability satisfaction | Skor kepuasan pengguna setelah pengujian prototype. | ≥ 4/5 |
| Critical usability issue | Jumlah masalah usability kritis yang menghambat penyelesaian alur utama. | 0 |

### Skenario pengujian prototype

| No. | Skenario | Kriteria berhasil |
| --- | --- | --- |
| 1 | Membuat daftar belanja baru. | Daftar berhasil dibuat. |
| 2 | Menentukan lokasi tujuan belanja. | Lokasi tersimpan dan ditampilkan. |
| 3 | Menentukan jadwal belanja. | Jadwal tersimpan dan ditampilkan. |
| 4 | Menambahkan barang. | Barang muncul pada daftar. |
| 5 | Mengubah kuantitas barang. | Kuantitas diperbarui. |
| 6 | Memasukkan estimasi harga. | Harga tersimpan dan subtotal dihitung. |
| 7 | Menandai barang dibeli. | Status checklist berubah. |
| 8 | Melihat total estimasi. | Total sesuai data harga yang tersedia. |
| 9 | Menyelesaikan daftar. | Daftar berubah menjadi selesai. |
| 10 | Membuka riwayat belanja. | Daftar yang diselesaikan dapat ditemukan dan dibuka. |

---

## 10. Open Questions

| ID | Pertanyaan | Dampak |
| --- | --- | --- |
| OQ-01 | Apakah pengingat dikirim tepat pada waktu belanja, 15 menit sebelumnya, 30 menit sebelumnya, atau pengguna dapat memilih? | Menentukan konfigurasi reminder dan UX jadwal. |
| OQ-02 | Apakah pengguna boleh mengatur lebih dari satu pengingat untuk satu daftar belanja? | Menentukan kompleksitas pengingat. |
| OQ-03 | Apakah daftar belanja yang telah melewati jadwal tetapi belum selesai tetap ditampilkan sebagai aktif? | Menentukan penanganan jadwal yang terlewat. |
| OQ-04 | Apakah daftar yang telah selesai dapat dibuka kembali dan diubah menjadi aktif? | Menentukan pengelolaan status daftar. |
| OQ-05 | Apakah harga yang dimasukkan pengguna merupakan harga per satuan atau harga total untuk kuantitas barang? | Menentukan struktur input harga dan kalkulasi. |
| OQ-06 | Apakah prototype memerlukan login dan registrasi atau langsung menggunakan pengguna simulasi? | Menentukan alur onboarding dan struktur data. |
| OQ-07 | Apakah data prototype harus tersimpan secara permanen di perangkat atau cukup menggunakan data simulasi? | Menentukan kebutuhan implementasi. |
| OQ-08 | Apakah pengguna perlu mencatat harga aktual setelah belanja, selain estimasi harga sebelum belanja? | Menentukan apakah fitur perbandingan estimasi dan aktual perlu masuk MVP. |
| OQ-09 | Apakah daftar belanja harus dapat diselesaikan meskipun tidak ada barang yang dicentang? | Menentukan aturan penyelesaian daftar. |
| OQ-10 | Apakah satuan barang perlu menggunakan pilihan satuan standar atau input bebas? | Menentukan UX input barang. |

### Rekomendasi keputusan untuk menjaga MVP tetap sederhana

Berikut rekomendasi awal, bukan requirement final yang telah disepakati.

| Aspek | Rekomendasi |
| --- | --- |
| Pengingat | Default 15 menit sebelum jadwal, dengan opsi waktu lain jika memungkinkan. |
| Jumlah pengingat | Satu pengingat per daftar pada MVP. |
| Daftar terlewat | Tetap aktif hingga pengguna menyelesaikan atau membatalkannya. |
| Harga | Harga per satuan, dengan input opsional. |
| Login | Tanpa login untuk prototype awal. |
| Penyimpanan | Local storage atau database lokal agar data dapat dipertahankan. |
| Penyelesaian daftar | Tetap boleh selesai walaupun beberapa barang belum dibeli. |
| Riwayat | Daftar yang selesai masuk riwayat dan dapat dibuka dalam mode detail. |
| Lokasi | Input nama lokasi secara manual, tanpa GPS. |
| Mata uang | Rupiah (IDR). |

---

## Ringkasan Arah Produk

Aplikasi ini berfokus pada perencanaan belanja harian yang sederhana dengan empat fungsi inti:

1. **Organisasi:** mengelompokkan barang berdasarkan lokasi tujuan belanja.
2. **Perencanaan:** menentukan jadwal belanja dan menerima pengingat.
3. **Kontrol:** checklist barang dan estimasi biaya.
4. **Evaluasi:** menyimpan dan melihat riwayat belanja.

MVP tidak perlu menjadi aplikasi belanja online. Fokusnya adalah membantu pengguna merencanakan, mengingat, dan mencatat aktivitas belanja secara terstruktur.
