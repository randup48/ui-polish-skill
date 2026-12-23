# Warna: palet OKLCH, gradient, border, bayangan & mode gelap

Belum punya warna atau mau ganti? Pilih dulu lewat skill [identitas-brand](https://github.com/randup48/identitas-brand-skill) mode `palet`; file ini soal memakainya.

## Palet
- **Semua warna di OKLCH** (`oklch(L C H)`): L = terang, C = kepekatan, H = hue → skala rata & mudah diturunkan. Hex hanya sebagai fallback.
- **Satu hue per keluarga warna:** semua shade satu keluarga (50…950, permukaan, border, teks) memakai **H yang sama** — hanya L & C yang berubah.
  Netral diberi rona tipis dari hue aksen (C 0.003–0.01), bukan abu-abu dari keluarga lain. Jangan campur hex acak yang hue-nya bergeser.
  **Hampir netral (C < ~0.015) → tulis token di `oklch(L C var(--hue))`, bukan hex:** hex 8-bit membulatkan hue ke mana-mana (selisih 1 per
  kanal = geser belasan derajat, bisa sampai 20°+), jadi hue yang diukur dari hex di chroma serendah itu tidak bisa dipercaya untuk audit maupun
  perbaikan. Hex boleh di komentar sebagai nilai yang dirender.
- **Border alfa:** garis & pemisah = tinta transparan (`color-mix(in oklch, var(--ink) 10–14%, transparent)`), bukan abu solid — ikut menyesuaikan
  di atas kartu, gambar, dan mode gelap.
- **Bayangan berona:** di atas latar berwarna, bayangan = shade gelap dari hue latar itu (mis. `oklch(0.3 0.06 H / 0.25)`), bukan hitam/abu.
- **Gradient di OKLCH:** `linear-gradient(in oklch, …)` supaya tengahnya tidak keruh/abu; ambil arah hue terpendek.
- **Warna status tidak boleh mirip aksen.** Aksen merah/oranye/terakota/coral → geser merah bahaya ke **crimson/merah-ke-pink**
  (mis. `#C62F3E`, gelap `#F0707A`) sehingga tombol hapus tidak terbaca sebagai tombol utama; aksen hijau → "sukses"/"naik" pakai hijau lain
  atau tambah ikon. Berlaku di **mode terang dan gelap**, dan status selalu disertai ikon/label (bukan warna saja).
- **Gradient ber-easing:** scrim di atas gambar & tepi yang memudar memakai beberapa stop mengikuti kurva ease
  (mis. alpha 1 · 0.8 · 0.6 · 0.35 · 0.13 · 0 di 0/20/40/60/80/100%), bukan 2 stop linear yang meninggalkan garis tegas.

- **Tangga tinta mode terang:** `--ink` L 0.20–0.25 · `--ink-2` L 0.43–0.46 (± 7:1) · `--ink-3` L 0.53–0.55 (4.7–5.3:1). Tiga tingkat, tidak lebih;
  kapan memakai yang mana ada di [hierarki.md](hierarki.md).

## Mode gelap

Mode gelap bukan sekadar membalik warna. **Latarnya diturunkan dari warna aksen app**: shade sangat gelap dari hue aksen dengan
chroma **sangat rendah** — hangat/dingin tipis, *hampir netral*, bukan hitam pekat dan bukan abu-abu mati. Rona hanya terasa samar
(aksen terakota → hitam kecokelatan, app aksen biru → hitam kebiruan), sehingga dua app tetap berbeda saat gelap.

**Aksen harus tetap jadi yang paling berwarna di layar.** Latar yang terlalu berwarna (chroma ≥ 0.015) membuat aksen tenggelam dan
seluruh layar terasa "oranye semua" — contoh aksen terakota: chroma latar 0.018–0.022 membuat aksennya tenggelam, 0.006–0.01 pas.

### Menurunkan palet dari aksen

Pakai OKLCH dengan **hue aksen**, chroma sangat rendah supaya latar "berona tipis", bukan "berwarna":

| Token | Lightness (L) | Chroma (C) | Catatan |
|---|---|---|---|
| `--bg` (latar halaman) | 0.16–0.19 | **0.005–0.008** | jangan di bawah 0.14 (hitam pekat); chroma > 0.012 → aksen tenggelam |
| `--surface` (kartu, sidebar) | bg + 0.02–0.045 | 0.007–0.009 | |
| `--surface-2` (elevasi: menu, dialog, toast) | bg + 0.08 | 0.008–0.01 | makin tinggi elevasi, makin terang |
| `--line` (border) | 0.30–0.33 | ≤ 0.012 | |
| `--ink` (teks utama) | 0.92–0.96 | ≤ 0.005 | putih berona tipis, bukan #fff |
| `--ink-2` / `--ink-3` (sekunder / redup) | ~0.79 / ~0.67 | ≤ 0.01 | `--ink-3` L ≈ 0.67 supaya tetap ≥ 4.5:1 di `--surface-2` |
| `--accent` (versi gelap) | naik 0.05–0.12 dari versi terang | turunkan sedikit bila menyala | kontras ≥ 3:1 ke `--bg` (≥ 4.5:1 bila jadi teks/link) |

```css
:root[data-theme="dark"] {
  --accent-h: 42;                         /* hue aksen app (contoh: terakota #B4532A) — satu sumber */
  --bg:        #120f0d;                    /* fallback hex untuk browser lama */
  --bg:        oklch(0.17 0.006 var(--accent-h));   /* ≈ #120f0d */
  --surface:   oklch(0.215 0.008 var(--accent-h));  /* ≈ #1d1817 */
  --surface-2: oklch(0.25 0.009 var(--accent-h));   /* ≈ #26201e */
  --line:      oklch(0.31 0.010 var(--accent-h));   /* ≈ #352f2c */
  --ink:       oklch(0.95 0.004 var(--accent-h));   /* ≈ #f1eeec — 16,5:1 di bg */
  --ink-2:     oklch(0.79 0.007 var(--accent-h));   /* ≈ #bfb9b7 — 9,9:1 di bg */
  --ink-3:     oklch(0.67 0.009 var(--accent-h));   /* ≈ #9a9491 — 5,3:1 di surface-2 */
  color-scheme: dark;
}
```
Alternatif tanpa OKLCH manual: `--bg: color-mix(in oklab, var(--accent) 3–5%, #101010)` — otomatis ikut kalau aksen diganti
(10%+ sudah terlalu berwarna).
Token tetap satu sumber (hue / aksen); jangan menulis hex gelap berbeda-beda per komponen.

### Aturan

- **Aksen netral/abu-abu?** Ambil hue dari logo/brand. Hanya app yang memang monokrom yang boleh latar gelap netral.
- **Kedalaman:** makin tinggi elevasi makin terang (bg < surface < surface-2 < menu/dialog) + border alfa tipis; permukaan terangkat boleh
  diberi sorot atas 1px (`inset 0 1px 0 oklch(1 0 0 / 0.05)`). Bayangan saja nyaris tak terlihat di latar gelap.
- **Warna status** (sukses/peringatan/bahaya, naik/turun) disetel ulang untuk latar gelap: lebih terang & sedikit kurang saturasi, lulus kontras.
  Kalau hue aksen dekat dengan warna status (aksen merah + status bahaya, aksen hijau + "naik" di app trading), pakai chroma latar paling
  bawah dan beri penanda tambahan (ikon, tanda +/−) supaya status tidak tenggelam di latar.
- **Hover** tetap lapisan tinta (`color-mix(in oklch, var(--ink) 8–12%, transparent)`) — otomatis ikut rona latar.
- **Skeleton** di gelap: tinta 7–10% di atas `--surface`, bukan abu-abu netral yang terlihat "kotor" di latar berona.
- **Gambar & konten pengguna tidak diubah warnanya.** Logo/ilustrasi berlatar transparan yang gelap → beri latar terang kecil atau versi terang.
- `color-scheme: dark` (scrollbar, input bawaan, autofill ikut gelap) + `<meta name="theme-color">` mengikuti `--bg` (bar browser di HP).
- Default mengikuti `prefers-color-scheme` sampai user memilih sendiri; pilihan disimpan. Tidak berkedip putih saat memuat (set tema sebelum render).
- **Verifikasi:** ambil hex akhir (computed style / pipet dari screenshot) lalu `node scripts/contrast.mjs` untuk ink/bg, ink-2/bg, ink-3/surface,
  aksen/bg, status/bg. Foto terang & gelap berdampingan: gelap harus terasa app yang sama.
- **Tes mata:** di screenshot gelap, aksen (tombol utama, item aktif) harus jadi hal paling berwarna. Kalau latar/kartu ikut terasa
  "oranye/biru", turunkan chroma latar, jangan ubah aksennya.
