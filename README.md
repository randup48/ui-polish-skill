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
- `reference/arah-desain.md` — kartu arah desain (prinsip, tugas utama, warna, tipografi, …) + titik awal per jenis app
- `reference/alur.md` — arsitektur informasi & alur tugas: peta app, nama/jumlah/kedalaman menu, jumlah langkah tugas utama
- `reference/bedah.md` — sepuluh pertanyaan bedah aplikasi, checklist, produk acuan untuk mode critique
- `reference/tata-letak.md` — alignment, hierarki, lebar konten, spacing, keterbacaan, responsif
- `reference/interaksi.md` — hover/fokus, skeleton, toast, modal konfirmasi, state kosong/gagal/offline, perubahan belum disimpan, navigasi, gerak, cari & filter
- `reference/form.md` — urutan Tab/Enter, keyboard HP, validasi, upload
- `reference/konten.md` — format `id-ID`, bahasa, ikon & emoji, tabel data, tes konten ekstrem
- `reference/gerak.md` — tingkat gerak per app, easing & durasi, prinsip animasi, katalog transisi
- `reference/ekspresif.md` — app santai: tingkat ekspresi, latar berlapis, font display & penempatan judul, tanpa merusak navigasi
- `reference/font.md` — memilih font yang punya rasa: membaca bentuk huruf, katalog 9 rasa (gratis), pelajaran dari app nyata, tempat mencari
- `reference/filosofi-logo.md` — simbol logo dari cerita app: menggali cerita, tiga opsi beda ide, harmonis (tidak tumpang tindih atau seperti ditempel), menulis filosofi tiap bagian, uji salah baca
- `reference/palet.md` — memilih palet: cari & ukur referensi, tiga arah beda alasan, riset, klise yang dihindari (+ `palet-catatan.md`, catatan keputusan)
- `reference/warna.md` — palet OKLCH, gradient, border & bayangan, mode gelap
- `scripts/cek.mjs` — cek satu halaman atau beberapa layar (`--screens`: login, utama, kosong, error …) di semua ukuran × tema sekaligus (menjalankan script cek di bawah + screenshot)
- `scripts/a11y.js` — cek kontras, target klik, ukuran font/input, dan fokus keyboard
- `scripts/contrast.mjs` — hitung kontras WCAG
- `scripts/shot.mjs` — screenshot lewat Chrome headless (CDP), tanpa dependency
- `scripts/icon-center.js` — cek ikon tepat di tengah tombol
- `scripts/aksen.js` — cek porsi warna: latar berwarna pekat tidak boleh menutup bidang luas (sidebar/header hijau penuh dsb.), gambar konten tidak dihitung
- `scripts/align.js` — cek garis kiri bersama, tepi kanan baris chip, garis dasar teks sebaris, tombol absolut sejajar tengah, dan isi yang menggantung
- `scripts/font-spesimen.mjs` — halaman pembanding 2–3 arah font dengan teks asli app (terang & gelap)
- `scripts/selftest.mjs` + `scripts/fixtures/` — uji mandiri: tiap cek harus menangkap kesalahan yang disengaja dan bersih di pola wajar
- `scripts/ikon.py` — ikon app organik dari glyph font identitas (favicon SVG/PNG, simbol polos, ikon Home Screen & PWA) + halaman banding 3 gaya, cek lisensi font & monogram merek terkenal (`pip install fonttools pillow`)
- `scripts/palet.py` — ukur warna dari gambar, buat token terang/gelap dari aksen, cek kontras/klise/pesaing/buta warna, halaman banding (`ekstrak` butuh `pillow`)
- `scripts/identitas.js` — cek favicon, apple-touch-icon, manifest, theme-color: ada, ikut palet sekarang, bukan ikon garis stok; panel foto pembanding
- `scripts/overlap.js` — cek tumpang tindih, elemen keluar layar, teks terpotong, z-index acak
- `scripts/tab-order.js` — cek urutan Tab, tombol submit, dan `enterkeyhint` di form

Dipakai bersama [product-design](https://github.com/randup48/product-design-skill) (fondasi & alasan desain) dan [copywriter-human](https://github.com/randup48/copywriter-human-skill) (tulisan).

Ide perintah diadaptasi dari [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0), ditulis ulang.
