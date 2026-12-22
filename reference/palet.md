# Memilih palet

File ini soal **memilih** warna: dari mana asalnya, cara mencari referensi, membandingkan, dan mengujinya. Setelah dipilih, cara memakainya
(OKLCH, border, bayangan, gradient, mode gelap) ada di [warna.md](warna.md). Alatnya `scripts/palet.py`.

Aturan inti: **palet tanpa alasan belum boleh ditunjukkan.** "Biru karena terpercaya" atau "ungu karena modern" bukan alasan.

## Urutan kerja

### 1. Tulis tugas warnanya
Sebelum menyebut satu hue pun, jawab:
- **Fungsi:** app ini membantu melakukan apa, dan apa yang harus paling menonjol di layar? Kalau kontennya sudah berwarna (foto, video, halaman web,
  peta), antarmukanya tenang dan aksennya sedikit.
- **Situasi pakai:** siang di luar, malam di kasur, delapan jam di kantor? Ini menentukan terang/gelap dan seberapa pekat.
- **Pembeda:** warna apa yang dipakai 3–5 app sejenis? Catat hex-nya untuk `"pesaing"`.
- **Warisan:** warna mana yang sudah dikenali pengguna dan tidak boleh hilang tanpa alasan?
- **Status:** apakah app memakai merah/hijau/kuning sebagai data (trading, stok, kesehatan)? Hue itu jangan jadi aksen.

### 2. Cari referensi sendiri (wajib, jangan dari ingatan)
Kumpulkan **minimal 3 referensi dari minimal 2 jenis** untuk app ini, lalu ukur. Jangan mulai dari generator palet acak atau daftar "tren warna".

| Jenis | Contoh tempat | Yang diambil |
|---|---|---|
| **Benda dari dunia app** (utamakan) | foto benda, tempat, bahan, kemasan, seragam, rambu | warna dan porsinya |
| **Produk nyata**, sejenis dan dari bidang lain | situs resmi, Mobbin, tulisan tim desainnya | peran tiap warna, seberapa sedikit aksennya |
| **Arsip kombinasi** | Sanzo Wada, *A Dictionary of Color Combinations* (348 kombinasi, ada datanya di GitHub) | hubungan antarwarna |
| **Tradisi setempat** bila memang relevan | pewarna alami batik: indigo (biru), tingi/jambal (cokelat), mengkudu (merah), tegeran (kuning) | keluarga warna yang sudah hidup bersama |

- Ukur gambar: `python scripts/palet.py ekstrak foto.jpg` → warna dominan, warna paling berona, dan porsinya.
- Tiap referensi dicatat satu baris: *sumber · yang dipinjam · yang tidak*. **Pinjam hubungannya** (gelap-terang, porsi, jarak hue), bukan
  menyalin palet satu merek utuh.
- **Cek arti warna di negara penggunanya** bila alasannya dari rambu, seragam, atau simbol. Contoh nyata: kuning dipilih karena papan arah
  bandara, padahal di jalan Indonesia kuning berarti peringatan dan petunjuk arah berwarna hijau (Permenhub PM 13/2014).
- Warna merek pesaing diambil dari sumber yang bisa dicek (paket npm `simple-icons`, panduan merek), bukan ingatan.
- Klaim soal alasan sebuah merek memilih warna harus dari sumber yang dibaca saat itu. Tidak ketemu → jangan ditulis.
- Baca [palet-catatan.md](palet-catatan.md) dulu: pelajaran dari app sebelumnya dan selera user.

### 3. Susun 3 arah yang berbeda alasan
Bukan satu ide dengan tiga hue. Titik awal yang berguna: **penerus** (warna yang sudah dikenal), **dari fungsi/benda** (hasil langkah 2),
**pembeda** (hue yang tidak dipakai pesaing). Tiap arah: satu aksen, netral berona, warna status. Warna merek kedua hanya kalau punya tugas sendiri.

```bash
python scripts/palet.py buat '{"judul":"Nama App","pesaing":["#0a66c2"],
  "teks":{"judul":"…","isi":"…","aksi":"…"},
  "arah":[{"nama":"…","alasan":"…","aksen":"#1f6f4a","netral":150,"pekat":0.006}, …]}' --out <scratchpad>/palet
```
Hasilnya token terang & gelap per arah (`.css`), `laporan.txt`, dan `banding.html`. Isi `teks` dengan teks asli app. `netral` = hue latar,
`pekat` = chroma latar terang (0–0.02; makin tinggi makin terasa berwarna).

### 4. Nilai
Script menghentikan yang **GAGAL** (kontras) dan memberi **catatan** yang harus kamu putuskan: klise, mirip pesaing, aksen dekat bahaya,
status tertukar bagi buta warna, aksen terlalu terang untuk ikon. Lalu lihat `banding.html` (foto dengan `shot.mjs`, `"path": ""`) dan cek:
1. **Tes abu-abu:** screenshot dibuat hitam-putih, hierarki masih terbaca. Kalau tidak, masalahnya terang-gelap, bukan hue.
2. **Tes logo ditutup:** masih terasa app ini, atau bisa jadi app siapa saja?
3. **Tes tukar:** alasannya masih cocok kalau nama app diganti pesaing? Berarti terlalu umum.
4. **Tes layar asli:** dengan konten asli (foto, tabel, daftar panjang), aksen tetap hal yang paling dulu terlihat.
5. **Tes lama:** untuk app yang dipakai berjam-jam, bidang luas tidak boleh pekat. Setelah palet dipasang, `aksen.js` (otomatis di `cek.mjs`)
   mengukurnya: latar pekat ≤ 15% layar, satu bidang < 8%. Kontras tidak mengukur luas: sidebar hijau tua penuh lolos kontras 9,5:1
   tapi membuat app penuh gambar terasa mentereng. Warna merek = penanda (logo, tombol utama, menu aktif, link, fokus), bukan latar.

### 5. Tunjukkan, lalu catat
Tunjukkan ketiganya berdampingan beserta alasan, kelemahan, dan pilihanmu. User yang memutuskan. Setelah itu tambahkan satu baris ke
`palet-catatan.md`: arah yang dipilih, yang ditolak, dan kata-kata user soal kenapa. Itu yang membuat pilihan berikutnya lebih tepat.
Tulis tanpa nama app (repo publik). Commit hanya bila diminta.

## Yang dikatakan riset (dan batasnya)

- **Hue berdekatan terasa serasi; beda terang-gelap membuatnya disukai.** Studi Schloss & Palmer: pasangan warna makin serasi dan disukai bila
  hue-nya mirip, pasangan komplementer tidak mendapat nilai lebih. → Latar, permukaan, dan garis memakai hue yang sama atau berdekatan.
- **Satu warna di atas latar justru lebih disukai bila hue-nya kontras dengan latar** (studi yang sama). → Aksen boleh berjauhan dari hue netral.
  Batas: 48 peserta di satu kampus AS, kotak warna, bukan antarmuka.
- **Kecocokan dengan produk lebih penting daripada "arti warna".** Bottomley & Doyle: produk fungsional lebih pantas dengan warna fungsional, produk
  inderawi dengan warna inderawi. → Tanya "cocok untuk app ini?", jangan pakai tabel "biru = percaya".
- **Terang yang sama di HSL tidak terlihat sama** (kuning tampak lebih terang daripada biru). Stripe dan Linear pindah ke ruang warna yang
  mengikuti mata untuk alasan ini. → Semua skala di OKLCH.
- **Sekitar 1 dari 12 pria dan 1 dari 200 wanita buta warna.** WCAG 1.4.1: warna tidak boleh jadi satu-satunya pembeda. → Status selalu
  dengan ikon atau tulisan.
- **Porsi 60-30-10 hanya patokan praktis**, bukan hasil riset. Di app kerja, aksen sering di bawah 10%.

## Pelajaran dari produk nyata

| Produk | Yang terjadi | Yang dipakai |
|---|---|---|
| **Monzo** | Kartu coral dipilih untuk versi uji supaya orang bertanya; ternyata disukai dan jadi ciri banknya | satu warna yang tidak dipakai pesaing, diulang terus, lebih kuat daripada palet ramai |
| **Stripe** | Warna merek tidak lolos kontras untuk teks kecil; dibuat skala baru yang jarak tingkatnya menjamin kontras | warna merek dan warna teks adalah dua token berbeda (`accent` ≠ `accent-text`) |
| **Linear** | Tema dibuat dari tiga masukan: dasar, aksen, kontras | sedikit keputusan, sisanya diturunkan |
| **Radix Colors** | 12 tingkat, tiap tingkat punya tugas (latar, garis, isi, teks) | warna diberi nama dari tugasnya, bukan rupanya |

## Klise yang ditandai script
- **Ungu/indigo + gradien.** Tanda desain AI yang paling dikenali.
- **Krem hangat + terakota + serif besar.** Pelarian dari yang pertama, sekarang sama seragamnya.
- Tidak dideteksi script, cek sendiri: hitam pekat + satu neon, pastel pelangi per kartu, biru tua korporat tanpa alasan.

Klise boleh dipakai **kalau alasannya khusus app itu** (mis. krem + merah anggur karena app-nya memang selembar menu bistro) dan user tahu risikonya.

## Sumber
- Schloss & Palmer 2011, preferensi & harmoni pasangan warna: https://pmc.ncbi.nlm.nih.gov/articles/PMC3037488
- Bottomley & Doyle 2006, kecocokan warna dan produk: https://edisciplinas.usp.br/mod/resource/view.php?id=1300246
- Stripe, Designing accessible color systems: https://stripe.com/blog/accessible-color-systems
- Linear, How we redesigned the Linear UI: https://linear.app/now/how-we-redesigned-the-linear-ui
- Radix, Understanding the scale: https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale
- Monzo: https://wirednews.pages.dev/story/monzo-card-design · https://monzo.com/blog/weve-had-a-little-makeover
- Sanzo Wada, data 348 kombinasi: https://github.com/mattdesl/dictionary-of-colour-combinations
- Pewarna alami batik: https://publikasi.mercubuana.ac.id/index.php/narada/article/download/6261/3039
- WCAG 1.4.1: https://w3.org/WAI/WCAG22/Understanding/use-of-color.html · angka buta warna: https://www.section508.gov/create/making-color-usage-accessible/
- Klise palet AI: https://yage.ai/share/llm-ui-smells-two-step-audit-en-20261212.md
