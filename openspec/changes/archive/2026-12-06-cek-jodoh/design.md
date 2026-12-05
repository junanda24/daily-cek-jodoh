# Design — CEK JODOH!

## Visual direction
Mode: **Operate** (tool yang menyelesaikan tugas) dengan sentuhan **Persuade** di hero: orang datang untuk satu jawaban — "kami cocok nggak?" — jadi jawaban harus besar, jelas, dan langsung terlihat.

Dunia visual: **Jawa klasik yang hangat, bukan mistis gelap**. Krem kertas lontar sebagai latar, marun tua + emas sebagai aksen, pola batik kawung/parang sebagai SVG orisinal (digambar sendiri, pola geometris sederhana, opacity rendah). Tipografi: serif display untuk judul kategori (nuansa kitab), sans bersih untuk isi.

Catatan override palet dari ui-ux-pro-max `--design-system`: mesin menyarankan navy profesional + hijau. Ditolak dengan sadar — brief (alat budaya Jawa) menang atas palet generik. Struktur yang dipakai dari mesin: hierarki jelas, stagger 300–450ms ease back.out, kontras 4.5:1, touch target 44px, hormati reduced-motion.

## Token
- `--bg`: #FBF6EC (krem lontar)
- `--surface`: #FFFDF7
- `--ink`: #2B1B12 (cokelat tua)
- `--muted`: #6B5B4C
- `--maroon`: #7A1F1F (aksen utama)
- `--gold`: #B98A1D (aksen kedua)
- `--good`: #2E7D32, `--warn`: #B45309, `--bad`: #9E2B25
- Font display: Georgia/"Times New Roman" serif (tanpa dependensi font eksternal agar artifact mandiri); body: system sans.

## Struktur (artifact static single-file, ARCHITECTURE.md §1)
```
index.html   # struktur + mounting point
styles.css   # token → komponen → responsive
app.js       # state → render → events
```
Satu objek `state` (form, hasil, riwayat, tab ensiklopedia). Logic bisnis di fungsi bernama murni (`wetonOf`, `neptuOf`, `kategoriJodoh`, `cariHariBaik`, `skorKategori`). localStorage hanya lewat modul `store`. Tidak ada namespace pollution global (IIFE).

## State — lima keranjang (ARCHITECTURE.md §2)
1. **Lokal**: input form, tab aktif, kategori ensiklopedia yang dibuka.
2. **URL**: tidak dipakai (tidak ada state shareable yang butuh deep-link).
3. **Server state**: tidak ada (tanpa backend).
4. **Global client UI**: toast "Tersalin" (sementara, lokal saja).
5. **Form**: validasi di edge saat submit (tanggal kosong / masa depan).

## Alur layar (satu halaman, scroll)
1. Hero: judul "CEK JODOH!", subjudul satu kalimat, pola batik, tombol "Mulai Cek".
2. Form dua kartu (A & B): nama + tanggal lahir + weton preview live saat tanggal dipilih.
3. Tombol "Cek Jodoh" besar → hasil.
4. Hasil: kategori raksasa + meter skor animasi + arti + saran + confetti bila baik.
5. Panel "Cara hitungnya" (langkah 1-2-3 + tabel neptu, collapsible).
6. Kartu weton + watak masing-masing pihak.
7. Hari baik menikah: 5 tanggal (chip tanggal + weton).
8. Aksi: Salin hasil / Kirim via WhatsApp.
9. Riwayat pasangan (list + buka ulang + hapus).
10. Ensiklopedia 8 kategori (grid, tap → detail).
11. Footer: disclaimer + sumber metode (Primbon Betaljemur Adammakna, metode bagi-8) + catatan "bukan kepastian nasib".

## Animasi
- Stagger hasil: kartu muncul berurutan 60ms, ease back.out(1.4), durasi ~400ms.
- Meter skor: lebar mengisi 0 → skor dalam 900ms ease-out.
- Confetti: ~60 partikel div/canvas, jatuh 1,8 detik, hanya untuk Ratu/Jodoh/Pesthi.
- Reduced motion: semua animasi dimatikan via media query + cek JS.

## Anti-AI-slop (copy)
Bahasa Indonesia natural, kalimat pendek, tanpa kata "seamless/transformative/tapestry" dan kawan-kawan. Tidak ada klaim tanpa dasar ("terbukti ilmiah" dilarang — ini tradisi). Setiap klaim numerik berasal dari tabel di atas.
