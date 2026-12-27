---
name: ui-polish
description: Cek & rapikan UI web app user sesuai tujuan & tema tiap app (bukan satu gaya untuk semua) - navigasi cepat, tata letak rapi, responsif, tanpa tumpang tindih, punya karakter, tanpa overengineering. Mode - direction, audit, critique, hierarki, polish, distill, quieter, speed, all. Pakai saat user minta audit/critique/polish/rapikan UI, "lebih enak dilihat", hierarki teks/teks rata/mata bingung ke mana, "jangan monoton", "sesuai tema", cek responsive/HP/tablet, UI numpuk/tumpang tindih/kepotong/scroll horizontal, skeleton/loading, toast/notifikasi, modal konfirmasi, urutan Tab/Enter, validasi form, empty/error state, format angka/tanggal/Rupiah, tabel, ikon/emoji, mode gelap, animasi, filter/pencarian, upload, saat mulai membangun UI app baru, atau selesai membangun layar baru. Untuk memilih logo, palet, atau font pakai identitas-brand.
argument-hint: "[direction|audit|critique|hierarki|polish|distill|quieter|speed|all] [path/halaman]"
---

# UI Polish

Panduan pribadi untuk app user. Diadaptasi dari ide perintah audit/critique/polish/distill/quieter di
[Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0), ditulis ulang sesuai selera user.
Tidak memasang/menjalankan apa pun dari Impeccable.

Skill ini punya dua lapis:
- **Aturan tetap** — berlaku untuk SEMUA app: fungsi dulu, tanpa overengineering, cepat, rapi, terbaca, aksesibel.
- **Arah desain per app** — warna, font, kepadatan, bentuk, gerak, dan "rasa" ditentukan oleh **tujuan app itu**.
  Jangan pernah menyeragamkan semua app user ke satu gaya (mis. gaya app yang terakhir dikerjakan). Dua app dengan tujuan berbeda harus terasa berbeda.

Skill pasangan: **product-design** (kenapa & struktur) · [identitas-brand](https://github.com/randup48/identitas-brand-skill) (memilih logo, warna, font) · **copywriter-human** (kata) ·
**uji-alur** (alurnya bekerja) · **siap-rilis** (deploy). Pasangan yang disebut tapi belum terpasang → kerjakan seperlunya dan beri tahu user.

## Langkah 0 — Kenali app & arah desainnya (wajib sebelum mode apa pun)

1. **Pakai design system user dulu:** token/komponen di repo (file token/tema, `design-system/`, `DESIGN.md`, `docs/design*.md`) atau Design System
   di claude.ai (Artifact `list` dengan type "Design System", pakai yang default). Kalau ada, itu sumber kebenaran — pakai token & komponennya,
   jangan membuat nilai baru; kartu arah desain hanya melengkapi yang tidak dicakup.
2. Kalau belum ada, **simpulkan dari kode**: tujuan app (README, nama, fitur), token CSS/tema yang ada, font, warna aksen, kepadatan layout.
   Tulis ringkas dalam format *Kartu arah desain* (lihat [reference/arah-desain.md](reference/arah-desain.md)).
3. Kalau tujuan app tidak jelas, atau app masih baru tanpa gaya → **tanya user** (AskUserQuestion): app ini untuk siapa, dipakai dalam situasi apa,
   ingin terasa seperti apa (2–3 kata), lalu usulkan 2–3 arah yang berbeda dan biarkan user memilih.
   App/fitur baru tanpa fondasi (pengguna, prinsip, tugas utama, struktur) → jalankan dulu skill **product-design** mode `fondasi`;
   catatan keputusan di `docs/keputusan/` juga sumber kebenaran (jangan membalik keputusan yang tercatat tanpa tanya).
4. Semua penilaian & perbaikan sesudahnya diukur **terhadap kartu arah desain itu**, bukan terhadap selera umum atau app lain.
5. Menyimpan kartu ke file di repo (mis. `docs/design.md`) → tawarkan dulu, tulis hanya kalau user setuju.

## Aturan tetap (semua app)

1. **Fungsi → navigasi → estetika.** Urutan prioritas, selalu.
2. **Tanpa overengineering.** Jangan tambah elemen, fitur, atau dekorasi yang tidak diminta. Tanya dulu sebelum menambah fitur.
3. **Cepat itu fitur.** Setiap klik terasa instan; jangan korbankan kecepatan demi efek.
4. **Punya karakter, tidak monoton** — karakter datang dari pilihan yang konsisten dengan tujuan app (palet, tipografi, bentuk, ritme,
   detail interaksi), bukan dari hiasan yang ditempel. Konten app (foto, data, warna kategori) adalah sumber variasi — beri ruang.
   **Jangan hampa:** membuang slop harus diganti karakter, bukan dikosongkan. App santai (hiburan/hobi/komunitas/iseng) memakai
   *tingkat ekspresi* santai/ekspresif dari kartu arah desain: latar berlapis, font display, penempatan judul berani di zona ekspresif,
   navigasi tetap tenang. Detail & batasnya di `ekspresif.md`.
5. **Pertahankan dunia visual yang sudah ada.** Polish = perbaikan, bukan redesign diam-diam. Ubah warna brand/font/arah → tanya dulu.
6. **Default dilarang** (boleh hanya kalau kartu arah desain memang membutuhkannya DAN user setuju; untuk app santai/ekspresif,
   syarat "boleh"-nya ada di `ekspresif.md`): animasi dekoratif,
   ilustrasi tempelan, gradient text, glassmorphism hiasan, kartu di dalam kartu, label kecil di atas judul (eyebrow), hero-metric/statistik pajangan,
   command palette, badge shortcut, bar warna di satu sisi kotak.
7. **Emoji boleh kalau sesuai tujuan app** (app santai/pribadi/hiburan/komunitas ya; finansial/trading/admin tidak) — diputuskan di kartu
   arah desain, dipakai konsisten. Detail di `konten.md`.
8. **Mode gelap memakai latar shade gelap dari hue aksen app dengan chroma sangat rendah** (hampir netral, rona tipis) — bukan hitam/abu
   mati, tapi juga bukan latar berwarna yang membuat aksen tenggelam. Detail di `warna.md`.

### Putuskan bareng user (semua mode)
Perubahan yang terlihat user dan **tidak ia minta dengan jelas** = keputusan, bukan detail teknis. Jangan dieksekusi diam-diam.
1. **Kenali.** Termasuk keputusan: menghilangkan bingkai/latar/label/warna tombol, menyembunyikan atau memindah elemen, mengganti bentuk komponen, mengecilkan
   wordmark, mengubah status warna. Persetujuan umum ("rapikan", "gas") tidak mencakup efek samping yang belum disebut.
2. **Cari referensi dulu**, minimal dua yang tidak saling mengutip: panduan resmi (WCAG, Material, Apple HIG), riset (mis. NN/g), atau produk acuan di `bedah.md`.
   Buka sumbernya, jangan mengandalkan ingatan. Cari juga yang **membantah** pilihanmu, dan cek apakah konteksnya sama (HP/desktop, ada hover/tidak,
   ada label/tidak). Tidak ketemu → katakan itu pendapat, bukan aturan.
3. **Tunjukkan & tanya:** apa yang berubah, alasan + referensi, **apa ruginya**, dan 2–3 opsi sebagai foto di layar asli (HP dan desktop) dengan satu rekomendasi. Tunggu jawaban.
4. **Boleh langsung:** yang diminta jelas, dan bug yang hanya punya satu jawaban benar (kontras gagal, meleset, tertutup, terpotong).
5. **Tidak bisa bertanya** (sesi tanpa user): pilih yang paling mudah dibatalkan, jangan hilangkan penanda, tulis di bagian atas laporan sebagai "Keputusan yang gua ambil".

### Jangan overengineer UI (semua mode)
Perbaikan paling sering justru **mengurangi**. Sebelum mengubah, tanya: "apakah ini menyelesaikan masalah nyata yang dilihat user?"
- Kecil soal **jumlah kode**, bukan soal hasil: perubahan hierarki harus langsung terlihat di foto sebelum/sesudah (`hierarki.md`).
- Perubahan **terkecil** yang tepat: token/nilai CSS dulu, baru komponen, baru struktur. Tanpa komponen/wrapper/varian baru untuk satu kasus.
- Jangan isi ruang kosong dengan elemen — ruang kosong bagian dari desain.
- Jangan tambah toggle/setting untuk masalah tampilan; pilih satu default yang benar.
- Satu perbaikan = satu alasan satu kalimat. Alasannya "biar keren" → batal.
- Butuh fitur baru atau ubah struktur besar → laporkan & tanya.

### Aturan detail (di `reference/`, baca sesuai kebutuhan)
Prinsipnya berlaku di semua app; **angka** (ukuran font, skala spasi, padding, radius, warna) diambil dari kartu arah desain app tersebut.
Mode `audit`, `polish`, dan `all` → baca semua file yang relevan dengan layar yang dicek. Pertanyaan/perbaikan spesifik → baca file terkait saja.

| File | Isi | Baca saat |
|---|---|---|
| [arah-desain.md](reference/arah-desain.md) | kartu arah desain (termasuk prinsip & tugas utama), titik awal per jenis app | Langkah 0, mode `direction` |
| [alur.md](reference/alur.md) | arsitektur informasi: peta app, nama & jumlah menu, kedalaman, tugas utama + jumlah langkah, lokasi & arah | struktur menu, alur tugas, mode `audit`/`critique` |
| [bedah.md](reference/bedah.md) | sepuluh pertanyaan bedah, checklist sudut pandang pengguna, produk acuan (Linear, Notion, Raycast, Apple Music, Raindrop) | mode `critique`, menyarankan pola |
| [tata-letak.md](reference/tata-letak.md) | alignment (garis kiri, kolom ikon, kolom kanan, ikon di tengah tombol, select), hierarki, lebar konten, spacing, keterbacaan, responsif & Safari, **lapisan & tumpang tindih** (skala z-index, sticky/fixed, dropdown, modal di HP), **logo & lockup** (proporsi, penempatan) | layout, daftar/menu, ukuran layar, menu/dialog, logo |
| [hierarki.md](reference/hierarki.md) | **mata langsung ke isi yang dicari**: urutan baca, lima peran teks (ukuran/berat/tinta), tangga tinta terang & gelap, kuota perhatian per item, resep per jenis layar, tes picing | **setiap** `audit`, `critique`, `hierarki`, `polish`, dan layar baru |
| [interaksi.md](reference/interaksi.md) | hukum UX (Fitts, Hick, Miller, Doherty, Postel, Jakob), hover/fokus/aktif (hover & tekan tiap jenis tombol, hue sama), skeleton, toast, modal konfirmasi, state kosong/gagal/offline, perubahan belum disimpan, navigasi, pencarian & filter | loading, aksi, dialog, pindah halaman, cari/filter |
| [gerak.md](reference/gerak.md) | tingkat gerak per jenis app (minimal/halus/ekspresif), easing & durasi, 12 prinsip animasi untuk UI, katalog transisi | animasi & transisi apa pun |
| [form.md](reference/form.md) | urutan Tab/Enter (username → password → submit), keyboard HP (`enterkeyhint`, `inputmode`, `autocomplete`), validasi, upload & drag-drop | layar apa pun yang punya input / unggah file |
| [konten.md](reference/konten.md) | format angka/uang/tanggal sesuai locale app (default `id-ID`), meta tag & gambar pratinjau, bahasa & istilah, ikon & emoji, tabel data, tes konten ekstrem, grafik (→ skill `dataviz`) | data, tabel, grafik, teks, sebelum menyatakan selesai |
| [daftar-data.md](reference/daftar-data.md) | jumlah data per layar menurut tujuan, cuplikan vs halaman vs "Muat lagi", urutan, data yang berubah sendiri, kirim yang hasilnya belum pasti | daftar, tabel, riwayat, status langsung, aksi uang |
| [ekspresif.md](reference/ekspresif.md) | app santai/tidak serius: tingkat ekspresi (tenang/santai/ekspresif), zona ekspresif vs zona kerja, latar berlapis (mesh OKLCH, grain, titik/grid, motif dari konsep app), font display & teknik penempatan judul, bahasa bentuk (lembut/stiker/kertas), **metafora benda nyata** (app = benda di atas permukaan, mis. lembar menu di atas taplak; metafora dibawa struktur), tes kesan 3 detik | app hiburan/hobi/komunitas/iseng, layar terasa hampa/kaku, landing & state kosong |
| [warna.md](reference/warna.md) | palet OKLCH satu hue per keluarga, status ≠ aksen, border alfa, bayangan berona, gradient OKLCH ber-easing, mode gelap (latar dari hue aksen, kedalaman) | warna, gradient, bayangan, mode gelap |

**Minimum yang selalu dicek** (detail di file di atas): tiap layar menjawab "saya di mana, bisa apa, kembali ke mana" · tugas tersering paling
sedikit langkah · nama menu = kata pengguna · garis kiri & kolom kanan lurus · satu fokus per layar, dan fokus itu **isi yang dicari pengguna** (`hierarki.js` bersih dengan `fokus` terisi + foto picing dilihat) · label kalah dari nilainya · status normal diam · maks 4 hal minta perhatian per item · hover terlihat di terang & gelap ·
hover & tekan tiap jenis tombol di hue yang sama (tanpa campur hitam) · merah bahaya ≠ aksen · logo = simbol khusus tanpa kotak di dalam app ·
daftar yang dipotong menyebut sisanya & memberi jalan ke sana · batas jumlah/kuota diberi tahu sebelum tercapai & aksi yang melanggar dinonaktifkan dengan alasan terlihat ·
skeleton seukuran konten · toast untuk aksi yang mengubah data · modal hanya untuk aksi berbahaya (sisanya "Urungkan") ·
state kosong/gagal ada · Tab/Enter field → field → submit · validasi saat blur dengan pesan spesifik · angka/tanggal lewat satu helper locale ·
latar gelap berona aksen · kontras ≥ 4.5:1 · **warna merek untuk menandai, bukan latar bidang luas** (sidebar/header/banner netral berona; `aksen.js` lewat `cek.mjs`: latar pekat ≤ 15% layar, satu bidang < 8%) · tanpa scroll horizontal di 320–2560px · tidak ada yang tertutup/terpotong/menabrak
(`scripts/cek.mjs`) · animasi hanya `opacity`/`transform` + hormati reduced-motion · filter aktif terlihat & tersimpan di URL ·
konten ekstrem tidak merusak layout · ring fokus tidak dihapus · teks tombol satu baris · warna OKLCH satu hue per keluarga · meta + `og:image` ·
favicon/apple-touch-icon/manifest/`theme-color` ikut warna aksen **dan bentuk/font arah desain** sekarang (ganti aksen → `rg` hex lama sampai kosong;
ganti arah → simbol digambar ulang dari wordmark/motif baru, bukan cuma diwarnai ulang — `identitas.js` lewat `cek.mjs` + lihat `<layar>-identitas.png`) ·
**membuat atau mengganti logo, ikon, palet, atau font → skill **identitas-brand****; di sini hanya memasang dan mengecek hasilnya.

## Cara kerja umum

1. **Langkah 0** (arah desain) → baca token/global CSS, layout utama, komponen berulang, halaman target, lalu file `reference/` yang relevan.
2. **Lihat tampilannya**, jangan cuma baca kode. Mulai dengan `node scripts/cek.mjs --screens '<daftar layar>'` (lihat *Alat*) yang memuat
   **semua layar** app — login/PIN (`logout: true`), halaman utama (`login`), state kosong, error (`before` memaksa fetch gagal), dialog utama —
   bukan satu URL saja. Sekali jalan mengecek
   320/390/820/1440/2560px × terang/gelap (tumpang tindih, scroll horizontal, urutan Tab, ikon di tengah, alignment) + menyimpan screenshot; ulangi dengan
   `--before` untuk dialog/drawer/menu utama. Lalu **lihat screenshot-nya** dan pakai `shot.mjs` (hover, clip/zoom) atau browser automation untuk
   detail. Screenshot di scratchpad, **bukan** di repo.
   **Wajib, jangan dilewati:** foto diperbesar (`clip` + `zoom: 2`) minimal untuk kolom filter/sidebar, satu kartu/baris daftar, dan kepala halaman,
   di HP **dan** desktop, **dengan data asli** bila ada (data contoh sering lebih pendek/rapi). **Semua layar ikut dicek di semua ukuran** —
   termasuk login/PIN, error, kosong, dan state memuat — bukan hanya halaman utama (layar yang isinya sedikit sering ikut tata letak halaman
   utama dan jadi menggantung di desktop). Tarik garis: tepi kiri tiap kontrol, tepi kanan
   tiap baris, garis dasar teks sebaris, tengah tombol vs teks di sebelahnya. `align.js` bersih ≠ rapi — script hanya menangkap pola yang dikenalnya.
3. Kerjakan mode yang diminta (tanpa argumen: `audit`, lalu tawarkan perbaikan).
4. Setelah mengubah: build, foto ulang (termasuk foto diperbesar di langkah 2), bandingkan sebelum/sesudah, laporkan jujur apa yang terverifikasi
   dan apa yang belum. Jangan menyatakan "rapi"/"selesai" untuk tata letak sebelum foto diperbesar dilihat.
5. Jangan commit kecuali diminta. Matikan proses yang kamu jalankan (Chrome headless, server sementara).

## Mode

### direction — tentukan atau cek arah desain
- Pilihan logo, palet, dan font dikerjakan lewat **identitas-brand**; mode ini menyatukannya dengan kepadatan, bentuk, dan gerak.
- App baru / belum punya gaya: jalankan Langkah 0 penuh, usulkan 2–3 arah berbeda (masing-masing: kartu arah desain + contoh token
  warna/font/radius/kepadatan, termasuk palet gelap yang diturunkan dari aksen dan keputusan emoji), user memilih, lalu terapkan sebagai token
  (tanpa menambah komponen).
- App lama: cek apakah UI sekarang **cocok dengan tujuannya** (lihat tabel di reference). Laporkan ketidakcocokan (mis. app finansial
  terasa main-main, app baca terlalu padat, app hiburan terasa seperti form kantor) dan usulkan penyesuaian token — tanya sebelum mengubah.

### audit — cek teknis (tidak memperbaiki)
Skor 0–4 per dimensi, total /28 (25–28 Sangat baik · 20–24 Baik · 14–19 Cukup · <14 Perlu rombak):
- **Kesesuaian dengan arah desain:** token, font, kepadatan, bentuk, gerak konsisten dengan kartu arah desain; tidak ada gaya nyasar dari app lain.
- **Tata letak & keterbacaan:** garis kiri bersama, kolom ikon/label/angka sejajar di semua daftar, panah select berjarak dari tepi,
  satu fokus per layar, skala spasi & hukum kedekatan, ukuran/line-height/lebar baris, **hover jelas terlihat** di terang & gelap.
  `align.js` (lewat `cek.mjs`) harus bersih + foto diperbesar sudah dilihat; tanpa itu skor dimensi ini maksimal 2.
  Ukur dari CSS/computed style dan screenshot yang di-zoom.
- **Hierarki teks:** urutan mata = urutan baca yang ditulis di awal; peran teks berjarak jelas, tiga tingkat tinta. `hierarki.js` bersih dengan `fokus`
  terisi + foto picing sudah dilihat; tanpa itu skor dimensi ini maksimal 1.
- **Aksesibilitas & form:** kontras, target klik, ukuran font/input, fokus terlihat (otomatis lewat `scripts/a11y.js`), urutan Tab/Enter di form (field → field → submit, `enterkeyhint` di HP — jalankan
  `scripts/tab-order.js`), validasi saat blur dengan pesan spesifik di field, submit tidak di-disable diam-diam, fokus keyboard terlihat
  (awas outline terpotong `overflow:hidden`), tombol hover juga muncul saat `:focus-within`, ikon-only ber-`aria-label`, label form terlihat,
  heading berurutan, tidak ada tombol di dalam link.
- **Performa:** gambar lazy + rasio tetap, tanpa animasi properti layout, tanpa N+1 request, paging/virtualisasi, bundle ramping.
- **Tema & responsif:** tanpa tumpang tindih (`scripts/overlap.js` bersih di 320/390/820/1440/2560 + dengan menu/dialog terbuka, skala
  z-index token, konten tidak tertutup header/bottom nav), semua warna lewat token, mode gelap lengkap dengan latar berona aksen (bukan hitam/abu netral), tanpa scroll horizontal
  di 320/390/820/1440/2560px, font menyesuaikan tablet/HP, input ≥16px di layar sentuh, `svh`/`dvh` (bukan `100vh` polos) & awalan `-webkit-` untuk Safari, batas lebar
  konten di layar besar, kartu/kontrol tidak menggantung, tabel di HP jadi kartu/scroll di kontainer, target sentuh ≥24px (ideal 44px).
- **Konsistensi & umpan balik:** pola sama untuk aksi sama, komponen dipakai ulang, tanpa gaya yatim, satu set ikon, satu istilah per konsep,
  angka/tanggal/uang lewat satu helper locale app (default `id-ID`). Umpan balik lengkap: skeleton seukuran konten, toast spesifik untuk aksi yang mengubah data,
  modal konfirmasi (bukan `window.confirm`) hanya untuk aksi berbahaya + "Urungkan" untuk yang bisa dipulihkan, state kosong/gagal/offline,
  peringatan perubahan belum disimpan, navigasi aktif & tombol Back yang benar. Konten ekstrem tidak merusak layout.
Laporan: tabel skor → temuan **P0** (memblokir) / **P1** (berat, termasuk gagal WCAG AA) / **P2** (mengganggu) / **P3** (kosmetik), masing-masing
`file:baris`, dampak, perbaikan konkret. Sedikit P3. Sebutkan yang sudah bagus.

### critique — review desain
- Vonis pertama: **apakah UI ini cocok dengan tujuan & penggunanya, dan terasa milik app ini — atau generik/menyerupai app lain?**
- Skor 10 heuristik Nielsen (0–4, jujur — kebanyakan app nyata 20–32/40).
- Beban kognitif: maks ~4 pilihan terlihat per titik keputusan; satu aksi utama; hierarki jelas.
- Tes picing (`<layar>-picing.png`): sebutkan 3 hal paling menonjol, bandingkan dengan 3 hal yang dicari pengguna. Beda → masalah prioritas.
- Tes 3 detik dari screenshot: apa yang dilihat pertama, apakah itu yang terpenting? Tarik garis kiri imajiner — apa yang melenceng?
- Tes karakter: kalau logonya ditutup, apakah app ini masih bisa dikenali & terasa sesuai temanya?
- Tes hampa (app santai): dari screenshot layar pertama di 1440 & 390px, apa yang diingat? "Kotak input di latar polos" = gagal → `ekspresif.md`.
- Sepuluh pertanyaan bedah ([bedah.md](reference/bedah.md)) untuk tiap layar utama, plus bagian *Struktur* ([alur.md](reference/alur.md)):
  peta app dan tabel tugas utama dengan jumlah langkah yang benar-benar diklik.
- Saran perbaikan menyebut produk acuan yang bagus di aspek itu dan pola persis yang dipinjam (bukan tampilannya).
- Laporan: kesan umum, 2–3 kekuatan, 3–5 masalah prioritas dengan perbaikan & mode yang disarankan. Tanya user mau perbaiki yang mana
  (AskUserQuestion), kecuali masalahnya < 3.

### hierarki — arahkan mata ke isi yang dicari
Jalankan langkah kerja di [hierarki.md](reference/hierarki.md): tulis urutan baca → ukur (`cek.mjs --fokus`) → beri peran → **redupkan sekitar dulu**,
baru kuatkan fokus → bukti foto sebelum/sesudah + picing. Meredupkan tombol = keputusan: ikuti *Putuskan bareng user*. Hanya ukuran, berat, tinta, bingkai, dan jarak; tanpa ganti font, hue, struktur, atau fungsi.
Wordmark/logo perlu dikecilkan → tunjukkan fotonya dan tanya dulu.

### polish — perbaiki detail
Urutan: (1) tugas rusak / state menyesatkan / jalur tak bisa diakses → (2) state hilang: loading (skeleton), kosong, error, offline, sukses (toast), disabled, konfirmasi aksi berbahaya (modal), perubahan belum disimpan,
validasi form — lihat `interaksi.md` & `form.md` → (2b) tes konten ekstrem (`konten.md`) →
(3) **hierarki teks lewat mode `hierarki`** (selalu, bukan bila sempat), alur, responsif, drift dari arah desain → (4) konsistensi visual & gerak → (5) bersih-bersih kode.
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
- Klik → konten berubah < 100 ms terasa instan; tombolnya sendiri menanggapi seketika (keadaan tekan); isi yang dimuat > ~1 detik memakai skeleton seukuran konten, bukan spinner layar penuh.
- Optimistic update untuk aksi kecil (+ undo lewat toast), rollback kalau gagal; perbarui satu item di tempat, bukan reload daftar.
- Backend: index sesuai filter + urutan, COUNT hanya saat perlu, `size+1` untuk `hasMore`, relasi dimuat per halaman sekaligus.
- Pencarian debounce ~250 ms, state di URL, tombol Back berfungsi; shortcut tak terlihat boleh (tanpa badge).
- Durasi & intensitas gerak mengikuti tingkat gerak app (`gerak.md`), hormati `prefers-reduced-motion`.
- Gambar lazy + `decoding="async"`; prefetch hanya bila murah dan hampir pasti dibuka.

### all
Langkah 0 → `audit` → `critique` → tanya prioritas user → `distill`/`quieter` bila perlu → `hierarki` → `polish` → `speed` → foto ulang + laporan akhir.

## Dasar keputusan
[dasar.md](reference/dasar.md) mencatat sumber tiap aturan, kekuatan buktinya (**A** standar · **B** riset · **C** panduan ahli · **D** pendapat), dan batasnya.
- Mengusulkan sesuatu yang mengubah hasil → sebut dasarnya dan tingkatnya. Tingkat D ditawarkan sebagai pilihan, tidak disebut aturan.
- Keputusan baru yang belum ada di sana → cari sumbernya dulu, termasuk yang membantah. Tidak ketemu → bilang terus terang bahwa itu pendapat.
- Jangan pernah mengarang sumber, angka, atau kutipan.

## Alat

Semua di `~/.claude/skills/ui-polish/scripts/` (Node ≥ 18, tanpa npm install). Hasil ke scratchpad, jangan ke repo.

**Kontras** — `node scripts/contrast.mjs "#6e6861" "#f7f6f3" ["#fg" "#bg" ...]` → rasio + lulus/gagal AA tiap pasangan.

**Cek semua sekaligus** — `node scripts/cek.mjs <url-lengkap | file.html> [--theme light,dark] [--sizes 390x844,...] [--login '<js>'] [--before '<js>'] [--fokus '<selector>'] [--out <dir>]`
atau untuk beberapa layar: `node scripts/cek.mjs --screens <file.json | json> [--theme …] [--sizes …] [--out <dir>]`
- `--screens`: `[{"name":"pin","url":"http://localhost:5173/","logout":true}, {"name":"utama","url":"…","login":"<js>"},
  {"name":"kosong","url":"…?tampil=saved"}, {"name":"error","url":"…","before":"<js memaksa fetch gagal>"}]`. `logout` menghapus cookie +
  storage origin itu; `login` dijalankan sekali dan sesinya dipakai layar berikutnya (urutkan: layar logout dulu); `before` dijalankan di tiap ukuran.
  Screenshot diberi awalan nama layar; ringkasan akhir per layar. Rakit JSON berisi PIN/password dari `process.env` lalu kirim inline — jangan tulis ke file.
- Menjalankan `overlap.js`, `tab-order.js`, `icon-center.js`, `a11y.js`, `align.js`, `aksen.js`, `hierarki.js` di tiap ukuran × tema, menyimpan screenshot, mencetak ringkasan temuan.
- `aksen.js` mengukur latar pekat (chroma OKLCH ≥ 0,06; gambar/foto tidak dihitung): **bidangPekat** bila total > 15% layar, **bidangLuas** bila satu elemen ≥ 8%.
  Persentasenya selalu dicetak (`· [aksen] latar pekat …`). Kontras lolos tidak berarti porsi warna benar: ini yang menangkapnya. Halaman hero/landing yang
  memang berwarna: naikkan batas lewat `--before 'window.__aksenMax=0.25;window.__aksenBidang=0.2'` dan tulis alasannya di laporan.
- `hierarki.js` memperkirakan urutan mata (ukuran × berat × jarak terang-gelap): **fokusKalah**, **itemRamai** (> 4 hal minta perhatian per item),
  **tombolNgambang** (tombol ikon tanpa tulisan, bingkai, atau latar), **tebalBerlebih**, **tintaRata**, **abuKembar**. **Selalu isi `fokus`** (`--fokus '.item h3'` atau `"fokus"` per layar di `--screens`); tanpa itu
  cek terpentingnya tidak jalan. `cek.mjs` juga menyimpan `<layar>-picing.png` (diburamkan) — **lihat**.
- Sekali per layar menjalankan `identitas.js`: favicon SVG / apple-touch-icon / theme-color tidak ada, warna berona di favicon/ikon/manifest/theme-color
  yang tidak ada di palet token `:root` (sisa arah lama), dan favicon berupa ikon garis ala set ikon UI. Panel pembanding (tab terang/gelap,
  16/32/64px, ikon Home Screen, theme-color, palet, wordmark) disimpan sebagai `<layar>-identitas.png` — **lihat** untuk menilai apakah
  bentuk & font ikon masih sejalan dengan arah desain; script tidak bisa menilai itu.
- Sebelum cek, menekan Tab sekali (mode keyboard) supaya cek fokus melihat `:focus-visible` seperti pengguna keyboard.
- Menyalakan Chrome headless sendiri (profil sementara) bila port 9333 belum terbuka, dan mematikannya lagi. Tema lewat `localStorage[THEME_KEY]`
  + `prefers-color-scheme`; ukuran ≤ 820px memakai emulasi sentuh.
- Berikan **satu URL lengkap** (`http://localhost:3000/halaman`) — di Git Bash (Windows), argumen `/path` terpisah diubah jadi path Windows.
  File HTML statis tanpa server (laporan hasil script, dll.) → beri path file-nya; dibuka sebagai `file://` (juga di `url` `--screens`).
- Hasilnya kandidat: pastikan dengan melihat screenshot. Hover & alignment piksel tetap lewat `shot.mjs` (clip + zoom).
- App yang memang hanya punya tema terang → `--theme light` (kalau tidak, tiap ukuran gelap ditandai "tema tidak berganti").
- Untuk membuktikan cek menangkap bug yang sudah diperbaiki: jalankan ulang dengan `--before` yang menyuntik CSS lama (`<style>` dengan nilai
  sebelum perbaikan) — temuan harus muncul, lalu hilang tanpa suntikan.

**Screenshot** — jalankan Chrome headless dulu (`cek.mjs` mencari Chrome sendiri / env `CHROME`), lalu skrip.
`$CHROME` = path Chrome sesuai OS — macOS `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`,
Linux `google-chrome`/`chromium`, Windows (Git Bash) `/c/Program Files/Google/Chrome/Application/chrome.exe`:
```bash
"$CHROME" --headless=new --remote-debugging-port=9333 \
  --user-data-dir="<scratchpad>/chrome-prof" --no-first-run about:blank &
node scripts/shot.mjs <base-url> <folder-output> '<json-shots>' ['<js-login>']
```
- `json-shots`: `[{"name":"home-light","path":"/","w":1440,"h":900,"theme":"light","js":"<opsional, dijalankan sebelum foto>","hover":".nav .item:nth-child(2)"}]`
- `hover`: selector CSS atau `[x, y]` — memicu `:hover` sungguhan sebelum foto (untuk mengecek visibilitas hover).
- `js` yang mengembalikan nilai akan dicetak (`js <nama>: ...`) — dipakai untuk pengukuran, mis. isi `scripts/icon-center.js`
  (`"js": <isi file sebagai string JSON>`) untuk cek ikon di tengah tombol; gabungkan dengan `hover` agar tombol yang muncul saat hover ikut diukur.
- `scripts/overlap.js` sebagai `js` → menandai elemen yang melebihi lebar layar (penyebab scroll horizontal), teks/tombol yang tertutup elemen
  lain (di atas & di dasar halaman, mis. oleh bottom nav), ikon yang menabrak teks di input, teks terpotong tanpa ellipsis, dan z-index ≥ 1000.
  Jalankan di tiap ukuran layar (satu shot per ukuran) dan dengan menu/dialog terbuka.
- `scripts/a11y.js` sebagai `js` → kontras teks terhadap latar sebenarnya (latar bertumpuk dihitung; gambar/gradient dilewati), target klik < 24px
  (label & kotak pembungkus input ikut dihitung, tautan dalam kalimat dikecualikan), font < 11px (< 13px di layar sentuh), input < 16px di layar
  sentuh, dan fokus keyboard yang tidak terlihat (termasuk `:focus-within` di pembungkus). Lewat `shot.mjs`, tekan Tab dulu agar cek fokus akurat.
- `scripts/tab-order.js` sebagai `js` → mencetak urutan Tab, lalu menandai `tabindex` positif, urutan yang melompat mundur di dalam form/dialog,
  link/tombol yang menyela field terakhir → submit, `<button>` tanpa `type` yang ikut jadi submit, dan `enterkeyhint` yang salah/tidak ada.
  Buka dulu dialog/form yang mau dicek (lewat `js` sebelumnya atau `path`).
- `scripts/align.js` sebagai `js` → **kiri**: elemen yang meleset 1–8px dari garis kiri yang dipakai saudara-saudaranya (diukur dari tinta yang
  terlihat: bingkai/latar, input, atau glyph teks pertama — mis. checkbox dengan margin bawaan 4px; menyebut elemen di dalamnya yang meleset);
  **kananBergerigi**: chip/tag/tombol `flex-wrap` yang barisnya berakhir di x berbeda-beda padahal kolomnya punya kontrol selebar penuh;
  **garisDasar**: teks sebaris (angka + satuan, nomor + judul) yang tidak satu garis dasar; **tengahVertikal**: tombol absolut/fixed (Kunci, ⋯, ×)
  yang tengahnya meleset > 2px dari teks/elemen di sebelahnya; **menggantung**: grid berkolom ≥ 2 yang isinya hanya mengisi kolom kiri
  (mis. layar PIN/login/error yang ikut memakai tata letak dua kolom halaman utama), atau layar pendek yang isinya menempel di atas dengan
  kosong besar di bawah (layar satu isi → tengah vertikal). Teks paragraf yang membungkus dan isi yang sengaja rata tengah tidak ditandai.
- `clip`: `[x, y, w, h]` (+ `zoom`, default 2) — foto hanya area itu dan diperbesar, untuk mengecek alignment per piksel (mis. sidebar `[0,60,240,260]`).
- Hati-hati dengan `js` yang mengklik: klik bisa mengubah data user (mis. favorit). Kembalikan seperti semula atau hindari.
- `theme` diset lewat `localStorage` key dari env `THEME_KEY` (default `theme`).
- `js-login` (opsional): JS sekali jalan di halaman pertama untuk login ke app **lokal** user memakai akun demo dari `.env` project
  (dirakit dari `process.env`; jangan tulis password di chat/file).
- Selesai: matikan Chrome headless (proses dengan `remote-debugging-port=9333`) dan hapus folder profilnya.

**Uji mandiri script cek** — `node scripts/selftest.mjs`. Menyajikan `scripts/fixtures/` lewat server bawaan Node (tanpa npm/npx) dan
memastikan tiap cek menangkap kesalahan yang disengaja (`align-salah.html`, `menggantung.html`) dan bersih di pola wajar (`ok.html`).
**Wajib dijalankan dan lulus setelah mengubah script cek apa pun.** Temuan baru dari app nyata (positif palsu atau kesalahan yang lolos) →
tambahkan polanya ke fixture yang sesuai + harapannya di `EXPECT` di `selftest.mjs`, baru ubah script-nya.

Hanya untuk app user sendiri di localhost / host test yang user sebutkan.
