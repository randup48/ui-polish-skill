---
name: ui-polish
description: Cek dan rapikan UI web app milik user sesuai TUJUAN & TEMA masing-masing app (bukan satu gaya untuk semua) supaya navigasinya cepat, tata letaknya rapi (alignment, hierarki, spacing, keterbacaan) dan tampilannya punya karakter sendiri, tanpa overengineering. Mode - direction (tentukan/cek arah desain app), audit (cek teknis + skor), critique (review desain + skor), polish (perbaiki detail), distill (buang yang tidak perlu), quieter (redam yang terlalu ramai), speed (cek rasa cepat navigasi), all (semuanya berurutan). Pakai saat user minta audit/critique/polish/distill/quieter/rapikan UI, minta UI "lebih enak dilihat", "jangan monoton", "sesuai tema", "navigasi cepat", saat mulai membangun UI app baru, atau saat selesai membangun layar baru dan ingin dicek.
argument-hint: "[direction|audit|critique|polish|distill|quieter|speed|all] [path/halaman]"
---

# UI Polish

Panduan pribadi untuk app user. Diadaptasi dari ide perintah audit/critique/polish/distill/quieter di
[Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0), ditulis ulang sesuai selera user.
Tidak memasang/menjalankan apa pun dari Impeccable.

Skill ini punya dua lapis:
- **Aturan tetap** — berlaku untuk SEMUA app: fungsi dulu, tanpa overengineering, cepat, rapi, terbaca, aksesibel.
- **Arah desain per app** — warna, font, kepadatan, bentuk, gerak, dan "rasa" ditentukan oleh **tujuan app itu**.
  Jangan pernah menyeragamkan semua app user ke satu gaya (mis. gaya Laci). Dua app dengan tujuan berbeda harus terasa berbeda.

## Langkah 0 — Kenali app & arah desainnya (wajib sebelum mode apa pun)

1. Cari arah desain yang sudah tercatat: `DESIGN.md`, `docs/design*.md`, `docs/ui*.md`, atau bagian desain di README/CLAUDE.md project.
2. Kalau belum ada, **simpulkan dari kode**: tujuan app (README, nama, fitur), token CSS/tema yang ada, font, warna aksen, kepadatan layout.
   Tulis ringkas dalam format *Kartu arah desain* (lihat [reference/arah-desain.md](reference/arah-desain.md)).
3. Kalau tujuan app tidak jelas, atau app masih baru tanpa gaya → **tanya user** (AskUserQuestion): app ini untuk siapa, dipakai dalam situasi apa,
   ingin terasa seperti apa (2–3 kata), lalu usulkan 2–3 arah yang berbeda dan biarkan user memilih.
4. Semua penilaian & perbaikan sesudahnya diukur **terhadap kartu arah desain itu**, bukan terhadap selera umum atau app lain.
5. Menyimpan kartu ke file di repo (mis. `docs/design.md`) → tawarkan dulu, tulis hanya kalau user setuju.

## Aturan tetap (semua app)

1. **Fungsi → navigasi → estetika.** Urutan prioritas, selalu.
2. **Tanpa overengineering.** Jangan tambah elemen, fitur, atau dekorasi yang tidak diminta. Tanya dulu sebelum menambah fitur.
3. **Cepat itu fitur.** Setiap klik terasa instan; jangan korbankan kecepatan demi efek.
4. **Punya karakter, tidak monoton** — karakter datang dari pilihan yang konsisten dengan tujuan app (palet, tipografi, bentuk, ritme,
   detail interaksi), bukan dari hiasan yang ditempel. Konten app (foto, data, warna kategori) adalah sumber variasi — beri ruang.
5. **Pertahankan dunia visual yang sudah ada.** Polish = perbaikan, bukan redesign diam-diam. Ubah warna brand/font/arah → tanya dulu.
6. **Default dilarang** (boleh hanya kalau kartu arah desain memang membutuhkannya DAN user setuju): animasi dekoratif, emoji sebagai ikon,
   ilustrasi tempelan, gradient text, glassmorphism hiasan, kartu di dalam kartu, label kecil di atas judul (eyebrow), hero-metric/statistik pajangan,
   command palette, badge shortcut, bar warna di satu sisi kotak.

### Jangan overengineer UI (semua mode)
Perbaikan paling sering justru **mengurangi**. Sebelum mengubah, tanya: "apakah ini menyelesaikan masalah nyata yang dilihat user?"
- Perubahan **terkecil** yang tepat: token/nilai CSS dulu, baru komponen, baru struktur. Tanpa komponen/wrapper/varian baru untuk satu kasus.
- Jangan isi ruang kosong dengan elemen — ruang kosong bagian dari desain.
- Jangan tambah toggle/setting untuk masalah tampilan; pilih satu default yang benar.
- Satu perbaikan = satu alasan satu kalimat. Alasannya "biar keren" → batal.
- Butuh fitur baru atau ubah struktur besar → laporkan & tanya.

### Tata letak & keterbacaan (prinsip tetap, nilainya mengikuti arah desain)
Prinsipnya berlaku di semua app; **angka** (ukuran font, skala spasi, padding, radius) diambil dari kartu arah desain app tersebut.
Angka di bawah hanya contoh default bila app belum punya sistem.

**Alignment**
- Konten satu kolom berbagi **garis kiri yang sama** (judul, teks, input, tombol, grid) — diukur dari tepi konten.
- Satu sistem perataan per blok (rata kiri untuk tool/data; rata tengah untuk layar tunggal pendek atau app yang arahnya memang editorial/poster).
- Ikon + teks sejajar tengah vertikal; angka di kolom rata kanan + `tabular-nums`; label form rata dengan tepi field.
- Elemen sejenis (kartu, baris, chip) tinggi & padding sama; tombol sebaris dengan input punya tinggi sama.

**Hierarki**
- Tiap layar: **1** hal paling penting, 2–3 sekunder, sisanya redup.
- Bedakan level lewat ukuran, berat, warna, jarak — cukup 2 dari 4.
- Skala tipografi konsisten (contoh default 12 / 14 / 17 / 22 px; app baca bisa 16 / 18 / 24 / 32; dashboard padat bisa 11 / 13 / 15 / 20).
- Satu aksi utama per layar/dialog; aksi lain sekunder; aksi berbahaya terpisah.
- Urutan baca = urutan kerja: konteks → kontrol → konten → aksi lanjutan.

**Spacing**
- Satu skala spasi per app (contoh 4 · 8 · 12 · 16 · 24 · 32 · 48); kepadatan mengikuti arah (padat untuk data, lega untuk baca/konsumen).
- **Hukum kedekatan:** jarak dalam grup < jarak antar grup. Jarak di atas judul > di bawahnya.
- Padding konsisten per jenis komponen; gutter halaman responsif, di HP minimal 16px kiri-kanan.

**Keterbacaan**
- Ukuran isi & `line-height` sesuai jenis konten (UI 14–15px/1.45–1.5; bacaan panjang 16–18px/1.6–1.7; data padat 13px/1.4).
- Lebar baris teks panjang 60–75 karakter; form & dialog jangan selebar layar.
- Kontras teks ≥4.5:1 (teks besar ≥3:1) — hitung pakai `scripts/contrast.mjs`. Di latar berwarna pakai warna gelap dari hue itu, bukan abu-abu.
- Teks terpotong: satu baris + ellipsis + teks lengkap di `title`; potong info paling tidak penting dulu.
- Copy singkat & aktif, sesuai nada app (formal untuk finansial/kerja, santai untuk app pribadi/hiburan); error menyebut masalah + cara memperbaiki.

## Cara kerja umum

1. **Langkah 0** (arah desain) → baca token/global CSS, layout utama, komponen berulang, halaman target.
2. **Lihat tampilannya**, jangan cuma baca kode: browser automation bila ada; kalau tidak, `scripts/shot.mjs` (lihat *Alat*).
   Ambil desktop 1440×900 (terang & gelap bila ada), HP 390×844, dialog/drawer utama. Screenshot di scratchpad, **bukan** di repo.
3. Kerjakan mode yang diminta (tanpa argumen: `audit`, lalu tawarkan perbaikan).
4. Setelah mengubah: build, foto ulang, bandingkan sebelum/sesudah, laporkan jujur apa yang terverifikasi dan apa yang belum.
5. Jangan commit kecuali diminta. Matikan proses yang kamu jalankan (Chrome headless, server sementara).

## Mode

### direction — tentukan atau cek arah desain
- App baru / belum punya gaya: jalankan Langkah 0 penuh, usulkan 2–3 arah berbeda (masing-masing: kartu arah desain + contoh token
  warna/font/radius/kepadatan), user memilih, lalu terapkan sebagai token (tanpa menambah komponen).
- App lama: cek apakah UI sekarang **cocok dengan tujuannya** (lihat tabel di reference). Laporkan ketidakcocokan (mis. app finansial
  terasa main-main, app baca terlalu padat, app hiburan terasa seperti form kantor) dan usulkan penyesuaian token — tanya sebelum mengubah.

### audit — cek teknis (tidak memperbaiki)
Skor 0–4 per dimensi, total /24 (21–24 Sangat baik · 17–20 Baik · 12–16 Cukup · <12 Perlu rombak):
- **Kesesuaian dengan arah desain:** token, font, kepadatan, bentuk, gerak konsisten dengan kartu arah desain; tidak ada gaya nyasar dari app lain.
- **Tata letak & keterbacaan:** garis kiri bersama, satu fokus per layar, skala spasi & hukum kedekatan, ukuran/line-height/lebar baris.
  Ukur dari CSS/computed style.
- **Aksesibilitas:** kontras (hitung), fokus keyboard terlihat (awas outline terpotong `overflow:hidden`), tombol hover juga muncul saat
  `:focus-within`, ikon-only ber-`aria-label`, label form, heading berurutan, tidak ada tombol di dalam link.
- **Performa:** gambar lazy + rasio tetap, tanpa animasi properti layout, tanpa N+1 request, paging, bundle ramping.
- **Tema & responsif:** semua warna lewat token, mode gelap lengkap (bila ada), tanpa scroll horizontal di 390px, target sentuh ≥24px (ideal 44px).
- **Konsistensi:** pola sama untuk aksi sama, komponen dipakai ulang, tanpa gaya yatim.
Laporan: tabel skor → temuan **P0** (memblokir) / **P1** (berat, termasuk gagal WCAG AA) / **P2** (mengganggu) / **P3** (kosmetik), masing-masing
`file:baris`, dampak, perbaikan konkret. Sedikit P3. Sebutkan yang sudah bagus.

### critique — review desain
- Vonis pertama: **apakah UI ini cocok dengan tujuan & penggunanya, dan terasa milik app ini — atau generik/menyerupai app lain?**
- Skor 10 heuristik Nielsen (0–4, jujur — kebanyakan app nyata 20–32/40).
- Beban kognitif: maks ~4 pilihan terlihat per titik keputusan; satu aksi utama; hierarki jelas.
- Tes 3 detik dari screenshot: apa yang dilihat pertama, apakah itu yang terpenting? Tarik garis kiri imajiner — apa yang melenceng?
- Tes karakter: kalau logonya ditutup, apakah app ini masih bisa dikenali & terasa sesuai temanya?
- Laporan: kesan umum, 2–3 kekuatan, 3–5 masalah prioritas dengan perbaikan & mode yang disarankan. Tanya user mau perbaiki yang mana
  (AskUserQuestion), kecuali masalahnya < 3.

### polish — perbaiki detail
Urutan: (1) tugas rusak / state menyesatkan / jalur tak bisa diakses → (2) state hilang: loading, kosong, error, sukses, disabled →
(3) alur, hierarki, responsif, drift dari arah desain → (4) konsistensi visual & gerak → (5) bersih-bersih kode.
Rapikan alignment, spasi, keterbacaan memakai nilai dari arah desain app. Level yang tepat: token > komponen bersama > lokal. Tanpa fitur baru.

### distill — buang yang tidak perlu
Apa SATU tujuan layar ini? Hapus duplikasi aksi, info berulang, border/bayangan/latar yang tidak membentuk hierarki, kontainer bersarang,
teks pengantar yang mengulang judul. Jangan hapus fungsi, label, atau ARIA. Jangan hapus elemen yang justru membawa karakter app sesuai arahnya.
Catat apa yang dihapus dan alasannya.

### quieter — redam yang terlalu ramai
Redam **relatif terhadap arah app**: app yang memang ceria tetap ceria, hanya dikurangi kebisingannya. Kurangi aksen yang menyebar, berat font
berlebih, garis, efek (glow, blur, bayangan ganda), animasi panjang/memantul; samakan ritme spasi. Jangan jadi abu-abu generik.

### speed — rasa cepat navigasi
Tanpa menambah elemen UI:
- Klik → konten berubah < 100 ms terasa instan; > 300 ms wajib umpan balik (skeleton seukuran konten, bukan spinner layar penuh).
- Optimistic update untuk aksi kecil (+ undo lewat toast), rollback kalau gagal; perbarui satu item di tempat, bukan reload daftar.
- Backend: index sesuai filter + urutan, COUNT hanya saat perlu, `size+1` untuk `hasMore`, relasi dimuat per halaman sekaligus.
- Pencarian debounce ~250 ms, state di URL, tombol Back berfungsi; shortcut tak terlihat boleh (tanpa badge).
- Durasi transisi mengikuti arah app (tool 120–180 ms; konsumen boleh sampai ~250 ms), hormati `prefers-reduced-motion`.
- Gambar lazy + `decoding="async"`; prefetch hanya bila murah dan hampir pasti dibuka.

### all
Langkah 0 → `audit` → `critique` → tanya prioritas user → `distill`/`quieter` bila perlu → `polish` → `speed` → foto ulang + laporan akhir.

## Alat

Semua di `~/.claude/skills/ui-polish/scripts/` (Node ≥ 18, tanpa npm install). Hasil ke scratchpad, jangan ke repo.

**Kontras** — `node scripts/contrast.mjs "#6e6861" "#f7f6f3" ["#fg" "#bg" ...]` → rasio + lulus/gagal AA tiap pasangan.

**Screenshot** — jalankan Chrome headless dulu, lalu skrip:
```bash
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --remote-debugging-port=9333 \
  --user-data-dir="<scratchpad>/chrome-prof" --no-first-run about:blank &
node scripts/shot.mjs <base-url> <folder-output> '<json-shots>' ['<js-login>']
```
- `json-shots`: `[{"name":"home-light","path":"/","w":1440,"h":900,"theme":"light","js":"<opsional, dijalankan sebelum foto>"}]`
- `theme` diset lewat `localStorage` key dari env `THEME_KEY` (default `theme`).
- `js-login` (opsional): JS sekali jalan di halaman pertama untuk login ke app **lokal** user memakai akun demo dari `.env` project
  (dirakit dari `process.env`; jangan tulis password di chat/file).
- Selesai: matikan Chrome headless (proses dengan `remote-debugging-port=9333`) dan hapus folder profilnya.

Hanya untuk app user sendiri di localhost / host test yang user sebutkan.
