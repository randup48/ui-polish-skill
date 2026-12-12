# Mode gelap

Mode gelap bukan sekadar membalik warna. **Latarnya diturunkan dari warna aksen app**: shade sangat gelap dari hue aksen,
bukan hitam pekat dan bukan abu-abu netral. Hasilnya tetap terasa milik app itu (Laci oranye → latar cokelat-oranye gelap, app aksen biru →
latar biru-malam), dan dua app dengan aksen berbeda tidak terlihat sama saat gelap.

## Menurunkan palet dari aksen

Pakai OKLCH dengan **hue aksen**, chroma rendah supaya latar "berona", bukan "berwarna":

| Token | Lightness (L) | Chroma (C) | Catatan |
|---|---|---|---|
| `--bg` (latar halaman) | 0.16–0.20 | 0.015–0.03 | jangan di bawah 0.14 (terasa hitam pekat) |
| `--surface` (kartu, sidebar) | bg + 0.03–0.04 | sama / sedikit naik | |
| `--surface-2` (elevasi: menu, dialog, toast) | bg + 0.06–0.08 | sama | makin tinggi elevasi, makin terang |
| `--line` (border) | 0.28–0.34 | 0.02–0.04 | |
| `--ink` (teks utama) | 0.92–0.96 | ≤ 0.015 | putih berona tipis, bukan #fff |
| `--ink-2` / `--ink-3` (sekunder / redup) | ~0.76 / ≥ 0.62 | ≤ 0.02 | `--ink-3` di `--surface-2` butuh L ≈ 0.66 supaya tetap ≥ 4.5:1 |
| `--accent` (versi gelap) | naik 0.05–0.12 dari versi terang | turunkan sedikit bila menyala | kontras ≥ 3:1 ke `--bg` (≥ 4.5:1 bila jadi teks/link) |

```css
:root[data-theme="dark"] {
  --accent-h: 60;                         /* hue aksen app (contoh: oranye) — satu sumber */
  --bg:        #180f09;                    /* fallback hex untuk browser lama */
  --bg:        oklch(0.18 0.020 var(--accent-h));   /* ≈ #180f09 */
  --surface:   oklch(0.22 0.022 var(--accent-h));   /* ≈ #221810 */
  --surface-2: oklch(0.26 0.024 var(--accent-h));   /* ≈ #2d2118 */
  --line:      oklch(0.32 0.025 var(--accent-h));   /* ≈ #3d3026 */
  --ink:       oklch(0.94 0.010 var(--accent-h));   /* ≈ #f0eae5 — 15,9:1 di bg */
  --ink-2:     oklch(0.76 0.015 var(--accent-h));   /* ≈ #b9afa8 — 8,8:1 di bg */
  --ink-3:     oklch(0.62 0.018 var(--accent-h));   /* ≈ #8f847c — 4,8:1 di surface, 4,3:1 di surface-2 (naikkan bila perlu) */
  color-scheme: dark;
}
```
Alternatif tanpa OKLCH manual: `--bg: color-mix(in oklab, var(--accent) 10–14%, #0c0c0d)` — otomatis ikut kalau aksen diganti.
Token tetap satu sumber (hue / aksen); jangan menulis hex gelap berbeda-beda per komponen.

## Aturan

- **Aksen netral/abu-abu?** Ambil hue dari logo/brand. Hanya app yang memang monokrom yang boleh latar gelap netral.
- **Elevasi lewat terang permukaan + border tipis**, bukan bayangan (bayangan nyaris tak terlihat di latar gelap).
- **Warna status** (sukses/peringatan/bahaya, naik/turun) disetel ulang untuk latar gelap: lebih terang & sedikit kurang saturasi, lulus kontras.
  Kalau hue aksen dekat dengan warna status (aksen merah + status bahaya, aksen hijau + "naik" di app trading), turunkan chroma latar ke batas
  bawah dan beri penanda tambahan (ikon, tanda +/−) supaya status tidak tenggelam di latar.
- **Hover** tetap lapisan tinta (`color-mix(in srgb, var(--ink) 8–12%, transparent)`) — otomatis ikut rona latar.
- **Skeleton** di gelap: tinta 7–10% di atas `--surface`, bukan abu-abu netral yang terlihat "kotor" di latar berona.
- **Gambar & konten pengguna tidak diubah warnanya.** Logo/ilustrasi berlatar transparan yang gelap → beri latar terang kecil atau versi terang.
- `color-scheme: dark` (scrollbar, input bawaan, autofill ikut gelap) + `<meta name="theme-color">` mengikuti `--bg` (bar browser di HP).
- Default mengikuti `prefers-color-scheme` sampai user memilih sendiri; pilihan disimpan. Tidak berkedip putih saat memuat (set tema sebelum render).
- **Verifikasi:** ambil hex akhir (computed style / pipet dari screenshot) lalu `node scripts/contrast.mjs` untuk ink/bg, ink-2/bg, ink-3/surface,
  aksen/bg, status/bg. Foto terang & gelap berdampingan: gelap harus terasa app yang sama.
