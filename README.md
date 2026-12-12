# ui-polish

Skill pribadi Claude Code untuk mengecek dan merapikan UI web app sesuai tujuan & tema masing-masing app:
navigasi cepat, tata letak rapi, punya karakter, tanpa overengineering.

Mode: `direction` · `audit` · `critique` · `polish` · `distill` · `quieter` · `speed` · `all`

## Pasang

```bash
git clone https://github.com/randup48/ui-polish-skill ~/.claude/skills/ui-polish
```

Lalu di Claude Code: `/ui-polish audit`, `/ui-polish direction`, dst.

## Isi

- `SKILL.md` — aturan inti, mode, alat, dan indeks ke file detail
- `reference/arah-desain.md` — kartu arah desain + titik awal per jenis app
- `reference/tata-letak.md` — alignment, hierarki, lebar konten, spacing, keterbacaan, responsif
- `reference/interaksi.md` — hover/fokus, skeleton, toast, modal konfirmasi, state kosong/gagal/offline, perubahan belum disimpan, navigasi, gerak, cari & filter
- `reference/form.md` — urutan Tab/Enter, keyboard HP, validasi, upload
- `reference/konten.md` — format `id-ID`, bahasa, ikon & emoji, tabel data, tes konten ekstrem
- `reference/tema-gelap.md` — mode gelap dengan latar turunan warna aksen
- `scripts/cek.mjs` — cek satu halaman di semua ukuran × tema sekaligus (menjalankan script cek di bawah + screenshot)
- `scripts/a11y.js` — cek kontras, target klik, ukuran font/input, dan fokus keyboard
- `scripts/contrast.mjs` — hitung kontras WCAG
- `scripts/shot.mjs` — screenshot lewat Chrome headless (CDP), tanpa dependency
- `scripts/icon-center.js` — cek ikon tepat di tengah tombol
- `scripts/overlap.js` — cek tumpang tindih, elemen keluar layar, teks terpotong, z-index acak
- `scripts/tab-order.js` — cek urutan Tab, tombol submit, dan `enterkeyhint` di form

Ide perintah diadaptasi dari [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0), ditulis ulang.
