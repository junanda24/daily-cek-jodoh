# CEK JODOH! — Primbon Jodoh Jawa

Web app mobile-first yang menghitung kecocokan jodoh menurut **Primbon Jawa
(Petungan Jodoh)** dari tanggal lahir dua orang. Bukan kuis acak: hitungannya
deterministik dan dibuka langkah demi langkah — weton → neptu → total neptu
→ bagi 8 → kategori (Pegat, Ratu, Jodoh, Topo, Tinari, Padu, Sujanan,
Pesthi). Bonusnya: pencari **hari baik menikah**, watak masing-masing dari
hari + pasaran, riwayat pasangan tersimpan, dan kartu hasil siap kirim WA.

Project harian #52 program "1 Hari 1 Project" (2026-12-06).

## Kenapa ide ini dipilih

- **Efek kejut:** orang Indonesia tiap hari googling "primbon jodoh", tapi
  kalkulator yang ada cuma menampilkan satu kata hasil tanpa menjelaskan
  apa-apa. Yang ini membuka dapurnya: tiap langkah hitungan ditampilkan,
  tabel neptu bisa dicek, dan ada fitur lanjutan yang tidak dimiliki
  kalkulator lain.
- **Ilmu tua, dihitung jujur:** weton dihitung dari jangkar yang
  terverifikasi (17 Agustus 1945 = Jumat Legi), bukan ditebak.
- **Aktivitas sosial:** cek jodoh itu dilakukan berdua — pasangan, gebetan,
  teman sekantor — jadi hasil yang bisa dibagikan itu penting.

## Fitur

- Input dua pihak: nama + tanggal lahir, tombol "Isi contoh" sekali tap,
  validasi tanggal kosong / masa depan dengan pesan di dekat field
- Kartu weton masing-masing: hari + pasaran + neptu + watak hari + watak
  pasaran
- Panel "Cara hitungnya": langkah 1-2-3 dengan angka nyata + tabel neptu
  hari & pasaran (collapsible)
- Hasil: kategori besar + meter skor animasi (0–100) + label nuansa
  (Sangat Serasi / Serasi, Ada Catatan / Perlu Dirawat) + arti + saran
- Hari baik menikah: 5 tanggal pertama dalam 60 hari ke depan yang lolos
  rumus primbon (total neptu + neptu hari itu, dibagi 5, sisa 3)
- Ensiklopedia 8 kategori: tap kartu untuk baca arti + saran, tanpa perlu
  isi tanggal
- Riwayat pasangan di localStorage (maks 12, yang lama terhapus otomatis):
  tap untuk buka ulang, hapus per entri, hapus semua
- Bagikan hasil: salin teks format WhatsApp (toast "Tersalin") + kirim
  via wa.me
- Delight: confetti untuk kategori Ratu/Jodoh/Pesthi, animasi stagger,
  hormat `prefers-reduced-motion`
- Mobile-first (tanpa scroll horizontal di 375px), tombol ≥ 44px, kontras
  ≥ 4.5:1, pola batik kawung SVG orisinal, tanpa gambar pihak ketiga

## Rumus (ground truth, jangan diubah sembarangan)

- Jangkar pasaran: **17 Agustus 1945 = Legi**, siklus
  Legi → Pahing → Pon → Wage → Kliwon, selisih hari mod 5.
  Terverifikasi silang: 1 Januari 1970 = Kamis Wage (cocok dengan kalender
  Jawa independen).
- Neptu hari: Minggu 5, Senin 4, Selasa 3, Rabu 7, Kamis 8, Jumat 6,
  Sabtu 9.
- Neptu pasaran: Legi 5, Pahing 9, Pon 7, Wage 4, Kliwon 8.
- Kategori (metode bagi-8, Primbon Betaljemur Adammakna): total neptu
  mod 8 → 1 Pegat, 2 Ratu, 3 Jodoh, 4 Topo, 5 Tinari, 6 Padu, 7 Sujanan,
  0 Pesthi.
- Skor: Ratu 96, Jodoh 92, Pesthi 90, Tinari 82, Topo 68, Padu 58,
  Sujanan 42, Pegat 30.
- Hari baik: (total neptu + neptu tanggal calon) mod 5 == 3.

Contoh cek: Bima 1996-05-14 (Selasa Wage, neptu 7) + Sari 1998-11-02
(Senin Legi, neptu 9) → total 16, sisa 0 → **Pesthi, skor 90**.

## Cara pakai

1. Buka link app di HP.
2. Isi nama + tanggal lahir dua orang (atau tekan "Isi contoh").
3. Tekan "Cek Jodoh" — hasil, cara hitung, watak, dan hari baik muncul.
4. Salin hasil atau kirim via WhatsApp; riwayat tersimpan otomatis.

## Menjalankan dari source

Tidak butuh build tool — satu file HTML statis:

```bash
# Buka langsung di browser
open src/index.html
# atau sajikan lewat server statis apa pun, misal:
python3 -m http.server -d src 8080
```

## Tech stack

- HTML + CSS + JavaScript murni (tanpa framework, tanpa backend)
- localStorage untuk riwayat (`cekjodoh-riwayat`)
- Google Fonts (Playfair Display + Plus Jakarta Sans) dengan fallback
  sistem bila offline

## Struktur folder

```
2026-12-06-cek-jodoh/
├── README.md
├── openspec/changes/2026-12-06-cek-jodoh/
│   ├── proposal.md
│   ├── design.md
│   ├── tasks.md
│   └── specs/cek-jodoh/spec.md
├── openspec/changes/archive/2026-12-06-cek-jodoh/   # arsip change selesai
├── src/
│   └── index.html        # app lengkap (hasil export artifact)
└── tests/
    └── verify.js         # verifikasi mandiri jsdom (32/32 hijau)
```

## Link hasil

- App: artifact `cek-jodoh` (link kartu di pengantar)
- Repo: https://github.com/junanda24/daily-cek-jodoh
- Rilis: 2026-12-06

## Catatan / temuan saat build

- Metode bagi-8 dipakai karena paling populer dan paling banyak dirujuk
  (Wikipedia "Petungan Jodho", Primbon Betaljemur Adammakna). Ada tradisi
  lain (bagi-9/bagi-4) yang sengaja tidak dipakai supaya hasil tidak
  membingungkan; dicantumkan di catatan app.
- Mode "jodoh berdasarkan nama" (aksara Jawa Ha-Na-Ca-Ra-Ka) sengaja tidak
  dibuat: transliterasi nama Latin → aksara rawan salah; weton yang
  deterministik lebih bisa dipertanggungjawabkan.
- Verifikasi mandiri menemukan satu kerapuhan nyata: `confetti()` memanggil
  `canvas.getContext("2d")` tanpa guard — kalau ctx null, error menghentikan
  `simpanRiwayat()` yang dipanggil setelahnya sehingga riwayat tidak
  tersimpan. Diperbaiki dengan guard `if (!canvas) return; if (!ctx)
  return;` (edit artifact, terverifikasi 2026-12-06). Test jsdom
  `tests/verify.js` 32/32 hijau, 0 error — termasuk jangkar 1945-08-17
  (Jumat Legi 11), 1970-01-01 (Kamis Wage 12), total 26 → Ratu,
  total 29 → Tinari, dan semua 5 hari baik lolos rumus sisa-3.
- Disclaimer tampil di app: primbon adalah tradisi budaya Jawa, bukan
  kepastian nasib; hasil dibaca sebagai bahan renungan, bukan vonis.
