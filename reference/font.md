# Memilih font yang punya rasa

Untuk app santai/tidak serius (hiburan, hobi, koleksi, kuis, komunitas, app iseng) yang terasa **kaku** walau tata letaknya sudah rapi.
Peran display/UI/fungsional dan teknik penempatan judul ada di `ekspresif.md`; file ini soal **memilih font-nya**: membaca rasa dari bentuk
huruf, katalog per rasa, cara mencoba dengan teks asli, dan tempat mencari sendiri. Semua font di katalog gratis untuk komersial
(Google Fonts = SIL OFL; Fontshare = ITF Free Font License) dan sudah dicek ada di katalog masing-masing (2026-12).

## Kenapa terasa kaku

Kaku hampir selalu datang dari kombinasi ini, bukan dari satu font jelek:
- **Satu neo-grotesk untuk semuanya** (Inter, Roboto, Geist, SF) dengan berat 500–600 seragam. Itu suara produk SaaS/admin.
- **Tidak ada kontras**: judul cuma 1.3× isi, berat sama, gaya sama. Mata tidak menemukan "suara" app.
- **Tracking rapat ala dashboard** (`-0.01em` di semua ukuran) dan `line-height` 1.5 di judul besar.
- **Font dipilih karena aman/tren**, bukan dari konsep app. Inter yang tidak dipilih dengan sengaja adalah tanda "tidak ada yang memutuskan
  tipografi"; Space Grotesk/Syne/Clash Display adalah versi "biar terlihat didesain" yang sama klisenya.

## Yang dilakukan app santai yang berhasil

| App | Display | UI / isi | Pelajaran yang bisa dipakai |
|---|---|---|---|
| Duolingo | Feather Bold (custom, terminal membulat dari bentuk maskot burung hantu) | DIN Next Rounded | Bentuk huruf **diturunkan dari konsep/maskot**. Isi tetap font rounded yang tenang, saudara dari display. |
| Discord | ABC Ginto Nord (berat, lebar, rapat, kapital) | gg sans (custom) | Judul berisik untuk marketing, UI font sendiri yang ramah. Nama & detail font ("g" kecil, *good game*) dari budaya penggunanya. |
| Spotify | Spotify Mix (custom, Dinamo, 2024) | Spotify Mix | Satu keluarga variable dengan rentang lebar & berat besar + alternate → bisa kalem di daftar lagu, ekspresif di kampanye. |
| Headspace | HS Apercu (versi custom Apercu, 2024) | HS Apercu | Lengkung huruf diambil dari senyum maskot. Dipilih karena bisa bergeser dari main-main ke klinis. |
| Mailchimp | Cooper Light (2018) → Means (Commercial Type) | sans netral | Serif "hangat-santai" untuk suara brand. Cooper akhirnya diganti karena **berat terbatas dan buruk di UI** → font berkarakter tetap harus lulus uji UI. |
| Gumroad | ABC Favorit besar (± 96px) | ABC Favorit | Font isi biasa saja; karakternya dari **skala ekstrem** + border hitam & bayangan keras. Font tidak harus aneh kalau komposisinya berani. |

Pola yang berulang: (1) karakter dari konsep app, bukan tren; (2) display dan UI dipisah, atau satu keluarga dengan rentang lebar/berat besar;
(3) font isi tetap tenang dan terbaca, versi lembut dari suara brand; (4) font yang gagal di UI diganti, sebagus apa pun di poster.

## Membaca rasa dari bentuk huruf

Ini yang dilatih supaya bisa menilai font apa pun, termasuk yang tidak ada di katalog. Lihat huruf **a g e s R y 0** di ukuran 64px.

| Ciri | Ke arah ramah / santai | Ke arah resmi / tegas |
|---|---|---|
| Ujung goresan (terminal) | membulat, menggembung | lurus terpotong, tajam |
| Bentuk lengkung | bulat penuh, geometris lembut | persegi-bulat, kaku |
| Bukaan (aperture) c e s | terbuka lebar → terbaca, hangat | tertutup → padat, dingin |
| a / g | satu tingkat (ɑ, ɡ) → kekanakan, ringan | dua tingkat (a, g) → dewasa, editorial |
| Tinggi x | besar → ramah, terbaca di kecil | kecil → elegan, butuh ukuran lebih besar |
| Lebar | lebar → santai, percaya diri · sempit tebal → poster, berisik | sedang |
| Kontras goresan | rendah & bulat → lembut · sangat tinggi (Bodoni) → mewah, drama | sedang |
| Serif | serif lunak/membulat (Cooper, Fraunces `SOFT`) → retro hangat | serif tajam berkurung → buku, institusi |
| Detail aneh (ink trap, ekor, kaki miring) | memberi suara; aman di display | mengganggu di teks < 16px |

Cara pakai: tulis 2–3 kata rasa app (dari kartu arah desain) → terjemahkan ke ciri di tabel → cari font yang memenuhi ciri itu.
Contoh: "jajan, rame, murah meriah" → terminal bulat, tebal, lebar, a satu tingkat → Bagel Fat One / Rammetto One untuk display.

## Katalog per rasa

Format: **display** (wordmark & judul ≥ 24px) · *UI pasangan* · cocok untuk · jebakan. `FS` = Fontshare, sisanya Google Fonts.

1. **Empuk & ramah** — Fredoka, Baloo 2, DynaPuff, Sniglet, Sour Gummy (punya sumbu lebar), Chubbo FS, Pilcrow Rounded FS
   · *Figtree, Nunito, Pally FS* · app anak, kebiasaan/streak, tanaman, hewan peliharaan, kuis ringan
   · Rounded di display **dan** isi = terasa TK. Biasanya display rounded + isi humanis berbukaan lebar (Figtree) cukup.
2. **Tebal & berisik (poster)** — Bagel Fat One, Rammetto One, Chango, Bowlby One, Titan One, Lilita One, Dela Gothic One, Climate Crisis,
   Tanker FS, Boxing FS · sempit: Anton, Bebas Neue, Archivo (sumbu lebar) · *Schibsted Grotesk, Hanken Grotesk, Archivo*
   · game kecil, kuis, acara, jajanan, downloader/hiburan · Hanya untuk 1–4 kata. Kapital semua + rapat; tidak pernah untuk label tombol.
3. **Retro hangat (70-an, dapur, piringan hitam)** — Shrikhand, Young Serif, Fraunces (atur `SOFT` 100 + `WONK` 1), Gloock, Agbalumo, Bonny FS,
   Gambarino FS · *Instrument Sans, Figtree, General Sans FS* · resep, kafe, musik, toko kecil, catatan keluarga
   · Gaya Cooper/Shrikhand sangat dikenal → pakai di wordmark & satu judul, bukan setiap heading.
4. **Editorial santai (majalah, koleksi, film)** — Instrument Serif (bagus miring), Fraunces, DM Serif Display, Bodoni Moda, Libre Caslon Display,
   Zodiak FS, Gambetta FS, Boska FS · *Instrument Sans, Switzer FS, Satoshi FS* · daftar tontonan, bacaan, koleksi, jurnal, galeri
   · Serif kontras tinggi perlu ukuran besar (≥ 32px) dan menipis di layar gelap; satu kata miring di judul sudah cukup.
   · **Menu cetak / bistro** (dipilih user untuk Walk & Eats): **Cormorant Garamond 700** (judul, nama item, nomor miring 600, "&" miring
   berwarna aksen) + **Libre Caslon Text** (keterangan miring, pilihan filter) + font sistem untuk tombol. Jebakan yang ditolak user:
   Fraunces raksasa di latar hijau tua + emas (terasa restoran mahal, "aneh"); Young Serif/Instrument Serif/DM Serif dipasang di kartu
   UI generik (font benar, struktur salah → kesan menu hilang). Genre menu lain: kedai ketik = Special Elite + Courier Prime;
   kopitiam/diner = Abril Fatface + Archivo Narrow.
5. **Grotesk berkarakter (kreatif, komunitas, musik)** — Bricolage Grotesque (sumbu `opsz` & `wdth`), Familjen Grotesk, Cabinet Grotesk FS,
   Unbounded, Gabarito, Funnel Display, Parkinsans, Mona Sans / Hubot Sans (sumbu lebar 75–125), Melodrama FS
   · *Hanken Grotesk, Onest, Switzer FS* · tool kreatif, komunitas, playlist, portofolio, landing app iseng
   · Paling dekat dengan "SaaS"; karakternya baru keluar kalau dipakai tebal (700–800) dan besar. Clash Display & Satoshi sudah jadi
   default-nya Fontshare, setara Space Grotesk.
6. **Tulisan tangan / coretan** — Shantell Sans (sumbu `INFM` informal & `BNCE` loncat, tetap terbaca), Caveat, Gochi Hand, Playpen Sans,
   Gaegu, Comico FS · *Nunito, Figtree* · catatan, jurnal, anotasi, app anak, state kosong
   · Hanya untuk aksen pendek (anotasi, catatan tempel). Shantell Sans satu-satunya yang layak untuk paragraf pendek.
7. **Pixel / digital retro** — Pixelify Sans, Silkscreen, Press Start 2P, VT323, Jersey 10, Tiny5, Handjet, Doto (titik, sumbu `ROND`)
   · *JetBrains Mono, Martian Mono* atau sans netral · game, kuis, skor, nostalgia, app timer
   · Press Start 2P lebar sekali → maksimal beberapa kata. Font pixel dipakai di kelipatan ukuran aslinya supaya tidak kabur.
8. **Teknis tapi iseng** — Recursive (sumbu `CASL` santai 0–1 + `MONO`), Martian Mono, Kode Mono, Space Mono, Geist Mono
   · *Recursive (sans), Geist* · tool developer pribadi, terminal-ish, catatan kode, app hitung
   · Mono di judul + sans di isi; mono untuk isi panjang melelahkan.
9. **Kawaii / rasa Jepang** — Mochiy Pop One, Darumadrop One, Zen Maru Gothic, Yusei Magic, Kiwi Maru · *Zen Maru Gothic, M PLUS Rounded 1c*
   · anime, stiker, koleksi figur, makanan Jepang · File besar karena glyph Jepang → muat subset `latin` saja (Google Fonts membaginya otomatis per `unicode-range`; self-host: subset).

Ingat aturan `ekspresif.md`: maksimal dua keluarga, display ≥ 20–24px, isi enak dibaca dulu.

## Membuat font yang sama terasa hidup

Sebelum ganti font, coba ini (sering cukup untuk app yang setengah kaku):
- **Kontras berat**: judul 800, isi 400. Hindari 500/600 di mana-mana.
- **Lompatan skala**: judul layar ≥ 2× isi; satu elemen per layar boleh 4–6×.
- **Tracking per ukuran**: display `-0.03em` s/d `-0.05em`, isi `0`, kapital kecil `+0.06em` s/d `+0.1em`.
- **`line-height` per ukuran**: display 0.9–1.05, isi 1.5–1.6.
- **Sumbu variable**: `font-variation-settings: "SOFT" 100, "WONK" 1` (Fraunces), `"CASL" 1` (Recursive), `"wdth" 125` (Mona Sans),
  `"INFM" 60` (Shantell Sans); `opsz` otomatis lewat `font-optical-sizing: auto`.
- **Alternate & fitur**: `font-feature-settings: "ss01"` (di banyak grotesk berisi a/g alternatif — cek di halaman font), `"tnum"` untuk skor/durasi.
- **Satu kata beda gaya**: serif miring di tengah judul sans, atau warna aksen. Satu kata per judul.
- `text-wrap: balance` di judul, `text-wrap: pretty` di paragraf.

## Cek dengan teks asli (wajib sebelum menawarkan)

Font dinilai dari spesimen berisi **kata-kata app itu sendiri**, bukan "The quick brown fox". Pakai `scripts/font-spesimen.mjs`:

```bash
node scripts/font-spesimen.mjs <out.html> '<json>'      # atau path file .json
```
```json
{
  "teks": { "wordmark": "Jajanin", "judul": "Cari jajanan dekat kamu", "isi": "Simpan tempat favorit, tandai yang sudah dicoba.",
            "tombol": "Simpan tempat", "angka": "Rp12.500 · 4,8 · 1.204 ulasan" },
  "arah": [
    { "nama": "Poster", "display": "gf:Bagel Fat One:400", "ui": "gf:Schibsted Grotesk:400;600" },
    { "nama": "Retro",  "display": "gf:Shrikhand:400",     "ui": "gf:Figtree:400;600" },
    { "nama": "Empuk",  "display": "fs:chubbo:700",        "ui": "gf:Nunito:400;700", "aksen": "#e4572e", "latar": "#fff4e6" }
  ]
}
```
Format font: `gf:<Nama Google Fonts>:<berat;berat>` atau `fs:<slug-fontshare>:<berat>`. Tambahan per arah (opsional): `aksen`, `latar`,
`latarGelap`, `variasi` (isi `font-variation-settings` untuk display, mis. `"\"SOFT\" 100, \"WONK\" 1"`), `tracking` (display, mis. `-0.04em`).

Lalu foto (`shot.mjs` dengan base `file:///<path>/out.html` dan `"path": ""`) di 1440 dan 390px, dan lihat. Spesimen menampilkan tiap arah
dalam terang dan gelap: wordmark, judul, isi 15px, tombol, angka, label kecil 12px, dan judul kata panjang Bahasa Indonesia.

Yang dinilai:
1. **Kesan 3 detik**: apakah tiap arah terasa seperti app ini (bukan app lain user)? Tutup wordmark — masih terasa?
2. **Isi 13–15px**: terbaca di 390px? `il1 O0 rn/m` tidak tertukar? Angka Rupiah & desimal koma rapi? (Angka di spesimen memakai
   `tabular-nums`; di beberapa font — mis. Schibsted Grotesk — angka tabular jadi renggang, jadi pakai `tnum` hanya di kolom/skor.)
3. **Kata panjang** ("pemberitahuan", "mengunduh semua"): font lebar/tebal bisa memecah judul jadi 3 baris di HP → kecilkan atau ganti versi sempit.
4. **Gelap**: font tipis/kontras tinggi terlihat lebih tipis di latar gelap; naikkan satu tingkat berat atau pilih yang lebih tebal.
5. **Berat file**: hanya berat yang dipakai; display satu berat. Total font ≤ ~150 KB.

Tawarkan **2–3 arah yang benar-benar berbeda rute** (mis. rounded vs poster vs retro), bukan tiga grotesk mirip. Sertakan alasan dari konsep app
dan screenshot spesimennya.

## Memuat di app

- Google Fonts: `https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Figtree:wght@400;600&display=swap`, atau self-host lewat
  `@fontsource/<nama>` / `@fontsource-variable/<nama>` / `next/font/google` (tanpa request ke Google, tanpa geser layout).
- Fontshare: `https://api.fontshare.com/v2/css?f[]=chubbo@400,700&display=swap` (satu `<link>` per keluarga — beberapa `f[]` sekaligus
  hanya mengembalikan yang pertama; URL font-nya `//cdn…`, jadi rusak di `file://`), atau unduh ZIP dari halaman font lalu self-host (`.woff2`).
- `font-display: swap` + fallback yang mirip ukurannya (`size-adjust`/`ascent-override`, otomatis di `next/font` & Fontaine) supaya tidak loncat.
- `preload` hanya untuk font display yang muncul di layar pertama.
- Token: `--font-display`, `--font-ui`, `--font-mono`; komponen tidak menulis nama font langsung.

## Daftar default yang harus punya alasan

Bukan dilarang, tapi kalau dipakai harus bisa menjawab "kenapa ini untuk app ini":
Inter, Roboto, Poppins, Montserrat, Open Sans, Plus Jakarta Sans, DM Sans, Manrope, Outfit, Geist (sebagai satu-satunya font) ·
Space Grotesk, Syne, Clash Display, Satoshi, Cabinet Grotesk ("biar unik") · Playfair Display ("biar elegan") · Lobster, Pacifico ("biar fun").
Dan jangan memakai font yang sama dengan app user lain yang tujuannya berbeda (`arah-desain.md` langkah 4).

## Tempat mencari sendiri (dan melatih mata)

- **Fonts In Use** — font yang dipakai brand/produk nyata, bisa dicari per font & per industri: https://fontsinuse.com/
- **Typewolf** — situs nyata per font + padanan gratis dari font berbayar: https://www.typewolf.com/
- **Google Fonts** (filter kategori & sumbu variable): https://fonts.google.com/ · katalog mentah (JSON): https://fonts.google.com/metadata/fonts
- **Fontshare** (ITF, 100 keluarga gratis komersial): https://www.fontshare.com/ · daftar (JSON): https://api.fontshare.com/v2/fonts
- **Velvetyne** (open source, eksperimental, cocok poster/display): https://velvetyne.fr/
- **Collletttivo** (open source, display berkarakter): https://www.collletttivo.it/
- **uncut.wtf** (kurasi font gratis tidak biasa; cek lisensi tiap font): https://uncut.wtf/
- **Fontsource** (paket npm self-host untuk font open source): https://fontsource.org/

Sebelum menyebut font di katalog lain, pastikan namanya ada (unduh katalog JSON di atas lalu cari) — jangan menebak nama/slug.

Latihan: buka satu app santai yang disukai user, cari font-nya di Fonts In Use, isi tabel "Membaca rasa" untuk font itu, lalu cari padanan
gratisnya dengan ciri yang sama. Lima kali latihan seperti ini lebih berguna daripada menghafal daftar.

## Sumber

- Duolingo × Monotype, Feather: https://www.monotype.com/resources/case-studies/duolingo · Fonts In Use: https://fontsinuse.com/uses/59497/duolingo-app
- Discord, gg sans: https://support.discord.com/hc/en-us/articles/9507780972951 · Dinamo custom: https://abcdinamo.com/custom/discord
- Spotify Mix: https://newsroom.spotify.com/2024-05-22/introducing-spotify-mix-our-new-and-exclusive-font/ · https://abcdinamo.com/news/spotify
- Headspace rebrand (Colophon, HS Apercu): https://www.printmag.com/branding-identity-design/headspaces-refreshed-identity-offerings-signal-new-era-of-empowered-well-being/
- Mailchimp Cooper → Means: https://fontsinuse.com/uses/39539/mailchimp-identity-2018-redesign
- Gumroad (ABC Favorit, neo-brutal): https://www.webdesignhot.com/design.md/gumroad/
- Inter & Space Grotesk sebagai tanda default AI: https://aiskill.market/blog/banning-inter-the-font-tell · https://fontalternatives.com/blog/neo-grotesk-fatigue-2026/
- Fontshare & lisensi ITF FFL: https://www.indiantypefoundry.com/news/introducing-fontshare
- Learn UI Design, pairing fonts: https://learnui.design/blog/guide-pairing-fonts.html
