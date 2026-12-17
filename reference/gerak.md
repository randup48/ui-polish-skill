# Gerak & animasi

Gerak untuk **menjelaskan** perubahan (dari mana muncul, ke mana pergi, apa yang berubah), bukan hiasan.
**Intensitasnya mengikuti tujuan app** — ambil dari baris *Gerak* di kartu arah desain, lalu pakai hanya pola yang tingkatnya diizinkan.

## Tingkat gerak per app

| Tingkat | Untuk | Boleh | Tidak |
|---|---|---|---|
| **Minimal** | finansial/trading, admin, monitoring, utilitas sistem | umpan balik fungsional: tekan, fokus, buka/tutup, ganti state, loading | bounce/spring, stagger panjang, partikel, shimmer hias |
| **Halus** | tool pribadi, konten/bacaan, galeri | + morph elemen bersama, stagger pendek, squash kecil, rubberband, shimmer status | perayaan, gooey, partikel |
| **Ekspresif** | konsumen/hiburan/komunitas, landing | + pop/burst (like), gooey, text reveal, shimmer organik, spring lembut | gerak yang menghalangi atau berulang terus |

Ragu → turunkan satu tingkat. Semua tingkat tunduk pada aturan dasar di bawah.
Latar & tipografi untuk app santai ada di `ekspresif.md`; latar tidak boleh bergerak terus di tingkat mana pun.

## Aturan dasar (semua tingkat)
- **Easing:** masuk = `ease-out`; berpindah tempat = `ease-in-out`; keluar = `ease-in` dan **~20% lebih singkat** dari masuknya. Satu set token
  (`--dur-1/2/3`, `--ease-out`, `--ease-in-out`, `--ease-in`); `linear` hanya untuk progres/putaran.
- **Durasi (snappy):** tekan/hover/toggle 100–150 ms · dropdown/popover/tooltip **150–250 ms** · modal/drawer/sheet 200–300 ms. Tidak ada yang
  > 400 ms kecuali momen perayaan di tingkat ekspresif.
- **Popover/menu:** mulai dari `scale(0.95)` + `opacity: 0`, **tumbuh dari pemicunya** (`transform-origin` di sisi pemicu) dan **kembali ke pemicu**
  saat keluar. Sheet HP dari bawah, drawer dari sisinya, toast dari tepi tempat ia tinggal.
- **Tekan:** `scale(0.97)` saat `:active` (~100 ms) — anticipation kecil sebelum aksi.
- **Tanpa bounce untuk UI sehari-hari**; spring hanya di tingkat ekspresif, redaman tinggi (tanpa memantul berkali-kali).
- **Jangan tween saat ditahan:** saat drag/slider/geser, elemen mengikuti pointer 1:1 tanpa transisi; animasi baru jalan setelah dilepas.
- **State lama & baru bertumpang:** crossfade bersamaan (keluar & masuk overlap), bukan fade-out selesai dulu baru fade-in.
- **Bisa disela:** klik kedua tidak menunggu animasi pertama; animasi berjalan dari posisi saat ini, bukan reset.
- Hanya `opacity` & `transform` (+ warna, `clip-path`/`mask` untuk reveal); ≥ 24 fps saat CPU di-throttle 4×; fade elemen bertumpuk lewat
  pembungkusnya; tanpa gerak otomatis berulang (kecuali status hidup: merekam, live).
- **`prefers-reduced-motion: reduce`:** geser/skala/shake/burst → fade singkat atau langsung; matikan parallax, shimmer, auto-play.

## 12 prinsip animasi → UI
- **Squash & stretch:** knob toggle/slider memanjang ~12% searah gerak saat berpindah, kembali bulat saat berhenti (halus+).
- **Anticipation:** wind-up kecil sebelum aksi — tekan `scale(.97)`, kartu sedikit terangkat saat mulai di-drag.
- **Staging:** satu hal bergerak/menonjol pada satu waktu; sisanya diam atau diredupkan (backdrop modal) supaya fokus jelas.
- **Pose to pose:** tentukan state awal & akhir (keyframe/kelas), biarkan engine menginterpolasi; jangan merakit gerak frame demi frame di JS.
- **Follow through & overlapping:** anak elemen menyusul induknya — stagger 20–40 ms saat detail "mengendap", maks ~6 item, total < 300 ms.
- **Slow in & out:** easing di atas; tidak ada gerak yang mulai/berhenti mendadak kecuali loading linear.
- **Arc:** objek yang berpindah jauh (item ke keranjang, FAB → sheet) mengikuti lengkung (`offset-path`, atau easing X & Y berbeda), bukan garis lurus.
- **Secondary action:** gerak pendukung kecil — chevron berputar saat menu terbuka, ikon bergeser saat tombol ditekan.
- **Timing:** snappy; UI terasa cepat > terasa halus.
- **Exaggeration:** umpan balik sedikit dilebihkan agar terbaca — shake error ±4–6px, pulse sukses `1 → 1.05 → 1`; lebih besar hanya di ekspresif.
- **Solid drawing:** kedalaman konsisten — arah cahaya/bayangan sama, `perspective` untuk flip, lapisan yang lebih dekat bergerak lebih jauh.
- **Appeal:** semua gerak terasa satu keluarga (durasi, easing, arah) dan sesuai karakter app.

## Pola transisi

| Pola | Cara | Tingkat |
|---|---|---|
| Ganti ikon | crossfade + `blur(2px)` + `scale(.9)`, ~150 ms | semua |
| Centang sukses | garis centang digambar (`stroke-dashoffset`) 250–300 ms + pulse sekali `1.05` | semua (minimal: tanpa pulse) |
| Error | shake `translateX` ±4–6px, 3×, ~300 ms + pesan di field; reduced-motion → tanpa shake | semua (minimal: 1 goyang kecil) |
| Checkbox | isi kotak + centang digambar ~150 ms | semua |
| Skeleton → isi | skeleton crossfade ke konten di posisi yang sama (tanpa lompatan), shimmer pelan | semua |
| Toast buka/tutup | dari tepinya, geser 8–16px + fade; tumpukan bergeser halus; keluar 20% lebih singkat | semua |
| Hapus isi input | teks memudar + sedikit blur ~120 ms lalu kosong | halus+ |
| Shimmer teks | gradient menyapu teks status ("Memproses…") selama menunggu | halus+ (hanya loading) |
| Dropdown morph | pemicu berubah bentuk menjadi menu (elemen bersama) | halus+ |
| Elemen bersama | elemen yang sama dipakai lintas state/halaman (`view-transition-name`, `layoutId` di Framer Motion) | halus+ |
| Mask reveal & warna | `clip-path`/`mask` lingkaran atau sapuan untuk membuka konten / ganti tema | halus+ (ganti tema: ekspresif) |
| Rubberband | tarik melewati batas (scroll/carousel/sheet) melawan makin berat, lalu kembali | halus+ |
| Stagger detail | anak daftar/kartu masuk 20–40 ms berurutan setelah wadahnya | halus+ |
| Like | tekan `.97` → pop `1.2` → `1` + warna; burst partikel kecil | halus: pop + warna · ekspresif: + burst |
| Text reveal | judul/onboarding muncul per baris/kata, fade-up 20–40 ms | ekspresif |
| Shimmer organik | sapuan tidak beraturan (beberapa gradient/noise) untuk "sedang membuat" | ekspresif |
| Gooey plus | filter SVG gooey: tombol + meleleh menjadi menu | ekspresif |

Sebelum menambah pola: apakah app ini sudah punya pola serupa? Pakai ulang yang ada; jangan menambah animasi yang tidak diminta
hanya karena polanya ada di tabel ini.
