# SIGMA-Green

**Sistem Informasi Green Mandiri dan Audit** — aplikasi web penilaian mandiri untuk membantu pelaku usaha pariwisata mengukur kesiapan menuju praktik *Green Tourism* (pariwisata berkelanjutan) secara cepat, terukur, dan gratis.

Proyek ini dibuat sebagai bagian dari **UAS Green Tourism — Kelompok 3 TRPL1D**.

---

## Fitur Utama

- **Audit Mandiri 3 Sektor Usaha** — pertanyaan dan bobot otomatis menyesuaikan pilihan sektor:
  - Akomodasi (Hotel / Homestay / Vila)
  - Kuliner (Kafe / Restoran)
  - Destinasi / Operator Tur
- **Perhitungan Skor Berbobot (DSS)** — 12 indikator terbagi dalam 4 pilar dengan skala nilai `0–2`.
- **Laporan Hasil & Tingkat Kesiapan** — menampilkan indeks persentase, rincian kesiapan per pilar, dan status sertifikasi (**Bronze**, **Silver**, atau **Gold**).
- **Checklist Aksi Perbaikan Prioritas** — mengurutkan indikator yang belum maksimal (*Prioritas Tinggi* untuk nilai `0`, *Peningkatan* untuk nilai `1`) lengkap dengan progres yang tersimpan otomatis.
- **Penyimpanan Lokal** — riwayat audit dan progres checklist tersimpan di `localStorage` peramban (data tidak dikirim ke server).
- **Simulasi Cepat** — tombol *Isi contoh jawaban* untuk mencoba alur audit dan melihat contoh laporan.
- **Cetak / Simpan PDF** — tampilan cetak dioptimalkan melalui `@media print`.
- **Tautan Konsultasi WhatsApp** — kirim ringkasan hasil audit atau jadwalkan sesi review dengan sekali klik.
- **Desain Responsif** — mendukung layar desktop, tablet, dan mobile dengan navigasi hamburger serta *scroll-spy* menu aktif.

---

## Metode Penilaian (DSS)

Setiap pilar memiliki **3 pertanyaan** (skor mentah maksimal `6` per pilar). Jawaban bernilai:
- `0` — Belum diterapkan
- `1` — Sebagian atau uji coba
- `2` — Sudah konsisten

### Bobot Pilar per Sektor

| Pilar | Akomodasi | Kuliner | Destinasi |
|---|---:|---:|---:|
| Sampah dan Kemasan | 1x | **1.5x** | 1x |
| Energi dan Air | **1.5x** | 1x | 1x |
| Ekonomi dan Budaya Lokal | 1x | **1.2x** | **1.2x** |
| Perlindungan Ekosistem | 1x | 1x | **1.5x** |
| **Total Skor Maksimal Terbobot** | **27.0** | **28.2** | **28.2** |

### Rumus Indeks Kesiapan

```text
Indeks (%) = (Σ (skor pilar × bobot pilar) / Σ (6 × bobot pilar)) × 100
```

> Nilai angka besar pada laporan dibulatkan ke bawah (`Math.floor`).

### Tingkatan Skor

| Tingkat | Rentang Skor | Keterangan |
|---|---|---|
| 🥉 **Bronze Eco-Starter** | 0% – 49% | Tahap awal, fokus membenahi dasar pengelolaan sampah dan energi |
| 🥈 **Silver Green Partner** | 50% – 79% | Cukup siap, sedang dalam transisi hijau |
| 🥇 **Gold Sustainable Champion** | 80% – 100% | Sangat siap, layak dipromosikan sebagai teladan Green Tourism |

---

## Cara Menjalankan

Aplikasi ini bersifat statis (tanpa *build step* atau instalasi dependensi):

1. Unduh atau *clone* repositori ini.
2. Buka file `index.html` langsung di browser, **atau**
3. Jalankan lewat ekstensi **Live Server** di Visual Studio Code agar lebih nyaman saat pengembangan.

---

## Struktur Folder

```text
SIGMA-Green/
├── index.html          # Struktur halaman utama
├── README.md           # Dokumentasi proyek
├── css/
│   ├── base.css        # Reset, tipografi, warna, grid, komponen dasar
│   ├── layout.css      # Header, navigasi, hero, section landing, footer, responsive
│   ├── audit.css       # Styling form identitas, pilar, dan kuesioner audit
│   └── report.css      # Styling laporan hasil audit & aturan cetak (@media print)
├── js/
│   └── script.js       # Logika kuis, perhitungan DSS, localStorage, menu & scroll-spy
└── img/
    ├── hero.png        # Ilustrasi bagian hero
    ├── logo.png        # Logo utama header
    ├── logoWhite.jpeg  # Favicon
    └── menu.svg        # Ikon tombol menu mobile
```

---

## Teknologi yang Digunakan

- **HTML5**
- **CSS3** (Flexbox, CSS Grid, `@media` queries, `@media print`)
- **JavaScript (Vanilla)** — DOM manipulation, `localStorage`, *scroll-spy*
- **Google Fonts** — *Bricolage Grotesque* dan *DM Sans*

---

## Tim Pengembang

**Kelompok 3 — TRPL1D (Green Tourism)**

- *Nama Anggota 1* — NIM
- *Nama Anggota 2* — NIM
- *Nama Anggota 3* — NIM
- *Nama Anggota 4* — NIM
*(Silakan lengkapi sesuai anggota kelompok)*
