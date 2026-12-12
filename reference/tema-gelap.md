# Mode gelap

Mode gelap bukan sekadar membalik warna. **Latarnya diturunkan dari warna aksen app**: shade sangat gelap dari hue aksen dengan
chroma **sangat rendah** — hangat/dingin tipis, *hampir netral*, bukan hitam pekat dan bukan abu-abu mati. Rona hanya terasa samar
(Laci oranye → hitam kecokelatan, app aksen biru → hitam kebiruan), sehingga dua app tetap berbeda saat gelap.

**Aksen harus tetap jadi yang paling berwarna di layar.** Latar yang terlalu berwarna (chroma ≥ 0.015) membuat aksen tenggelam dan
seluruh layar terasa "oranye semua" — terbukti di Laci: chroma 0.018–0.022 terlalu oranye, 0.006–0.01 pas.

## Menurunkan palet dari aksen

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
  --accent-h: 39;                         /* hue aksen app (contoh: oranye Laci #f0612e) — satu sumber */
  --bg:        #120f0d;                    /* fallback hex untuk browser lama */
  --bg:        oklch(0.17 0.006 var(--accent-h));   /* ≈ #120f0d */
  --surface:   oklch(0.215 0.008 var(--accent-h));  /* ≈ #1d1817 */
  --surface-2: oklch(0.25 0.009 var(--accent-h));   /* ≈ #26201e */
  --line:      oklch(0.31 0.010 var(--accent-h));   /* ≈ #352f2d */
  --ink:       oklch(0.95 0.004 var(--accent-h));   /* ≈ #f1eeec — 16,5:1 di bg */
  --ink-2:     oklch(0.79 0.007 var(--accent-h));   /* ≈ #bfb9b7 — 9,9:1 di bg */
  --ink-3:     oklch(0.67 0.009 var(--accent-h));   /* ≈ #9a9391 — 5,3:1 di surface-2 */
  color-scheme: dark;
}
```
Alternatif tanpa OKLCH manual: `--bg: color-mix(in oklab, var(--accent) 3–5%, #101010)` — otomatis ikut kalau aksen diganti
(10%+ sudah terlalu berwarna).
Token tetap satu sumber (hue / aksen); jangan menulis hex gelap berbeda-beda per komponen.

## Aturan

- **Aksen netral/abu-abu?** Ambil hue dari logo/brand. Hanya app yang memang monokrom yang boleh latar gelap netral.
- **Elevasi lewat terang permukaan + border tipis**, bukan bayangan (bayangan nyaris tak terlihat di latar gelap).
- **Warna status** (sukses/peringatan/bahaya, naik/turun) disetel ulang untuk latar gelap: lebih terang & sedikit kurang saturasi, lulus kontras.
  Kalau hue aksen dekat dengan warna status (aksen merah + status bahaya, aksen hijau + "naik" di app trading), pakai chroma latar paling
  bawah dan beri penanda tambahan (ikon, tanda +/−) supaya status tidak tenggelam di latar.
- **Hover** tetap lapisan tinta (`color-mix(in srgb, var(--ink) 8–12%, transparent)`) — otomatis ikut rona latar.
- **Skeleton** di gelap: tinta 7–10% di atas `--surface`, bukan abu-abu netral yang terlihat "kotor" di latar berona.
- **Gambar & konten pengguna tidak diubah warnanya.** Logo/ilustrasi berlatar transparan yang gelap → beri latar terang kecil atau versi terang.
- `color-scheme: dark` (scrollbar, input bawaan, autofill ikut gelap) + `<meta name="theme-color">` mengikuti `--bg` (bar browser di HP).
- Default mengikuti `prefers-color-scheme` sampai user memilih sendiri; pilihan disimpan. Tidak berkedip putih saat memuat (set tema sebelum render).
- **Verifikasi:** ambil hex akhir (computed style / pipet dari screenshot) lalu `node scripts/contrast.mjs` untuk ink/bg, ink-2/bg, ink-3/surface,
  aksen/bg, status/bg. Foto terang & gelap berdampingan: gelap harus terasa app yang sama.
- **Tes mata:** di screenshot gelap, aksen (tombol utama, item aktif) harus jadi hal paling berwarna. Kalau latar/kartu ikut terasa
  "oranye/biru", turunkan chroma latar, jangan ubah aksennya.
