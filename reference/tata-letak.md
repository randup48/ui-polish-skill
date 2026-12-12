# Tata letak & keterbacaan

Prinsipnya berlaku di semua app; **angka** (ukuran, spasi, radius, warna) diambil dari kartu arah desain app (`arah-desain.md`).
Angka di sini hanya contoh default bila app belum punya sistem.

## Alignment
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
- Kontras teks ≥4.5:1 (teks besar ≥3:1) — hitung pakai `scripts/contrast.mjs`. Di latar berwarna pakai warna gelap dari hue itu, bukan abu-abu.
- Teks terpotong: satu baris + ellipsis + teks lengkap di `title`; potong info paling tidak penting dulu.
- Copy singkat & aktif, sesuai nada app (formal untuk finansial/kerja, santai untuk app pribadi/hiburan); error menyebut masalah + cara memperbaiki.

## Responsif & lintas browser (Chrome, Safari, Firefox, Edge; desktop, tablet, HP)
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
