# Tampilan ekspresif untuk app santai

Untuk app yang **tidak serius**: hiburan, media, hobi, koleksi pribadi, kuis/game kecil, komunitas, app iseng. Tujuannya app terasa
berkesan dan punya selera seni, **tanpa** mengorbankan navigasi. Bukan untuk finansial, trading, admin, monitoring, atau form resmi
(di sana tetap tenang, lihat `arah-desain.md`).

Kenapa file ini ada: "tanpa hiasan" yang diterapkan mentah-mentah ke app santai menghasilkan layar **hampa** (kasus TikTokDrop, 2026-12-17:
noise & glow dibuang, diganti font sistem dan header 18px; user: "ga pleasing sama sekali saking hampanya"). Membuang slop harus
**diganti karakter**, bukan dikosongkan.

## Tingkat ekspresi (isi di kartu arah desain)

| Tingkat | Untuk | Latar | Tipografi | Bentuk & gerak |
|---|---|---|---|---|
| **Tenang** | serius (lihat atas) | warna rata berona aksen | satu sans, skala rapat | aturan biasa |
| **Santai** | tool pribadi yang dipakai sering, media, hobi | 1 lapis atmosfer tipis + tekstur halus | display untuk wordmark & judul layar | radius & warna khas, gerak halus |
| **Ekspresif** | hiburan, kuis/game, komunitas, landing app iseng | atmosfer + tekstur + motif dari konsep app | display besar dengan komposisi (skala ekstrem, asimetri, rotasi kecil) | stiker, bayangan keras, gerak ekspresif di momen tertentu |

Ragu → turunkan satu tingkat. Tingkat ditanyakan ke user bersama 2–3 arah desain (Langkah 0), bukan dipilih sendiri.

## Lima aturan yang menjaga navigasi

1. **Fungsi dulu, ekspresi menumpang.** Riset Material 3 Expressive (46 studi, 18.000+ peserta): ukuran, warna, bentuk, dan kontainer yang
   dipakai untuk **menyorot aksi utama** membuat elemen kunci ditemukan sampai 4× lebih cepat. Tapi mengganti daftar lagu biasa dengan
   tebaran sampul album dan menghapus label tombol **menurunkan** usability. "No amount of expressive design will beat basic functionality."
   → Ekspresi dipakai untuk memperjelas hierarki, bukan mengganti pola yang sudah dikenal.
2. **Zona ekspresif vs zona kerja.** Ekspresi besar hanya di: landing/layar pertama, state kosong, kepala halaman, momen sukses, onboarding.
   Area kerja (daftar, grid isi, form, tabel, toolbar) tetap rapi dan terbaca. Error, data hilang, dan uang: **nol** candaan.
3. **Satu detail khas, diperbesar sampai habis.** Pilih satu hal (bentuk, sudut miring, motif, cara menulis judul) lalu ulang konsisten di
   seluruh app, seperti logo Smashing Magazine yang miring 11,6° dan dipakai sebagai motif. Lebih baik satu detail berani daripada lima
   tempelan. Geser yang disengaja harus jelas disengaja (20–30px, bukan 2–3px yang terlihat seperti salah).
4. **Ekspresi berasal dari konsep app** (whimsy-as-meaning), bukan dari tren. Tanya: benda, tempat, atau suasana apa yang diwakili app ini?
   Downloader TikTok → poster 9:16, layar ponsel, warna pink/cyan · app resep → taplak kotak-kotak, kertas resep · app musik → piringan,
   gelombang · app tanaman → kertas daur ulang, hijau daun. Blob ungu-biru, glow acak, dan gradient "biar modern" = slop.
5. **Kontrol tetap terlihat seperti kontrol.** Tombol, link, input, dan label menu tidak boleh dirotasi, tidak memakai font display kecil,
   tidak diletakkan di atas tekstur tanpa permukaan solid, dan tetap punya label teks. Ring fokus & kontras ≥ 4.5:1 tetap wajib.

## Latar: susun berlapis

Urutan dari bawah: **dasar → atmosfer → tekstur → motif → permukaan konten**. Tidak semua lapis wajib; tingkat santai biasanya dasar +
atmosfer tipis + tekstur.

**Dasar.** Warna rata berona aksen (aturan `warna.md`). Jangan otomatis gelap: gelap hanya kalau situasi pakai menuntut (media, malam).

**Atmosfer (mesh).** 2–3 `radial-gradient` bertumpuk, masing-masing memudar ke transparan, posisi **asimetris** (bukan simetris di tengah),
warna dari palet app di ruang OKLCH supaya tengahnya tidak keruh abu-abu:
```css
.app-bg {
  background:
    radial-gradient(60% 50% at 12% 8%, oklch(0.62 0.22 15 / 0.22), transparent 70%),
    radial-gradient(45% 40% at 92% 30%, oklch(0.85 0.13 195 / 0.12), transparent 70%),
    var(--bg);
  background-attachment: fixed;
}
```
- Pakai `radial-gradient`, bukan elemen dengan `filter: blur()` besar (mahal saat scroll).
- Alfa 0.08–0.25 di gelap, 0.15–0.35 di terang. Lebih kuat dari itu → teks di atasnya wajib di permukaan solid.
- Gradient linear dua warna: `linear-gradient(in oklch, …)`, ambil arah hue terpendek.
- `background-attachment: fixed` tidak jalan di iOS Safari → untuk HP pakai pseudo-elemen `position: fixed` sebagai lapisan latar.

**Tekstur (grain / titik / garis).** Mematahkan kesan "digital rata" yang membuat gradient terlihat murahan.
```css
/* grain: SVG feTurbulence sebagai data URI, digambar sekali per ubin */
.app-bg::after {
  content: ''; position: fixed; inset: 0; pointer-events: none; z-index: 0;
  opacity: .06; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
/* titik: satu radial-gradient diulang */
.dots { background-image: radial-gradient(oklch(1 0 0 / .08) 1px, transparent 1px); background-size: 22px 22px; }
/* garis grid: dua linear-gradient */
.grid { background-image: linear-gradient(oklch(1 0 0 / .05) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / .05) 1px, transparent 1px); background-size: 32px 32px; }
```
- Grain opacity 0.04–0.08. Kalau terlihat sebagai "noise" saat diperhatikan dari jarak normal, terlalu kuat.
- `numOctaves` ≤ 4. Ubin kecil (128–200px).
- Tekstur boleh di-mask agar memudar ke area kerja: `mask-image: linear-gradient(to bottom, #000, transparent 70%)`.
- Grain sendirian di atas warna rata (tanpa atmosfer atau motif) bukan karakter, cuma kotor. Itu yang terjadi di TikTokDrop versi lama.

**Motif (tingkat ekspresif).** Bentuk dari konsep app (aturan 4): bayangan poster 9:16, potongan kertas, piringan, stiker. Diletakkan di
**tepi** layar atau di belakang judul, sebagian terpotong tepi (terasa lebih besar dari layar), tidak di belakang teks paragraf. Maksimal
satu jenis motif. Boleh CSS/SVG inline; gambar raster hanya kalau ringan (< 30 KB) dan `loading="lazy"`.

**Permukaan konten.** Semua yang dibaca atau diklik duduk di permukaan solid atau semi-solid (alfa ≥ 0.85) dengan border tipis.
Glassmorphism (blur di belakang kartu) hanya kalau latar di belakangnya memang ramai dan kontras teks tetap lulus.

## Metafora benda nyata: objek di atas permukaan

Cara paling kuat (dan paling disukai user) membuat app santai berkesan: app **adalah** benda nyata dari dunianya. Kasus Walk & Eats
(2026-12-18): app pencari cafe = **lembar menu kertas krem di atas taplak resto kotak-kotak**. Yang bekerja:

1. **Dua lapis fisik, bukan latar abstrak.** Latar = permukaan tempat benda itu biasa diletakkan (taplak, meja kayu, papan gabus, rak),
   isi app = bendanya (menu, tiket, struk, kartu resep, piringan, buku tulis). Mesh/gradient abstrak tidak pernah sekuat ini.
2. **Metafora dibawa oleh STRUKTUR, bukan font/warna.** "Terasa menu" datang dari: satu lembar berbingkai ganda (bukan kartu-kartu lepas),
   kepala bertengah + ornamen (✦ di antara dua garis), judul bagian kapital berspasi lebar, nomor urut, **titik-titik dari nama ke angka**
   seperti ke harga, keterangan miring, pilihan filter sebagai baris daftar bergaris titik. Ganti struktur ini jadi kartu bulat berbayangan
   + chip → kesan menu hilang, walau font & warnanya bagus (user: "malah hilang kesan menu makanannya").
3. **Saat user suka konsep tapi tidak suka font/warna:** pertahankan strukturnya utuh, tawarkan 2–3 **genre** dari benda yang sama
   (menu: bistro klasik / kedai ketik / kopitiam-diner), bukan 2–3 gaya UI generik.
4. **Tekstur permukaan harus terasa materialnya**: taplak = dua lapis garis selang-seling (gingham) + serat benang (feTurbulence memanjang
   horizontal & vertikal, alfa ±0.2); kertas = serat memanjang + butir halus. Statis, ubin kecil, warnanya diturunkan dari palet app.
5. **Terlihat di semua ukuran.** Di HP lembar tetap lembar: sisakan tepi permukaan 8–12px di sekeliling supaya metaforanya tidak hilang.
   Layar satu isi (PIN, error) = lembar kecil di tengah permukaan.
6. **Navigasi tetap tenang**: tombol aksi tetap font sistem, berbingkai, berlabel; satu aksi utama berwarna aksen.

Contoh pasangan lain: app resep → kartu resep di papan kayu · tracker tontonan → tiket bioskop di karpet · catatan belanja → struk di
meja kasir · playlist → sampul piringan di rak · app olahraga → kartu skor di papan klip. Satu benda, satu permukaan, per app.

## Tipografi & penempatan

**Tiga peran, maksimal dua keluarga font:**

| Peran | Ukuran | Font | Dipakai untuk |
|---|---|---|---|
| Display | ≥ 24px (wordmark, judul layar, angka besar) | satu font berkarakter: grotesk tebal, serif kontras tinggi, rounded, atau slab, sesuai konsep | wordmark, judul landing/state kosong, judul halaman |
| UI / isi | 13–16px | sans netral yang sangat terbaca (bisa font sistem) | label, tombol, isi, menu |
| Fungsional | 11–13px | mono atau sans dengan angka tabular | link, nama file, ID, durasi, data |

- Pasangan yang aman: **kontras** gaya (display berkarakter + isi netral). Dua font yang mirip tapi tidak sama = terlihat salah.
- Isi dibuat enak dibaca dulu, baru judul boleh berani. Kebalikannya tidak pernah berhasil.
- Font display tidak dipakai di bawah 20px, untuk teks lebih dari dua baris, atau untuk label tombol.
- Muat lewat `next/font` / self-host + `font-display: swap`, hanya berat yang dipakai (mis. 700/800).
- Hindari default AI: Inter/Roboto sebagai satu-satunya font, atau Syne/Space Grotesk "biar unik". Pilih dari konsep app dan sebut alasannya.
- Memilih font-nya (membaca rasa dari bentuk huruf, katalog per rasa, spesimen dengan teks asli): skill identitas-brand mode `font`.

**Teknik penempatan (pilih 1–2 per app):**
- **Skala ekstrem di satu titik.** Judul landing `clamp(48px, 10vw, 120px)`, `line-height: .9`, `letter-spacing: -.04em`, berat 800, dipasang
  dengan isi 14–16px. Kontras skala inilah yang membuat layar terasa didesain. Hanya satu elemen per layar.
- **Asimetri lewat grid.** Judul di kolom 1–7 dari 12, isi mulai kolom 5 (tumpang sebagian); biarkan kolom kosong sebagai ruang negatif.
  Di HP kembali ke satu kolom.
- **Judul terpotong tepi / keluar kontainer** (`margin-inline: -4vw`, `overflow: clip` di pembungkus). Hanya untuk judul dekoratif yang
  juga muncul utuh di tempat lain atau mudah ditebak; bukan label.
- **Rotasi kecil** −2° sampai −6° untuk stiker, badge "baru", atau kata kunci di judul. Konsisten satu sudut di seluruh app (aturan 3).
- **Teks vertikal** (`writing-mode: vertical-rl`) untuk label tepi atau nomor bagian, desktop saja (≥ 1024px).
- **Kata kunci beda perlakuan**: satu kata di judul diberi warna aksen, garis bawah tebal, atau latar stiker. Satu kata, bukan selang-seling.
- **Huruf kapital kecil** untuk label tepi: 11–12px, `letter-spacing: .08em`, berat 600. Bukan eyebrow di atas setiap judul.
- Teks gradient (`background-clip: text`) hanya untuk wordmark/judul display ≥ 40px, warna dari palet app, kontras ujung tergelap ≥ 3:1.

## Bentuk & komponen

Pilih **satu bahasa bentuk** dan pakai di semua komponen:
- **Lembut**: radius besar (16–24px), pil untuk tombol, bayangan berona lembut.
- **Stiker / neo-brutal**: border 2–3px warna gelap, bayangan keras offset 4–6px tanpa blur (`box-shadow: 4px 4px 0 var(--ink)`), warna
  rata cerah. NN/g: batasi 2–3 warna kuat, isi tetap font netral, padding lega (24–32px), tombol tetap jelas bisa diklik (tekan = bayangan
  mengecil & elemen bergeser `translate(2px, 2px)`). Lebih dari ~12px offset → terlihat murahan.
- **Kertas / editorial**: radius kecil, garis tipis, latar bertekstur kertas, judul serif.

Komponen kerja (input, daftar, tabel) memakai versi paling tenang dari bahasa bentuk itu.

## Gerak

Tingkat ekspresif di `gerak.md`, dengan batas: latar **tidak bergerak terus** (paling jauh satu drift sangat lambat ≥ 20 dtk, mati di
`prefers-reduced-motion`), satu momen perayaan per alur (mis. semua download selesai), animasi masuk hanya di layar pertama dan sekali.

## Cek sebelum menyatakan selesai (tambahan untuk app santai)

1. **Tes 3 detik kesan**: lihat screenshot landing/layar pertama di 1440 dan 390px. Apa yang diingat? Kalau jawabannya "kotak input di
   latar gelap", belum selesai. Bandingkan dengan versi sebelum.
2. **Tes logo ditutup**: tanpa nama app, apakah masih terasa app ini (konsep, warna, motif)?
3. **Tes navigasi**: jumlah langkah tugas utama sama dengan versi tenang; urutan Tab tetap; semua tombol berlabel.
4. **Kontras di atas latar**: `a11y.js` melewati gradient, jadi ukur manual dengan `contrast.mjs` memakai warna latar **paling terang**
   yang ada di belakang teks (titik terang mesh / motif).
5. **Performa**: tidak ada `filter: blur()` besar yang ikut scroll, tidak ada animasi properti layout, grain berupa ubin kecil.
6. **Reduced motion & terang/gelap**: atmosfer dan tekstur diturunkan untuk kedua tema, bukan hanya satu.

## Sumber

- Material 3 Expressive research (Google Design): https://design.google/library/expressive-material-design-google-research
- NN/g, Neobrutalism: https://www.nngroup.com/articles/neobrutalism/
- Smashing Magazine, Bringing Personality Back to the Web (satu detail diperbesar, geser 20–30px): https://www.smashingmagazine.com/2018/06/bringing-personality-back-to-the-web
- Smashing Magazine, Inspired Design Decisions: Herb Lubalin (tracking/leading rapat, rotasi, writing-mode, grid untuk tipografi): https://www.smashingmagazine.com/2020/04/inspired-design-decisions-herb-lubalin/
- Grainy Gradients (Frontend Masters): https://blog.master.dev/grainy-gradients/
- Josh W. Comeau, Make Beautiful Gradients (zona abu-abu, interpolasi OKLCH): https://www.joshwcomeau.com/css/make-beautiful-gradients/
- Refero anti-AI-slop (komposisi simetris, gradient tanpa tujuan, satu detail yang diingat): https://github.com/referodesign/refero_skill
- daisyUI, How to make AI UI less generic (display serif + UI sans, tiap pilihan ekspresif diikat ke produk): https://trends.daisyui.com/how-to-make-ai-ui-less-generic/
- Learn UI Design, guide to pairing fonts (peran display/isi/fungsional): https://learnui.design/blog/guide-pairing-fonts.html
