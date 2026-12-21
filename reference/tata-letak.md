# Tata letak & keterbacaan

Prinsipnya berlaku di semua app; **angka** (ukuran, spasi, radius, warna) diambil dari kartu arah desain app (`arah-desain.md`).
Angka di sini hanya contoh default bila app belum punya sistem.

## Alignment
- Konten satu kolom berbagi **garis kiri yang sama** (judul, teks, input, tombol, grid) — diukur dari tepi konten.
- **Sesedikit mungkin garis alignment** per layar: elemen baru menempel ke garis yang sudah ada (tepi konten, kolom isi, kolom kanan),
  bukan membuat x baru. Makin sedikit garis vertikal yang berbeda, makin tenang layarnya.
- **Tanda kutip menggantung:** kutipan/blockquote → tanda kutip pembuka di luar garis teks (`hanging-punctuation: first` + fallback
  `text-indent: -0.45em`), huruf pertama tetap di garis kiri.
- **Radius konsentris:** radius dalam = radius luar − jarak di antaranya (kartu 16 + padding 8 → isi 8), bukan radius sama di dua lapis.
- **Sorotan menjorok keluar:** latar sorotan (`<mark>`, hasil cari, teks terpilih) melebar sedikit dari teksnya tanpa menggesernya
  (`padding: 0 .15em; margin: 0 -.15em; box-decoration-break: clone`) dan cukup kontras untuk menonjol.
- Satu sistem perataan per blok (rata kiri untuk tool/data; rata tengah untuk layar tunggal pendek atau app yang arahnya memang editorial/poster).
- Ikon + teks sejajar tengah vertikal; angka di kolom rata kanan + `tabular-nums`; label form rata dengan tepi field.
- Elemen sejenis (kartu, baris, chip) tinggi & padding sama; tombol sebaris dengan input punya tinggi sama.
- **Daftar bertingkat & menu samping:** semua baris memakai **kolom yang sama** — kolom ikon (lebar sama, mis. 16px) lalu label di x yang sama.
  Penanda warna/titik/avatar duduk *di dalam* kolom ikon (di tengahnya), bukan di sebelahnya, supaya tidak terlihat "melayang".
  Anak menjorok dengan kelipatan tetap (mis. 16px). Kolom angka/jumlah sejajar di semua bagian (menu atas & daftar folder).
- **Tepi kanan juga harus rapi, bukan cuma kiri.** Tentukan satu **kolom kanan** (lebar tetap, mis. 24px, dengan jarak tetap dari tepi baris,
  mis. 5px) dan taruh SEMUA elemen ujung kanan di kolom itu: angka jumlah, tombol ⋯, tombol + di judul bagian, tombol keluar/pengaturan di bawah.
  Pusat semuanya jatuh di garis vertikal yang sama. Angka di kolom ini lebar tetap + rata tengah/kanan + `tabular-nums`.
  Elemen tambahan (panah buka/tutup, badge) diletakkan **sebelum** kolom kanan, jangan di dalamnya, supaya kolom kanan tetap lurus.
- **Tombol yang muncul saat hover** (⋯, ×, ikon aksi di baris/kartu): menempati posisi yang sama persis dengan elemen yang digantikannya
  (mis. angka), dengan jarak ke tepi kanan baris **sama dengan jarak atas-bawahnya** (baris 34px + tombol 24px → inset 5px). Tidak boleh
  menempel ke tepi latar hover, dan latar hover tombol itu sendiri harus tetap di dalam latar hover baris.
- **Ikon harus tepat di tengah tombolnya sendiri** (⋯, ×, +, ikon toolbar), terutama terlihat saat latar hover tombol itu muncul.
  Penyebab paling sering: `padding` bawaan browser pada `<button>` (~6px kiri-kanan) — di tombol kecil (≤ 28px) ikon 16px jadi terdorong ke
  kanan. Selalu `padding: 0` + `display: grid; place-items: center` untuk tombol ikon. Verifikasi dengan mengukur, bukan menebak:
  jalankan `scripts/icon-center.js` sebagai `js` di `shot.mjs` → melaporkan tombol yang ikonnya meleset > 0.6px.
- **Jangan ada slot kosong yang menggeser isi.** Placeholder (mis. tempat panah buka/tutup untuk item tanpa anak) diletakkan di ujung yang
  tidak menggeser label — biasanya di kanan — atau dibuat absolut. Tombol yang muncul saat hover (⋯) dibuat absolut agar tidak memakan tempat.
- **Dropdown/select:** jangan pakai panah bawaan browser (menempel di tepi & beda tiap OS). `appearance: none` + chevron sendiri berjarak
  ~10px dari tepi kanan + `padding-right` cukup (≈32px) agar teks tidak menabrak panah. Awas `background:` shorthand menghapus gambar panah —
  pakai `background-color`.
- **Hierarki di `<select>`** (pilih folder/kategori bertingkat): spasi biasa di `<option>` diciutkan browser, jadi indentasi hilang dan
  anak terlihat sama dengan induk. Pakai spasi tak-putus (U+00A0) + penanda cabang, mis. `└ Angular`, `   └ Signals`, dibuat di satu
  helper yang dipakai semua dropdown. Di daftar/pohon biasa: indentasi tetap + garis pemandu vertikal di bawah penanda induk.
- **Baris chip/tag yang membungkus** (`flex-wrap`) di kolom yang juga berisi kontrol selebar penuh (segmented, input, tombol lebar): tiap baris
  harus berakhir di tepi kanan yang sama — `flex: 1 0 auto` pada item (baris melebar mengisi kolom) atau grid `repeat(auto-fill, minmax(…, 1fr))`.
  Tepi kanan bergerigi di sebelah kontrol yang lurus terlihat berantakan.
- **Checkbox/radio bawaan** punya margin ~3–4px dari browser → kotaknya menjorok dari garis kiri. Set `margin: 0` dan atur jarak ke label lewat `gap`.
- **Tombol absolut di samping judul** (Kunci, tutup, ⋯): sejajarkan tengahnya dengan judul (`top: 50%; transform: translateY(-50%)` di dalam baris
  judul), bukan menempel ke tepi atas. Pastikan `:active` yang memakai `transform: scale()` tidak menimpa `translateY` itu.
- Verifikasi alignment dulu dengan `scripts/align.js` (otomatis di `cek.mjs`), lalu tetap dari screenshot yang di-zoom (`clip` di `shot.mjs`, perbesar 2x), bukan dari kode saja: tarik garis vertikal di
  tepi ikon, tepi label, dan **pusat kolom kanan** — semua baris (termasuk judul bagian & area profil di bawah) harus jatuh di garis yang sama.
  Cek juga dalam keadaan hover, karena tombol yang muncul saat hover sering melenceng.

## Hierarki
- Tiap layar: **1** hal paling penting, 2–3 sekunder, sisanya redup.
- Bedakan level lewat ukuran, berat, warna, jarak — cukup 2 dari 4.
- Skala tipografi konsisten (contoh default 12 / 14 / 17 / 22 px; app baca bisa 16 / 18 / 24 / 32; dashboard padat bisa 11 / 13 / 15 / 20).
- Satu aksi utama per layar/dialog; aksi lain sekunder; aksi berbahaya terpisah.
- Urutan baca = urutan kerja: konteks → kontrol → konten → aksi lanjutan.

## Lebar konten & kartu yang "penuh"
- Kartu/blok **tidak boleh menggantung**: kalau alurnya ke bawah (daftar, form, kartu pengaturan), kartu memenuhi lebar kolomnya;
  kolom form dibatasi lebar baca (mis. 560–720px) lalu **diletakkan di tengah area konten**, bukan menempel di kiri dengan ruang kosong besar di kanan.
- Kalau alurnya ke samping (grid kartu, baris kontrol), lebar penuh: kolom grid `repeat(auto-fill, minmax(min(<min>, 100%), 1fr))` sehingga
  track mengisi lebar persis; baris kontrol (filter/urut) di HP mengisi satu baris penuh (mis. dua dropdown 50/50), tidak menggantung di kiri.
- **Layar satu isi** (login/PIN, error, konfirmasi, kosong total) tidak ikut tata letak halaman utama (kolom/sidebar): satu blok sempit
  (mis. 400–480px) di **tengah horizontal dan vertikal** layar (`min-height: 100svh` + `place-items/align-self: center`), bukan menempel di atas
  dengan setengah layar kosong di bawah.
- **Batas lebar di layar besar:** konten maks mis. 1440–1680px (`--content-max`) dan di tengah — jangan ikut memanjang di monitor 2K/4K.
  Header/topbar memakai batas yang sama agar tepinya sejajar dengan isi: `padding-inline: max(var(--gutter), calc((100% - var(--content-max)) / 2))`.
- Tombol tanpa bingkai (ghost) di awal baris: geser sebesar padding-nya (margin negatif) agar **teksnya** sejajar dengan garis kiri konten.

## Spacing
- Satu skala spasi per app (contoh 4 · 8 · 12 · 16 · 24 · 32 · 48); kepadatan mengikuti arah (padat untuk data, lega untuk baca/konsumen).
- **Hukum kedekatan:** jarak dalam grup < jarak antar grup. Jarak di atas judul > di bawahnya.
- Padding konsisten per jenis komponen; gutter halaman responsif, di HP minimal 16px kiri-kanan.

## Keterbacaan
- Ukuran isi & `line-height` sesuai jenis konten (UI 14–15px/1.45–1.5; bacaan panjang 16–18px/1.6–1.7; data padat 13px/1.4).
- Lebar baris teks panjang 60–75 karakter; form & dialog jangan selebar layar.
- Kontras teks ≥4.5:1 (teks besar ≥3:1) — dipindai otomatis oleh `scripts/a11y.js` (lewat `cek.mjs`); pasangan warna tertentu dihitung pakai `scripts/contrast.mjs`. Di latar berwarna pakai warna gelap dari hue itu, bukan abu-abu.
- **Teks di tombol berisi** (primary, bahaya, avatar, badge berisi): **satu warna teks yang sama** di semua tombol & kedua mode
  (biasanya putih). Kontras kurang → gelapkan **isian**-nya lewat token terpisah (`--accent-fill`, `--danger-fill`), jangan ganti warna
  teksnya per tombol/per mode. Aksen lain (logo, item aktif, fokus) tetap `--accent`. Mengubah warna teks/isian tombol = mengubah tampilan
  brand → **tanya user dulu** dengan opsi + angka kontrasnya.
- **Tanpa font tipis di teks kecil:** < 16px minimal weight 400 (100–300 hanya untuk judul besar).
- **Teks tombol satu baris** (`white-space: nowrap`); label kepanjangan → pendekkan copy, jangan dibungkus dua baris.
- Teks terpotong: satu baris + ellipsis + teks lengkap di `title`; potong info paling tidak penting dulu.
- Copy singkat & aktif, sesuai nada app (formal untuk finansial/kerja, santai untuk app pribadi/hiburan); error menyebut masalah + cara memperbaiki.

## Responsif & lintas browser (Chrome, Safari, Firefox, Edge; desktop, tablet, HP)
- Wajib dicek minimal di 320×568 (HP kecil), 390×844 (HP), 820×1180 (tablet), 1440×900 (laptop), 2560×1440 (monitor besar).
  Tanpa scroll horizontal & tanpa tumpang tindih di semua ukuran (lihat *Lapisan & tumpang tindih*, cek dengan `scripts/overlap.js`).
- **Ukuran font per perangkat:** naikkan sedikit di tablet/HP (mis. isi 14 → 15px di ≤900px), judul halaman sedikit turun di HP (mis. 22 → 20px).
  Pakai breakpoint atau `clamp()`; jangan biarkan teks 12px di HP.
- **Input di layar sentuh minimal 16px** — Safari iOS otomatis zoom saat fokus ke input < 16px (`@media (max-width: 900px), (pointer: coarse)`).
- **Viewport dinamis HP:** tinggi penuh halaman/hero → `100svh` (tidak melompat saat address bar muncul/hilang); yang harus pas dengan area
  terlihat saat ini (modal, sheet, layar dengan keyboard) → `100dvh`; fallback `100vh` lewat `@supports` — jangan `100vh` polos di iOS.
  Layout yang harus menyusut saat keyboard muncul: `interactive-widget=resizes-content` di meta viewport.
- **Safari:** tambahkan awalan `-webkit-` untuk `mask-image`, `appearance`, `text-size-adjust`, `backdrop-filter`; set `-webkit-text-size-adjust: 100%`.
  Kalau memakai `viewport-fit=cover`, beri jarak `env(safe-area-inset-*)` untuk notch/home bar.
- Fitur CSS modern (`color-mix`, `:has`, `dvh`, `text-wrap: balance`) aman di Safari 16.4+/Chrome 111+; yang belum didukung harus
  punya fallback yang tetap terbaca (progressive enhancement), bukan merusak layout.
- Target sentuh ≥ 24px (ideal 40–44px di HP); elemen yang di desktop muncul saat hover harus terlihat/terjangkau di layar sentuh (`@media (hover: none)`).
- Safari tidak bisa dites langsung di Windows: verifikasi lewat aturan di atas + emulasi ukuran di Chrome, dan sebutkan jujur di laporan
  bahwa Safari asli belum dicoba (kecuali tersedia Mac/iPhone atau WebKit Playwright dan user setuju mengunduhnya).

## Lapisan & tumpang tindih
Tidak boleh ada elemen yang menutupi, memotong, atau menabrak elemen lain — di semua ukuran layar, terang & gelap, dan saat hover/fokus/menu terbuka.

**Skala lapisan (z-index)** — satu skala token untuk seluruh app, jangan angka acak (`9999`) per komponen:
```css
:root {
  --z-raised: 1;     /* kartu terangkat, tombol hover di dalam baris */
  --z-sticky: 10;    /* header tabel, header/topbar, sidebar lengket, bottom nav */
  --z-dropdown: 20;  /* menu, select kustom, popover, tooltip di halaman */
  --z-drawer: 30;    /* drawer/sheet + backdrop-nya */
  --z-modal: 40;     /* dialog + backdrop */
  --z-toast: 50;     /* toast selalu di atas modal (sukses/gagal setelah konfirmasi tetap terlihat) */
}
```
- Dropdown/tooltip yang dibuka **dari dalam** modal/drawer mengikuti lapisan induknya (render di dalam dialog, atau portal dengan z di atas modal).
- `<dialog>` native dengan `showModal()` otomatis di *top layer* — tidak perlu z-index, tapi toast harus tetap terlihat: render toast di dalam
  dialog yang terbuka atau pakai `popover` (juga top layer).
- Awas *stacking context* baru (`transform`, `filter`, `opacity < 1`, `will-change`, `isolation`) di induk: z-index anak tidak bisa keluar
  dari induknya — penyebab umum "menu tertutup elemen di bawahnya".

**Elemen lengket & tetap (sticky/fixed) tidak menutupi konten**
- Bottom nav / bar aksi tetap di HP → beri ruang di bawah konten: `padding-bottom: calc(<tinggi bar> + env(safe-area-inset-bottom))`.
  Baris/tombol terakhir harus bisa di-scroll sampai terlihat penuh.
- Header lengket → `scroll-padding-top: <tinggi header>` di `html` (atau `scroll-margin-top` di target) supaya lompat ke anchor, fokus Tab,
  dan `scrollIntoView` tidak berhenti di bawah header.
- Tombol mengambang (FAB, tombol "ke atas") tidak menutupi aksi di baris terakhir atau toast — beri jarak dan geser saat toast muncul.
- Banner (offline, cookie, info) mendorong konten turun, bukan menimpanya.

**Dropdown, popover, tooltip**
- Tidak terpotong `overflow: hidden/auto` induknya (kartu, tabel yang bisa di-scroll, sidebar): render lewat portal/`popover`/top layer, atau
  pastikan induk tidak memotong.
- Tidak keluar layar: kalau ruang di bawah/kanan kurang, **balik** ke atas/kiri (collision/flip) dan geser agar tetap ≥ 8px dari tepi.
  Tinggi maksimal = ruang yang tersedia, sisanya scroll di dalam menu. Di HP, menu panjang → sheet dari bawah.
- Tooltip tidak menutupi elemen yang sedang ditunjuk atau field yang sedang diketik.

**Modal & drawer di layar kecil**
- Tinggi maks `calc(100dvh - 32px)`; kepala & tombol aksi tetap terlihat, **isi** yang di-scroll (`overflow: auto` di badan modal).
- Saat keyboard HP muncul, field aktif & tombol aksi tetap terjangkau (`dvh`, `scrollIntoView({ block: 'nearest' })` saat fokus).
- Scroll halaman di belakang terkunci; tidak ada dua lapis scroll yang ikut bergerak bersamaan (`overscroll-behavior: contain`).

**Di dalam komponen**
- Ikon di dalam input (cari, kalender, lihat-password, tombol hapus isi) → `padding-left/right` input = lebar ikon + jarak, teks panjang tidak
  menabrak ikon. Badge/penghitung di atas ikon tidak menutupi ikon lain.
- Elemen absolut (badge, tombol ⋯, label melayang) punya ruang yang disisihkan di induknya; konten panjang tidak lewat di bawahnya.
- Flex/grid: anak yang berisi teks diberi `min-width: 0` (bisa menyusut + ellipsis); tombol/ikon diberi `flex-shrink: 0` (tidak gepeng).
- Grid kartu & baris tombol pakai `gap`, bukan margin negatif; tombol sebaris boleh `flex-wrap: wrap` di HP alih-alih saling menimpa.
- Gambar & media: `max-width: 100%` + rasio tetap (`aspect-ratio`), tidak melebar keluar kartu.
- **Tepi ber-mask:** kontainer yang di-scroll (chip horizontal, daftar di panel) memudar di tepi yang masih ada isinya
  (`mask-image` + `-webkit-mask-image` gradient), hanya saat memang overflow — bukan potongan keras.

**Verifikasi**
- Jalankan `scripts/overlap.js` (lewat `js` di `shot.mjs`) di **setiap** ukuran: 320, 390, 820, 1440, 2560 — juga dengan menu/dialog terbuka.
  Script menandai: elemen yang melebihi lebar layar (penyebab scroll horizontal), elemen interaktif atau teks yang tertutup elemen lain,
  teks yang terpotong tanpa ellipsis, konten yang tertutup header/bottom nav lengket, dan z-index ≥ 1000 (angka acak).
- Tetap lihat screenshot — script menemukan kandidat, mata yang memutuskan (ada tumpukan yang memang disengaja, mis. avatar bertumpuk).
- Yang sengaja **diabaikan** script (pola wajar): link/tombol transparan tanpa teks yang menutupi seluruh kartu (kartu bisa diklik),
  teks `sr-only`, drawer off-canvas yang sedang tertutup, bagian teks yang sudah dipotong induknya (ellipsis), dan konten yang lewat di bawah
  header lengket setelah di-scroll. Kalau app punya pola lain yang disengaja, catat di laporan, jangan "diperbaiki".

## Logo & lockup (simbol + nama app)
- **Simbol digambar khusus untuk app**, bukan ikon dari set ikon UI (Lucide/Tabler/Material) — apalagi ikon itu dimasukkan ke kotak berwarna.
  "Ikon stok di kotak gradien/warna + nama" adalah pola paling generik (terbaca "AI slop") dan ikonnya bertabrakan dengan ikon menu.
  Bentuk diturunkan dari konsep app (mis. pengelola link: kotak penyimpan + potongan pita bookmark), sederhana, terbaca di 16px.
- **Di dalam app: simbol polos** (warna aksen, tanpa kotak). **Kotak berwarna hanya untuk favicon / ikon app / avatar sosmed.**
- **Proporsi lockup horizontal** (ukur di browser, jangan kira-kira):
  - tinggi simbol ≈ **1.2× tinggi huruf kapital/ascender** wordmark;
  - jarak simbol → wordmark ≈ **1× tinggi huruf x**;
  - pusat simbol = pusat area huruf (ascender sampai garis dasar), selisih ≤ 0.5px — ukur dengan canvas `measureText`
    (`actualBoundingBoxAscent` untuk "l"/"x") + posisi garis dasar, lalu koreksi `translateY` hanya bila perlu;
  - wordmark: satu font (berat 600, `line-height: 1`, `letter-spacing` sedikit rapat), tanpa slogan/efek; ruang kosong ≥ 1.5× tinggi x.
- **Penempatan di sidebar:** pita kepala **setinggi topbar** dengan garis bawah di y yang sama (menyambung jadi satu kepala), simbol di
  **garis kiri kolom ikon menu**, pusat simbol segaris dengan pusat kotak cari/tombol topbar. Login/auth: lockup yang sama, diperbesar
  proporsional, di atas judul.
- Wordmark-saja (tanpa simbol) sah untuk app yang sangat minimal; simbol tetap dibuat untuk favicon.
- Sebelum memasang: buat **halaman perbandingan 2–3 opsi** (sidebar terang & gelap, favicon 16/32/64, login) dan biarkan user memilih.

### Ikon organik dari font identitas (default)
Font identitas netral (Inter, Roboto, font sistem) atau nama/asal app punya cerita kuat → pakai jalur **simbol dari cerita** di
[filosofi-logo.md](filosofi-logo.md). Di jalur mana pun, tiap opsi disertai filosofinya. Selain itu:

Setiap kali membuat app baru, mengganti arah desain, atau menyentuh favicon/ikon app/logo: **ikon dibuat dari glyph font identitas app**
lewat `scripts/ikon.py`, bukan ikon set UI dan bukan digambar ulang dengan path asal-asalan. User memilih cara ini (2026-12-19): hasilnya
terasa satu keluarga dengan wordmark ("organik"), bukan tempelan.
1. **Pilih glyph**: karakter paling khas dari wordmark/nama di font display app — tanda baca berkarakter ("&", "!", "?"), huruf awal dengan
   bentuk unik (Q, R, g, a satu tingkat), atau dua huruf yang bersahabat ("Lc"). Hindari huruf yang di font itu terlihat seperti font sistem.
2. **Jalankan** (warna dari token: `--latar` = aksen, `--tinta` = kertas/permukaan terang):
   ```bash
   python scripts/ikon.py --font "gf:<Font display>:<berat>[i]" --teks "&" --latar "<aksen>" --tinta "<permukaan>" \
     --judul "<Nama App>" --out <scratchpad>/ikon        # --gaya polos,stempel,terbalik[,bingkai] · --skala/--geser koreksi optik
   ```
   Gaya: **polos** (glyph terang di kotak aksen; paling jelas di 16px) · **stempel** (glyph di lingkaran/piring) · **terbalik** (glyph aksen
   di kotak terang berbingkai) · **bingkai** (kartu/label/lembar menu; detailnya hilang di 16px). Gaya ditambah di `GAYA` bila konsep
   app butuh bentuk lain (mis. tiket, stiker), tetap dengan glyph font yang sama.
3. **Foto `banding.html`** dengan `shot.mjs` (1440px), salin ke Desktop + buka (`start`), dan tanya user pilih yang mana (AskUserQuestion).
   Cek sendiri dulu di foto: terbaca di tab 16px terang & gelap, glyph tidak terpotong, tengahnya pas secara optik (koreksi `--geser`).
4. **Pasang** isi folder gaya terpilih: `favicon.svg` + `favicon-32.png` (`<link rel="icon">` SVG lalu PNG), `apple-touch-icon.png`,
   `icon-192/512.png` di manifest (bila PWA), `simbol.svg` (warna `currentColor`) untuk simbol polos di dalam app; `theme-color` = aksen.
   Lalu `cek.mjs` → `identitas` harus bersih.

**Lisensi & kemiripan (wajib sebelum memasang; laporkan hasilnya ke user apa adanya):**
- **Lisensi font** — `ikon.py` membaca tabel `name` font dan menulis `lisensi-dan-kemiripan.txt`. SIL OFL (semua Google Fonts) dan ITF FFL
  (Fontshare) mengizinkan logo; logo yang dibuat milik pembuatnya. Lisensi lain/"tidak dikenali" → baca dulu, jangan dipasang diam-diam.
- **Monogram terkenal** — `ikon.py` memperingatkan huruf + warna yang mirip ikon merek besar (f biru, P merah, N merah, G hijau, S oranye…).
  Daftar itu hanya jaring pengaman; peringatan = ganti glyph atau warna.
- **Merek terdaftar** — script tidak bisa memastikan ini. Lewat Claude in Chrome (atau minta user bila ekstensi tidak tersambung):
  1. WIPO Global Brand Database https://branddb.wipo.int → cari dengan gambar, unggah `icon-512.png`, strategi *Shape* dan *Concept*;
     perhatikan hasil di kelas Nice yang sama dengan app (9/42 software, plus kelas bidangnya, mis. 43 kafe/restoran).
  2. PDKI https://pdki-indonesia.dgip.go.id → Merek: cari **nama app** dan logo serupa. Untuk merek, nama biasanya lebih berisiko daripada ikon.
  3. Reverse image (Google Lens / TinEye) untuk logo yang dipakai tapi tidak terdaftar.
  Mirip jelas di kelas yang sama → ganti glyph/gaya. Glyph tunggal dari font umum daya bedanya lemah, jadi jarang bermasalah tapi juga
  sulit didaftarkan sendiri; untuk app komersial yang mau didaftarkan mereknya, sarankan konsultan KI (ini bukan nasihat hukum).
Pengecualian: app yang meniru/melayani platform lain dan user memilih "rasa platform aslinya" → ikuti logika ikon platform itu, tetap
bukan ikon set UI.
