# Proposal — CEK JODOH! (Primbon Jodoh Jawa)

## Apa ini
Web app mobile-first yang menghitung kecocokan jodoh menurut **Primbon Jawa (Petungan Jodoh)** dari tanggal lahir dua orang. Bukan kuis acak, bukan ramalan tebak-tebakan: hitungannya deterministik dan bisa dicek langkah demi langkah — weton → neptu → total neptu → bagi 8 → kategori (Pegat, Ratu, Jodoh, Topo, Tinari, Padu, Sujanan, Pesthi).

## Kenapa ide ini mengejutkan
- Orang Indonesia tiap hari googling "primbon jodoh", tapi kalkulator yang ada di luar sana cuma menampilkan satu kata hasil tanpa menjelaskan apa-apa. Yang ini **membuka dapurnya**: tiap langkah hitungan ditampilkan, tabel neptu bisa dilihat, dan ada fitur lanjutannya yang tidak dimiliki kalkulator lain.
- Fitur yang bikin beda: **pencari hari baik menikah** (rumus primbon: total neptu + neptu hari calon, dibagi 5, sisa 3 — dicari otomatis 60 hari ke depan), **watak masing-masing** dari hari + pasaran, **riwayat pasangan tersimpan**, dan **kartu hasil siap kirim WA**.
- Sudut pandang: "ilmu tua, dihitung jujur, dijelaskan terang-terangan" — bukan mistis-mistisan, tapi budaya yang dihormati dengan perhitungan yang transparan.

## Kenapa bentuk web app (bukan npm/game)
- Butuh interaksi dua orang + tanggal lahir + hasil visual (meter skor, kartu) — web app paling pas.
- Semua hitungan deterministik client-side, tanpa backend, tanpa login, tanpa data keluar dari HP user.
- Potensi dibagikan tinggi (cek jodoh itu aktivitas sosial: pasangan, gebetan, teman sekantor).

## Kenapa tanpa backend
Hitungan weton/neptu murni aritmetika tanggal. Data (tabel neptu, 8 kategori, watak) statis. localStorage cukup untuk riwayat. Backend hanya menambah biaya tanpa nilai.

## Fitur (konkret)
1. Input dua orang: nama + tanggal lahir (date input + tombol "contoh" sekali tap).
2. Kartu weton masing-masing: hari + pasaran + neptu + watak hari + watak pasaran.
3. Panel "Cara hitungnya": langkah 1-2-3 dengan angka nyata (transparan, bisa diverifikasi manual).
4. Hasil: kategori besar (nama + arti + saran), meter skor kecocokan animasi, badge nuansa (sangat baik / baik / waspada).
5. Hari baik menikah: 5 tanggal terdekat (60 hari ke depan) yang lolos rumus sisa-3, lengkap dengan weton hari itu.
6. Ensiklopedia 8 kategori: tap tiap kategori untuk baca artinya (tanpa perlu isi tanggal).
7. Riwayat pasangan di localStorage: simpan, buka ulang, hapus. Maks 12 entri.
8. Bagikan hasil: salin teks hasil format WA + tombol kirim via wa.me.
9. Delight: confetti + animasi meter untuk hasil baik (Ratu/Jodoh/Pesthi), animasi stagger saat hasil muncul, pola batik SVG orisinal sebagai aksen.

## Uji standar TERCENGANG
- "Kalau Junan lihat jam 5 pagi, senyum kaget atau 'oh'?" — Senyum kaget: "kok kepikiran bikin primbon jodoh lengkap sampai hari baik nikah". Lolos.
- "Apakah ini sekelas kata-angka/Berani Resign?" — Bukan: 8 fitur saling nyambung, state bertahan (riwayat), alur end-to-end, data nyata terverifikasi. Lolos.

## Data & kebenaran (ground truth)
- Neptu hari: Minggu 5, Senin 4, Selasa 3, Rabu 7, Kamis 8, Jumat 6, Sabtu 9.
- Neptu pasaran: Legi 5, Pahing 9, Pon 7, Wage 4, Kliwon 8.
- Jangkar pasaran: 17 Agustus 1945 = Legi (terverifikasi silang di package daily_weton: 1 Jan 1970 = Kamis Wage, cocok dengan kalender Jawa independen).
- Metode bagi-8 (Primbon Betaljemur Adammakna; Wikipedia "Petungan Jodho" + lifepathcodex): total neptu mod 8 → 1 Pegat, 2 Ratu, 3 Jodoh, 4 Topo, 5 Tinari, 6 Padu, 7 Sujanan, 0 Pesthi.
- Rumus hari baik: (total neptu + neptu tanggal calon) mod 5 == 3.
- Watak hari & pasaran: diringkas dari tafsir primbon populer (dipakai ulang dari package daily_weton, sudah terverifikasi 2026-10-19).
- Disclaimer wajib tampil: primbon adalah tradisi budaya, bukan kepastian nasib; hasil dibaca sebagai bahan renungan, bukan vonis.

## IP check
Semua aset visual orisinal: pola batik digambar sebagai SVG/CSS sendiri, tidak ada gambar pihak ketiga, tidak ada karakter berlisensi. Teks primbon ditulis ulang dengan bahasa sendiri dari pakem umum (bukan salinan kitab).

## Keputusan sadar (yang TIDAK dibuat)
- Tidak ada mode "berdasarkan nama" (aksara Jawa Ha-Na-Ca-Ra-Ka): butuh transliterasi nama Latin → aksara yang rawan salah; cukup weton yang deterministik.
- Tidak ada metode bagi-9/bagi-4/bagi-10: satu metode yang paling populer (bagi-8) saja supaya hasil tidak membingungkan; dicantumkan di catatan bahwa primbon punya beberapa metode.
- Tidak ada login/sinkronisasi cloud: riwayat lokal saja.
