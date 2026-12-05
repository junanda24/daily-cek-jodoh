# Spec — cek-jodoh

## R1 — Input dua orang
- SHALL: app menerima nama + tanggal lahir untuk dua orang (Pihak A dan Pihak B).
- WHEN pengguna mengisi kedua tanggal lahir lalu menekan "Cek Jodoh", THEN hasil dihitung dan ditampilkan.
- WHEN salah satu tanggal kosong, THEN tombol tidak menghitung dan menampilkan pesan yang jelas di dekat field yang kosong.
- WHEN tanggal lahir di masa depan, THEN ditolak dengan pesan yang jelas.
- SHALL: ada tombol "Isi contoh" yang mengisi dua tanggal contoh sekali tap.

## R2 — Hitung weton & neptu (deterministik)
- SHALL: pasaran dihitung dari jangkar 17 Agustus 1945 = Legi, siklus Legi → Pahing → Pon → Wage → Kliwon, selisih hari mod 5.
- WHEN tanggal 1945-08-17, THEN weton = Jumat Legi, neptu = 6 + 5 = 11.
- WHEN tanggal 1970-01-01, THEN weton = Kamis Wage, neptu = 8 + 4 = 12.
- SHALL: neptu hari mengikuti tabel Minggu 5, Senin 4, Selasa 3, Rabu 7, Kamis 8, Jumat 6, Sabtu 9.
- SHALL: neptu pasaran mengikuti tabel Legi 5, Pahing 9, Pon 7, Wage 4, Kliwon 8.

## R3 — Kategori jodoh (metode bagi-8)
- SHALL: total neptu = neptu A + neptu B, lalu sisa = total mod 8.
- WHEN sisa 1 THEN kategori Pegat; 2 Ratu; 3 Jodoh; 4 Topo; 5 Tinari; 6 Padu; 7 Sujanan; 0 Pesthi.
- WHEN total neptu 26 (contoh: Rabu Legi 12 + Minggu Pahing 14), THEN sisa 2 → Ratu.
- WHEN total neptu 29 (contoh: Kamis Legi 13 + Sabtu Pon 16), THEN sisa 5 → Tinari.
- SHALL: tiap kategori menampilkan nama, arti, dan saran yang ditulis dari pakem umum.

## R4 — Skor kecocokan
- SHALL: tiap kategori memetakan ke skor 0–100 yang konsisten: Ratu 96, Jodoh 92, Pesthi 90, Tinari 82, Topo 68, Padu 58, Sujanan 42, Pegat 30.
- SHALL: skor ditampilkan sebagai meter animasi (mengisi dari 0 ke skor) + label nuansa: ≥85 "Sangat Serasi", 60–84 "Serasi, Ada Catatan", <60 "Perlu Dirawat".

## R5 — Panel cara hitung (transparansi)
- SHALL: hasil menampilkan langkah hitung dengan angka nyata: weton A + neptu A, weton B + neptu B, total, pembagian 8, sisa, kategori.
- SHALL: tabel neptu hari & pasaran bisa dilihat dari panel ini.

## R6 — Watak masing-masing
- SHALL: tiap pihak menampilkan watak hari + watak pasaran (teks dari tafsir primbon populer, sama dengan package daily_weton).

## R7 — Hari baik menikah
- SHALL: dari total neptu pasangan, cari tanggal dalam 60 hari ke depan yang memenuhi (totalNeptu + neptu(tanggal)) mod 5 == 3.
- SHALL: tampilkan 5 tanggal pertama beserta weton dan neptunya.
- WHEN tidak ada tanggal yang lolos dalam 60 hari (tidak mungkin secara matematis — siklus 5 hari pasti ada), THEN tetap ada fallback pesan.

## R8 — Ensiklopedia 8 kategori
- SHALL: daftar 8 kategori bisa dibuka tanpa mengisi tanggal; tap satu kategori menampilkan arti + sarannya.

## R9 — Riwayat pasangan (localStorage)
- SHALL: setiap hasil yang dihitung tersimpan otomatis (nama A, nama B, tanggal, kategori, skor, waktu cek).
- SHALL: riwayat maksimal 12 entri (yang lama terhapus otomatis).
- WHEN pengguna mengetuk entri riwayat, THEN hasil itu dibuka kembali.
- SHALL: tiap entri bisa dihapus; ada tombol "Hapus semua".

## R10 — Bagikan hasil
- SHALL: tombol "Salin hasil" menyalin teks ringkas format WA (nama, weton, total neptu, kategori, skor, link hari baik).
- SHALL: tombol "Kirim via WhatsApp" membuka wa.me dengan teks yang sama (encodeURIComponent).
- WHEN salinan berhasil, THEN tampilkan konfirmasi "Tersalin".

## R11 — Delight & motion
- SHALL: hasil muncul dengan animasi stagger; meter skor menganimasi dari 0.
- SHALL: kategori Ratu/Jodoh/Pesthi memicu confetti sederhana (partikel canvas/CSS, tanpa library eksternal).
- SHALL: `prefers-reduced-motion` dihormati (animasi dimatikan).

## R12 — Aksesibilitas & mobile
- SHALL: semua tombol interaktif minimal 44px, label terlihat, kontras teks ≥ 4.5:1.
- SHALL: layout mobile-first, tanpa horizontal scroll di 375px.
- SHALL: disclaimer primbon tampil di halaman hasil dan di footer.
- SHALL: tidak ada emoji sebagai ikon (pakai SVG inline); tidak ada teks placeholder/lorem ipsum.
