# Interaksi & umpan balik

Prinsipnya berlaku di semua app; **angka** (ukuran, spasi, radius, warna) diambil dari kartu arah desain app (`arah-desain.md`).
Angka di sini hanya contoh default bila app belum punya sistem.

## Hukum UX (dipakai saat menimbang tata letak & alur)
- **Fitts:** target yang sering/penting besar dan dekat (aksi utama dekat jempol/kursor, tepi & sudut layar mudah dicapai). **Area klik lebih
  besar dari visualnya** (padding atau pseudo-elemen) — minimal 24px, ideal 44px di HP.
- **Hick:** makin banyak pilihan makin lama memutuskan → kelompokkan, sembunyikan yang jarang (progressive disclosure), beri default yang disarankan.
- **Miller:** ingatan kerja terbatas (perkiraan baru ± 4 potongan), jadi jangan minta user **mengingat** sesuatu antar layar dan pecah deretan panjang (`0812-3456-7890`).
  Bukan alasan membatasi jumlah menu atau pilihan yang terlihat di layar.
- **Doherty:** respons < 400 ms agar user tetap mengalir — umpan balik instan, optimistic update, skeleton (lihat mode `speed`).
- **Postel:** terima input dengan longgar (format nomor, spasi, huruf besar), keluarkan dengan rapi & konsisten.
- **Jakob:** ikuti pola yang sudah dikenal dari app lain (logo → beranda, cari di atas, profil kanan atas, swipe/back standar) kecuali ada alasan kuat.
- **Frekuensi pakai:** aksi paling sering = paling mudah dijangkau (posisi utama, shortcut); yang jarang → menu/pengaturan.

## State interaktif (hover / fokus / aktif / tekan)
- Hover harus **jelas terlihat** di latar tempat elemen itu berada. Kesalahan umum: hover pakai warna permukaan lain yang nyaris sama dengan
  latar (mis. `--surface-2` di atas sidebar yang warnanya mirip) → hampir tak terlihat.
- Untuk elemen transparan (item menu, baris daftar, tombol ikon, ghost button) pakai **lapisan tinta tipis** yang ikut tema, mis.
  `--hover: color-mix(in oklch, var(--ink) 7–10%, transparent)` — terlihat di latar terang maupun gelap. Untuk tombol berlatar permukaan
  pakai campuran permukaan + tinta (~10%). Satu token hover dipakai di seluruh app, bukan nilai beda-beda per komponen.
- Bedakan 3 keadaan dengan jelas: **diam** < **hover** < **aktif/terpilih** (aktif boleh memakai permukaan + bayangan tipis atau warna aksen lembut).
  Hover dan aktif tidak boleh tertukar atau sama persis.
- **Tombol berisi warna (utama, bahaya): hover & tekan = hue yang sama, lebih tua** — token sendiri (`--accent-fill-hover`, `--accent-fill-active`,
  `--danger-fill-hover`, `--danger-fill-active`), mis. terakota `#B4532A` → `#9E4523` → `#8D3D1F`. **Jangan `color-mix(..., black)` / `filter:
  brightness()`**: hasilnya kusam/cokelat (paling parah di oranye, terakota, kuning, hijau). Teks di atas tiap keadaan tetap lulus kontras.
- **Setiap jenis tombol punya hover DAN tekan (`:active`)**, cek satu per satu — jangan cuma tombol utama:
  utama · biasa (berbingkai) · tanpa bingkai (ghost) · bahaya berisi · bahaya tanpa isian (hover = latar bahaya lembut + bingkai bahaya tipis,
  bukan abu netral) · tombol ikon · link/teks (garis bawah) · chip/tag. Tekan = satu tingkat di atas hover (token `--active`, `--active-surface`).
  Transisi ikut `color` & `border-color`, bukan cuma `background`.
- Kontrol berbingkai (input, select) di-hover: bingkai sedikit menggelap (mis. ke `--ink-3`), fokus: bingkai aksen + ring tipis.
- **Ring fokus tidak pernah dihapus:** `outline: none` hanya kalau ada pengganti yang sama jelasnya; gaya lewat `:focus-visible`
  (ring 2px + offset 2px), terlihat di terang & gelap, tidak terpotong `overflow: hidden`.
- Transisi hover/tekan mengikuti durasi di `gerak.md`; jangan animasikan ukuran/posisi.
- **Cek hover dengan screenshot sungguhan** (`hover` di `shot.mjs` memicu `:hover` lewat mouse event), terang & gelap, **untuk tiap jenis
  tombol** (buka dulu dialog/baris aksi yang berisi tombol bahaya). Kalau perlu menyipitkan mata untuk melihat bedanya, hover terlalu lemah;
  kalau warnanya terlihat "lain" (kusam, keabu-abuan) dari keadaan diam, hue-nya bergeser — pakai token hue yang sama.

## Umpan balik: skeleton, notifikasi, modal konfirmasi
Tiga pola wajib di semua app — bagian dari state yang lengkap, bukan "fitur tambahan". Pakai helper/komponen yang sudah ada di project
(atau library UI-nya) dulu; kalau belum ada, buat **satu** helper bersama untuk seluruh app (mis. `<Skeleton>`, `toast()`, `confirmDialog()`),
bukan versi beda-beda per halaman. Gaya mengikuti token & arah desain app.

### Skeleton (loading)
- Data yang dimuat **> ~1 detik** → skeleton **seukuran & sebentuk konten asli** (baris, kartu, thumbnail dengan rasio sama, avatar bulat),
  supaya tidak ada layout shift saat data masuk. Bukan spinner layar penuh, bukan teks "Loading…" di tengah layar kosong.
- Biasanya selesai < 1 detik → jangan tampilkan skeleton/spinner (kedipannya mengganggu); jaga ruangnya saja dan munculkan hanya kalau ternyata lewat ~1 detik.
  > 10 detik → progres persen + batal. Skeleton belum terbukti selalu terasa lebih cepat dari spinner; keunggulannya di ruang yang tidak melompat. Jumlah blok ≈ isi satu layar, bukan 1 atau 50.
- Hanya area yang dimuat yang jadi skeleton — header, navigasi, filter, tombol tetap tampil & bisa dipakai.
- Muat ulang / ganti filter / halaman berikut: **pertahankan data lama** (boleh diredupkan) + indikator kecil, jangan kembali ke skeleton.
  Infinite scroll: 2–3 baris skeleton di bawah daftar.
- Warna dari token, mis. `color-mix(in oklch, var(--ink) 7%, transparent)`, radius sama dengan elemen aslinya, terlihat di terang & gelap.
  Gerak: shimmer/pulse pelan (1.2–1.6 s); `prefers-reduced-motion` → blok statis.
- Aksesibilitas: kontainer `aria-busy="true"` selama memuat, blok skeleton `aria-hidden="true"`.
- Tombol submit yang sedang diproses: loading **di tombol itu sendiri** (disabled + spinner kecil / "Menyimpan…"), lebar tombol tidak berubah,
  klik dobel dicegah.

### Notifikasi interaksi (toast)
- Setiap aksi yang mengubah data atau berjalan di latar memberi umpan balik: submit form, simpan, hapus, salin, impor/ekspor, kirim.
  Pengecualian: perubahan kecil yang hasilnya sudah terlihat langsung di tempat (centang, toggle, bintang) — tidak perlu toast.
- Teks satu kalimat, spesifik, kata kerja + objek: "Link disimpan", "3 file dihapus", "Disalin ke clipboard". Bukan "Berhasil!" / "Sukses".
- Jenis & durasi: **sukses/info** boleh hilang sendiri (≥ 5 s) **hanya kalau hasilnya juga terlihat di layar**; **error** bertahan sampai ditutup, sebut masalah + cara memperbaiki,
  sediakan "Coba lagi" bila relevan. Error validasi tetap ditampilkan **di field-nya**, bukan di toast.
- Aksi yang bisa dipulihkan (hapus ke sampah, arsip, pindah) → tombol **"Urungkan"** di toast (≥ 8 s, berhenti menghitung saat hover/fokus) sebagai ganti modal konfirmasi.
  Aksi di toast yang hilang = batas waktu (WCAG 2.2.1), jadi **wajib ada jalan lain** tanpa batas waktu: Sampah, Arsip, atau riwayat. Tidak ada → toast-nya tidak boleh hilang sendiri.
- Satu posisi konsisten di seluruh app (desktop: bawah-kanan atau bawah-tengah; HP: bawah-tengah, di atas bottom nav + `env(safe-area-inset-bottom)`).
  Maks 3 menumpuk; jangan menutupi aksi utama. Hover/fokus menjeda timer.
- Ikon status kecil (centang / tanda seru, SVG, bukan emoji) + warna dari token success/danger; teks tetap lulus kontras.
- Aksesibilitas: region `role="status"` (`aria-live="polite"`) untuk sukses/info, `role="alert"` untuk error; tombol tutup ber-`aria-label`.
  Jangan pindahkan fokus ke toast.
- Gerak masuk/keluar mengikuti pola toast di `gerak.md` (fade + geser 8–16px); `prefers-reduced-motion` → fade saja.

### Modal konfirmasi (aksi berbahaya)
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

## State halaman: kosong, gagal, offline
- **Kosong pertama kali:** satu kalimat tentang isi tempat ini + satu tombol aksi utama ("Tambah link pertama"). Ilustrasi/emoji hanya kalau
  arah desain app memang cocok (lihat *Ikon & emoji* di `konten.md`).
- **Hasil cari/filter kosong:** sebut kata kunci/filternya (Tidak ada hasil untuk "angular") + aksi "Hapus filter" / "Reset pencarian".
  Jangan tampilkan empty state "pertama kali" di sini.
- **Gagal memuat:** apa yang gagal + "Coba lagi"; data lama (kalau ada) tetap tampil dengan penanda. Bukan layar putih, bukan stack trace.
  Bagian lain halaman yang tidak gagal tetap jalan.
- **404 / tidak punya akses:** halaman sederhana di dalam layout app (navigasi tetap ada) + jalan pulang.
- **Offline:** banner tipis "Kamu sedang offline" (`role="status"`); aksi yang butuh jaringan dinonaktifkan dengan alasan (atau diantrikan);
  banner hilang sendiri saat online lagi.
- Semua state memakai lebar & posisi area konten yang sama — tidak menggeser layout.

## Perubahan belum disimpan
- Form/editor yang sudah diubah lalu user mau pergi (pindah halaman di app, tutup dialog, Esc/klik backdrop, tutup/refresh tab) → tahan dulu.
  - Di dalam app: modal "Buang perubahan?" dengan "Buang" (danger) dan "Lanjut edit" (fokus awal).
  - Tutup/refresh tab: `beforeunload` (teks bawaan browser, tidak bisa diubah).
- Hanya kalau **benar ada perubahan** — bandingkan dengan nilai awal, bukan "pernah disentuh". Setelah simpan sukses, status kotor direset.
- Penanda halus bahwa ada yang belum disimpan (tombol Simpan aktif, titik di judul tab/halaman).
- Kalau app sudah punya autosave/draf → tidak perlu peringatan. Jangan menambah autosave tanpa tanya.

## Navigasi
- **Lokasi jelas:** item navigasi aktif terlihat (lihat state aktif) + `aria-current="page"`; `<title>` unik per halaman ("Folder Kerja · Nama App").
- **Jalan pulang:** halaman dalam (detail, sub-pengaturan) punya tombol kembali atau breadcrumb pendek (≤ 3 level). Di HP tombol kembali kiri atas.
- **Tombol Back browser** mengembalikan keadaan sebelumnya: filter, tab, halaman paging, modal/drawer yang terikat URL. Posisi scroll
  dipulihkan saat kembali ke daftar (simpan `scrollTop` per rute bila router tidak melakukannya).
- **Link = pindah halaman** (`<a href>`: bisa buka tab baru, ctrl+klik), **tombol = aksi**. Jangan `div` onclick untuk navigasi.
- **HP:** 3–5 tujuan utama → bottom nav (ikon + label, target ≥ 44px, di atas safe-area); tujuan lain/jarang → drawer atau menu.
  Desktop: sidebar atau top nav — satu pola untuk satu kelompok tujuan, jangan dua sekaligus.
- **Kerangka tidak melompat:** lebar/posisi sidebar & header tetap antar halaman; `scrollbar-gutter: stable` supaya layout tidak bergeser
  saat scrollbar muncul.

## Pencarian & filter
- **Kotak cari:** label/placeholder menyebut apa yang dicari ("Cari judul atau URL"), tombol hapus isi (×) saat ada teks, Esc mengosongkan,
  debounce ~250 ms, hasil diperbarui di tempat (data lama tetap tampil sampai hasil baru datang).
- **Filter aktif selalu terlihat:** chip per filter dengan × untuk melepas satu, plus "Hapus semua filter" bila > 1. Filter yang tersembunyi di menu
  tetap ditandai (mis. "Filter (2)").
- **Jumlah hasil** ditampilkan ("24 link") dan ikut berubah; kata kunci di hasil boleh disorot (`<mark>`, warna dari token, bukan kuning default
  kalau tidak cocok tema).
- **State di URL** (`?q=…&tag=…&sort=…`): bisa dibagikan, di-refresh, dan tombol Back mengembalikan filter sebelumnya.
- Hasil kosong → lihat *State halaman* (sebut kata kunci + "Hapus filter"). Ganti filter tidak mengembalikan halaman ke skeleton penuh.
- HP: filter banyak → tombol "Filter" membuka sheet dengan tombol "Terapkan" + jumlah hasil; urut & cari tetap langsung terlihat.
