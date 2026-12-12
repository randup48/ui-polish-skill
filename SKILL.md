---
name: ui-polish
description: Cek dan rapikan UI web app milik user sesuai TUJUAN & TEMA masing-masing app (bukan satu gaya untuk semua) supaya navigasinya cepat, tata letaknya rapi (alignment, hierarki, spacing, keterbacaan) dan tampilannya punya karakter sendiri, tanpa overengineering. Mode - direction (tentukan/cek arah desain app), audit (cek teknis + skor), critique (review desain + skor), polish (perbaiki detail), distill (buang yang tidak perlu), quieter (redam yang terlalu ramai), speed (cek rasa cepat navigasi), all (semuanya berurutan). Pakai saat user minta audit/critique/polish/distill/quieter/rapikan UI, minta UI "lebih enak dilihat", "jangan monoton", "sesuai tema", "navigasi cepat", minta skeleton/loading, notifikasi/toast sukses, modal konfirmasi aksi berbahaya, atau urutan fokus/Tab/Enter di form, saat mulai membangun UI app baru, atau saat selesai membangun layar baru dan ingin dicek.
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
- Verifikasi alignment dari screenshot yang di-zoom (`clip` di `shot.mjs`, perbesar 2x), bukan dari kode saja: tarik garis vertikal di
  tepi ikon, tepi label, dan **pusat kolom kanan** — semua baris (termasuk judul bagian & area profil di bawah) harus jatuh di garis yang sama.
  Cek juga dalam keadaan hover, karena tombol yang muncul saat hover sering melenceng.

**Hierarki**
- Tiap layar: **1** hal paling penting, 2–3 sekunder, sisanya redup.
- Bedakan level lewat ukuran, berat, warna, jarak — cukup 2 dari 4.
- Skala tipografi konsisten (contoh default 12 / 14 / 17 / 22 px; app baca bisa 16 / 18 / 24 / 32; dashboard padat bisa 11 / 13 / 15 / 20).
- Satu aksi utama per layar/dialog; aksi lain sekunder; aksi berbahaya terpisah.
- Urutan baca = urutan kerja: konteks → kontrol → konten → aksi lanjutan.

**Lebar konten & kartu yang "penuh"**
- Kartu/blok **tidak boleh menggantung**: kalau alurnya ke bawah (daftar, form, kartu pengaturan), kartu memenuhi lebar kolomnya;
  kolom form dibatasi lebar baca (mis. 560–720px) lalu **diletakkan di tengah area konten**, bukan menempel di kiri dengan ruang kosong besar di kanan.
- Kalau alurnya ke samping (grid kartu, baris kontrol), lebar penuh: kolom grid `repeat(auto-fill, minmax(min(<min>, 100%), 1fr))` sehingga
  track mengisi lebar persis; baris kontrol (filter/urut) di HP mengisi satu baris penuh (mis. dua dropdown 50/50), tidak menggantung di kiri.
- **Batas lebar di layar besar:** konten maks mis. 1440–1680px (`--content-max`) dan di tengah — jangan ikut memanjang di monitor 2K/4K.
  Header/topbar memakai batas yang sama agar tepinya sejajar dengan isi: `padding-inline: max(var(--gutter), calc((100% - var(--content-max)) / 2))`.
- Tombol tanpa bingkai (ghost) di awal baris: geser sebesar padding-nya (margin negatif) agar **teksnya** sejajar dengan garis kiri konten.

**Responsif & lintas browser (Chrome, Safari, Firefox, Edge; desktop, tablet, HP)**
- Wajib dicek minimal di 390×844 (HP), 820×1180 (tablet), 1440×900 (laptop), 2560×1440 (monitor besar). Tanpa scroll horizontal di semua ukuran.
- **Ukuran font per perangkat:** naikkan sedikit di tablet/HP (mis. isi 14 → 15px di ≤900px), judul halaman sedikit turun di HP (mis. 22 → 20px).
  Pakai breakpoint atau `clamp()`; jangan biarkan teks 12px di HP.
- **Input di layar sentuh minimal 16px** — Safari iOS otomatis zoom saat fokus ke input < 16px (`@media (max-width: 900px), (pointer: coarse)`).
- **Safari:** pakai `100dvh` (dengan fallback `100vh` lewat `@supports`) untuk tinggi layar penuh — `100vh` di iOS ikut area di bawah address bar;
  tambahkan awalan `-webkit-` untuk `mask-image`, `appearance`, `text-size-adjust`, `backdrop-filter`; set `-webkit-text-size-adjust: 100%`.
  Kalau memakai `viewport-fit=cover`, beri jarak `env(safe-area-inset-*)` untuk notch/home bar.
- Fitur CSS modern (`color-mix`, `:has`, `dvh`, `text-wrap: balance`) aman di Safari 16.4+/Chrome 111+; yang belum didukung harus
  punya fallback yang tetap terbaca (progressive enhancement), bukan merusak layout.
- Target sentuh ≥ 24px (ideal 40–44px di HP); elemen yang di desktop muncul saat hover harus terlihat/terjangkau di layar sentuh (`@media (hover: none)`).
- Safari tidak bisa dites langsung di Windows: verifikasi lewat aturan di atas + emulasi ukuran di Chrome, dan sebutkan jujur di laporan
  bahwa Safari asli belum dicoba (kecuali tersedia Mac/iPhone atau WebKit Playwright dan user setuju mengunduhnya).

**State interaktif (hover / fokus / aktif / tekan)**
- Hover harus **jelas terlihat** di latar tempat elemen itu berada. Kesalahan umum: hover pakai warna permukaan lain yang nyaris sama dengan
  latar (mis. `--surface-2` di atas sidebar yang warnanya mirip) → hampir tak terlihat.
- Untuk elemen transparan (item menu, baris daftar, tombol ikon, ghost button) pakai **lapisan tinta tipis** yang ikut tema, mis.
  `--hover: color-mix(in srgb, var(--ink) 7–10%, transparent)` — terlihat di latar terang maupun gelap. Untuk tombol berlatar permukaan
  pakai campuran permukaan + tinta (~10%). Satu token hover dipakai di seluruh app, bukan nilai beda-beda per komponen.
- Bedakan 3 keadaan dengan jelas: **diam** < **hover** < **aktif/terpilih** (aktif boleh memakai permukaan + bayangan tipis atau warna aksen lembut).
  Hover dan aktif tidak boleh tertukar atau sama persis.
- Kontrol berbingkai (input, select) di-hover: bingkai sedikit menggelap (mis. ke `--ink-3`), fokus: bingkai aksen + ring tipis.
- Transisi hover 120–180 ms; jangan animasikan ukuran/posisi.
- **Cek hover dengan screenshot sungguhan** (`hover` di `shot.mjs` memicu `:hover` lewat mouse event), terang & gelap. Kalau perlu
  menyipitkan mata untuk melihat bedanya, hover terlalu lemah.

**Umpan balik: skeleton, notifikasi, modal konfirmasi**
Tiga pola wajib di semua app — bagian dari state yang lengkap, bukan "fitur tambahan". Pakai helper/komponen yang sudah ada di project
(atau library UI-nya) dulu; kalau belum ada, buat **satu** helper bersama untuk seluruh app (mis. `<Skeleton>`, `toast()`, `confirmDialog()`),
bukan versi beda-beda per halaman. Gaya mengikuti token & arah desain app.

*Skeleton (loading)*
- Data yang dimuat > ~300 ms → skeleton **seukuran & sebentuk konten asli** (baris, kartu, thumbnail dengan rasio sama, avatar bulat),
  supaya tidak ada layout shift saat data masuk. Bukan spinner layar penuh, bukan teks "Loading…" di tengah layar kosong.
- Tampilkan setelah jeda ~200 ms (koneksi cepat tidak berkedip). Jumlah blok ≈ isi satu layar, bukan 1 atau 50.
- Hanya area yang dimuat yang jadi skeleton — header, navigasi, filter, tombol tetap tampil & bisa dipakai.
- Muat ulang / ganti filter / halaman berikut: **pertahankan data lama** (boleh diredupkan) + indikator kecil, jangan kembali ke skeleton.
  Infinite scroll: 2–3 baris skeleton di bawah daftar.
- Warna dari token, mis. `color-mix(in srgb, var(--ink) 7%, transparent)`, radius sama dengan elemen aslinya, terlihat di terang & gelap.
  Gerak: shimmer/pulse pelan (1.2–1.6 s); `prefers-reduced-motion` → blok statis.
- Aksesibilitas: kontainer `aria-busy="true"` selama memuat, blok skeleton `aria-hidden="true"`.
- Tombol submit yang sedang diproses: loading **di tombol itu sendiri** (disabled + spinner kecil / "Menyimpan…"), lebar tombol tidak berubah,
  klik dobel dicegah.

*Notifikasi interaksi (toast)*
- Setiap aksi yang mengubah data atau berjalan di latar memberi umpan balik: submit form, simpan, hapus, salin, impor/ekspor, kirim.
  Pengecualian: perubahan kecil yang hasilnya sudah terlihat langsung di tempat (centang, toggle, bintang) — tidak perlu toast.
- Teks satu kalimat, spesifik, kata kerja + objek: "Link disimpan", "3 file dihapus", "Disalin ke clipboard". Bukan "Berhasil!" / "Sukses".
- Jenis & durasi: **sukses/info** hilang sendiri 3–4 s; **error** bertahan sampai ditutup (atau ≥ 6 s), sebut masalah + cara memperbaiki,
  sediakan "Coba lagi" bila relevan. Error validasi tetap ditampilkan **di field-nya**, bukan di toast.
- Aksi yang bisa dipulihkan (hapus ke sampah, arsip, pindah) → tombol **"Urungkan"** di toast (5–8 s) sebagai ganti modal konfirmasi.
- Satu posisi konsisten di seluruh app (desktop: bawah-kanan atau bawah-tengah; HP: bawah-tengah, di atas bottom nav + `env(safe-area-inset-bottom)`).
  Maks 3 menumpuk; jangan menutupi aksi utama. Hover/fokus menjeda timer.
- Ikon status kecil (centang / tanda seru, SVG, bukan emoji) + warna dari token success/danger; teks tetap lulus kontras.
- Aksesibilitas: region `role="status"` (`aria-live="polite"`) untuk sukses/info, `role="alert"` untuk error; tombol tutup ber-`aria-label`.
  Jangan pindahkan fokus ke toast.
- Gerak masuk/keluar 150–200 ms (fade + geser ~8px); `prefers-reduced-motion` → fade saja.

*Modal konfirmasi (aksi berbahaya)*
- Berbahaya = **tidak bisa dibatalkan atau berdampak luas**: hapus permanen, kosongkan/reset, timpa data, cabut akses, hapus akun,
  kirim/publikasi ke luar. Aksi yang bisa dipulihkan → langsung jalankan + toast "Urungkan", **tanpa** modal. Jangan pasang modal untuk aksi
  biasa — terlalu sering dikonfirmasi membuat user menekan "Ya" tanpa membaca.
- **Satu item vs banyak item:** hapus/aksi merusak untuk **satu** item yang bisa diurungkan → toast "Urungkan", tanpa modal.
  Aksi yang sama untuk **banyak item sekaligus** (hasil pilih banyak / "pilih semua", ≥ 2 item) = **dampak luas → modal**, walaupun
  versi satu-itemnya cukup toast: toast beberapa detik gampang terlewat, padahal yang hilang banyak. Judul & tombol menyebut jumlahnya
  ("Hapus 30 link?", tombol "Hapus 30 link"); setelah dikonfirmasi langsung jalankan + toast hasil ("30 link dihapus"), tanpa "Urungkan"
  lagi (jangan bilang "tidak bisa dikembalikan" lalu tetap memberi Urungkan — pilih salah satu).
- Isi: judul berupa pertanyaan dengan objeknya ("Hapus folder 'Kerja'?"), 1–2 kalimat konsekuensi (apa yang hilang, berapa item,
  "tidak bisa dibatalkan"). Tombol aksi memakai kata kerja spesifik ("Hapus folder", "Reset data"), bukan "Ya"/"OK"; "Batal" sebagai sekunder.
- Tombol berbahaya berwarna danger (token, lulus kontras); **fokus awal di "Batal"**; Enter tidak langsung menjalankan aksi berbahaya.
  Sangat berat (hapus akun/workspace, ribuan item) → minta ketik nama objek untuk mengaktifkan tombol.
- Perilaku: `<dialog>` native atau komponen dialog yang sudah ada — **jangan `window.confirm()`**. Esc / klik backdrop = batal; fokus terkurung
  di modal dan kembali ke tombol pemicu saat ditutup; scroll halaman terkunci; `role="alertdialog"` + `aria-labelledby` + `aria-describedby`.
- Saat diproses: tombol aksi loading + disabled, modal tetap terbuka sampai selesai. Gagal → pesan error di dalam modal; berhasil → tutup + toast.
- Tata letak: lebar ~400–480px, tombol rata kanan ("Batal" lalu aksi). Di HP: lebar penuh dengan gutter 16px, tombol bertumpuk selebar modal
  (aksi di bawah, dekat jempol) — kecuali app sudah punya pola dialog sendiri, ikuti itu.

**Urutan fokus & keyboard di form**
Contoh patokan — login: username → (Tab / Enter "Next" di HP) → password → (Tab / Enter "Go") → submit. Berlaku untuk semua form & dialog.
- **Urutan Tab = urutan visual = urutan kerja**: field pertama → field berikutnya → tombol submit → baru aksi sekunder. Urutan DOM mengikuti
  tampilan; jangan `tabindex` positif, jangan membalik urutan lewat CSS (`order`, `flex-direction: *-reverse`, posisi grid) tanpa membalik DOM-nya.
- **Elemen sekunder tidak menyela field → submit.** Link "Lupa password?", "Daftar", "Ingat saya" diletakkan setelah submit di DOM (boleh
  tetap tampil di dekat field). Tombol lihat-password boleh `tabindex="-1"` (tetap bisa diklik/ditap) supaya Tab dari password langsung ke submit.
- **Fokus awal:** layar/dialog yang tugas utamanya mengisi form (login, tambah item) → `autofocus` di field pertama yang kosong. Jangan di halaman
  yang isinya banyak (di HP itu memunculkan keyboard tiba-tiba).
- **Enter:** pakai `<form>` + `<button type="submit">` (bukan `div` dengan onclick) supaya Enter berfungsi; tombol lain di dalam form `type="button"`.
  Enter di field yang **bukan terakhir** → pindah ke field berikutnya bila field itu masih kosong; kalau semua sudah terisi (mis. autofill) →
  submit. Enter di field terakhir → submit. Abaikan Enter saat `event.isComposing` (IME). Satu helper untuk semua form, bukan per halaman.
- **Keyboard HP:** `enterkeyhint="next"` di field selain terakhir, `enterkeyhint="go"` / `"done"` / `"send"` / `"search"` di field terakhir
  sesuai aksinya (atribut ini hanya mengubah label tombol — perilakunya tetap dari helper Enter di atas).
  Tipe yang tepat supaya keyboard-nya benar: `type="email" | "tel" | "url" | "search"`, `inputmode="numeric" | "decimal"`.
  Username/email: `autocapitalize="off"` `autocorrect="off"` `spellcheck="false"`.
- **Autofill:** `autocomplete="username"`, `"current-password"`, `"new-password"`, `"one-time-code"`, `"email"`, `"name"` — supaya password manager &
  saran keyboard HP mengisi field yang benar.
- **Setelah submit gagal:** fokus ke field error pertama, pesan di field itu (`aria-invalid` + `aria-describedby`). Isian yang sudah diketik
  tidak dihapus (kecuali password bila server menolak).
- `textarea`: Enter = baris baru, jangan dibajak — kecuali input chat (Enter kirim, Shift+Enter baris baru).
- Verifikasi: tekan Tab dari awal sampai akhir & Enter di tiap field (sungguhan di browser, atau `js` di `shot.mjs` yang memanggil `.focus()` lalu
  mencetak `document.activeElement` per langkah). Di HP: cek label tombol Enter & bahwa keyboard tidak menutupi field yang sedang aktif.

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
   Ambil HP 390×844, tablet 820×1180, laptop 1440×900 (terang & gelap bila ada), monitor 2560×1440, plus dialog/drawer utama. Screenshot di scratchpad, **bukan** di repo.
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
- **Tata letak & keterbacaan:** garis kiri bersama, kolom ikon/label/angka sejajar di semua daftar, panah select berjarak dari tepi,
  satu fokus per layar, skala spasi & hukum kedekatan, ukuran/line-height/lebar baris, **hover jelas terlihat** di terang & gelap.
  Ukur dari CSS/computed style dan screenshot yang di-zoom.
- **Aksesibilitas:** kontras (hitung), urutan Tab/Enter di form (field → field → submit, `enterkeyhint` di HP), fokus keyboard terlihat (awas outline terpotong `overflow:hidden`), tombol hover juga muncul saat
  `:focus-within`, ikon-only ber-`aria-label`, label form, heading berurutan, tidak ada tombol di dalam link.
- **Performa:** gambar lazy + rasio tetap, tanpa animasi properti layout, tanpa N+1 request, paging, bundle ramping.
- **Tema & responsif:** semua warna lewat token, mode gelap lengkap (bila ada), tanpa scroll horizontal di 390/820/1440/2560px,
  font menyesuaikan tablet/HP, input ≥16px di layar sentuh, `dvh` & awalan `-webkit-` untuk Safari, batas lebar konten di layar besar,
  kartu/kontrol tidak menggantung, target sentuh ≥24px (ideal 44px).
- **Konsistensi:** pola sama untuk aksi sama, komponen dipakai ulang, tanpa gaya yatim. Umpan balik lengkap: skeleton seukuran konten
  (bukan spinner layar penuh), toast spesifik untuk tiap aksi yang mengubah data, modal konfirmasi (bukan `window.confirm`) hanya untuk aksi
  berbahaya, "Urungkan" untuk yang bisa dipulihkan.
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
Urutan: (1) tugas rusak / state menyesatkan / jalur tak bisa diakses → (2) state hilang: loading (skeleton), kosong, error, sukses (toast), disabled, konfirmasi aksi berbahaya (modal) — lihat *Umpan balik* →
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
- `json-shots`: `[{"name":"home-light","path":"/","w":1440,"h":900,"theme":"light","js":"<opsional, dijalankan sebelum foto>","hover":".nav .item:nth-child(2)"}]`
- `hover`: selector CSS atau `[x, y]` — memicu `:hover` sungguhan sebelum foto (untuk mengecek visibilitas hover).
- `js` yang mengembalikan nilai akan dicetak (`js <nama>: ...`) — dipakai untuk pengukuran, mis. isi `scripts/icon-center.js`
  (`"js": <isi file sebagai string JSON>`) untuk cek ikon di tengah tombol; gabungkan dengan `hover` agar tombol yang muncul saat hover ikut diukur.
- `clip`: `[x, y, w, h]` (+ `zoom`, default 2) — foto hanya area itu dan diperbesar, untuk mengecek alignment per piksel (mis. sidebar `[0,60,240,260]`).
- Hati-hati dengan `js` yang mengklik: klik bisa mengubah data user (mis. favorit). Kembalikan seperti semula atau hindari.
- `theme` diset lewat `localStorage` key dari env `THEME_KEY` (default `theme`).
- `js-login` (opsional): JS sekali jalan di halaman pertama untuk login ke app **lokal** user memakai akun demo dari `.env` project
  (dirakit dari `process.env`; jangan tulis password di chat/file).
- Selesai: matikan Chrome headless (proses dengan `remote-debugging-port=9333`) dan hapus folder profilnya.

Hanya untuk app user sendiri di localhost / host test yang user sebutkan.
