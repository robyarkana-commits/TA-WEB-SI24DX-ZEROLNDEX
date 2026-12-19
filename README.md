# Belanja Harian

Aplikasi pencatatan belanja harian berbasis web (mobile-first) untuk membuat daftar belanja per lokasi, mengatur jadwal dan pengingat, mencentang barang, menghitung estimasi biaya, dan menyimpan riwayat belanja.

Prototype tugas kuliah: [Pemrograman Web / SI 24 Dx].

## Fitur

- Buat, edit, hapus, dan batalkan daftar belanja per lokasi
- Jadwal belanja dengan pengingat (15 menit, 30 menit, 1 jam, atau kustom)
- Checklist barang dan progres belanja
- Estimasi biaya per barang dan total, dengan anggaran maksimum opsional
- Riwayat belanja dengan pencarian dan filter bulan
- Salin daftar dari riwayat

## Teknologi

Next.js, React, Tailwind CSS, lucide-react, dan canvas-confetti. Data disimpan di localStorage browser.

## Cara menjalankan

```bash
git clone https://github.com/robyarkana-commits/TA-WEB-SI24DX-ZEROLNDEX.git
cd TA-WEB-SI24DX-ZEROLNDEX
npm install
npm run dev
```

Lalu buka http://localhost:3000

## Keterbatasan prototype

- Data tersimpan di localStorage, jadi hilang jika data browser dibersihkan.
- Pengingat hanya muncul saat aplikasi sedang terbuka di browser.

## Tim

- Rama Andika (24311025)
- Restu Kurnia Sandi (24311087)
- Robi Arkana (24311137)

## Dokumen

- [PRD](PRD-Aplikasi-Pencatatan-Belanja-Harian.md)
- [Panduan Design System](Panduan-Design-System-Belanja-Harian.md)
