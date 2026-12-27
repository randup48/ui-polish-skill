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
- `reference/hierarki.md` — hierarki teks: lima peran, tangga tinta terang/gelap, resep per layar, tes picing
- `reference/tata-letak.md` — alignment, hierarki, lebar konten, spacing, keterbacaan, responsif
- `reference/interaksi.md` — hover/fokus, skeleton, toast, modal konfirmasi, state kosong/gagal/offline, perubahan belum disimpan, navigasi, gerak, cari & filter
- `reference/form.md` — urutan Tab/Enter, keyboard HP, validasi, upload
- `reference/konten.md` — format `id-ID`, bahasa, ikon & emoji, tabel data, tes konten ekstrem
- `reference/daftar-data.md` — jumlah data per layar, paging, data yang berubah sendiri, kirim yang hasilnya belum pasti
- `reference/gerak.md` — tingkat gerak per app, easing & durasi, prinsip animasi, katalog transisi
- `reference/ekspresif.md` — app santai: tingkat ekspresi, latar berlapis, font display & penempatan judul, tanpa merusak navigasi
- `reference/warna.md` — palet OKLCH, gradient, border & bayangan, mode gelap
- `scripts/cek.mjs` — cek satu halaman atau beberapa layar (`--screens`: login, utama, kosong, error …) di semua ukuran × tema sekaligus (menjalankan script cek di bawah + screenshot)
- `scripts/hierarki.js` — urutan mata: fokus kalah, item terlalu ramai, terlalu banyak tebal, tinta rata, abu kembar
- `scripts/a11y.js` — cek kontras, target klik, ukuran font/input, dan fokus keyboard
- `scripts/contrast.mjs` — hitung kontras WCAG
- `scripts/shot.mjs` — screenshot lewat Chrome headless (CDP), tanpa dependency
- `scripts/icon-center.js` — cek ikon tepat di tengah tombol
- `scripts/aksen.js` — cek porsi warna: latar berwarna pekat tidak boleh menutup bidang luas (sidebar/header hijau penuh dsb.), gambar konten tidak dihitung
- `scripts/align.js` — cek garis kiri bersama, tepi kanan baris chip, garis dasar teks sebaris, tombol absolut sejajar tengah, dan isi yang menggantung
- `scripts/selftest.mjs` + `scripts/fixtures/` — uji mandiri: tiap cek harus menangkap kesalahan yang disengaja dan bersih di pola wajar
- `scripts/identitas.js` — cek favicon, apple-touch-icon, manifest, theme-color: ada, ikut palet sekarang, bukan ikon garis stok; panel foto pembanding
- `scripts/overlap.js` — cek tumpang tindih, elemen keluar layar, teks terpotong, z-index acak
- `scripts/tab-order.js` — cek urutan Tab, tombol submit, dan `enterkeyhint` di form

Logo, palet, dan font pindah ke [identitas-brand](https://github.com/randup48/identitas-brand-skill). Dipakai bersama [product-design](https://github.com/randup48/product-design-skill) (fondasi & alasan desain) dan [copywriter-human](https://github.com/randup48/copywriter-human-skill) (tulisan).

Ide perintah diadaptasi dari [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0), ditulis ulang.

## Referensi & kredit

Skill ini berdiri di atas karya orang lain. Terima kasih untuk:

- **W3C (WCAG & WAI)**: [1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) · [2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [2.5.5](https://w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) · [2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) · [2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) · [1.4.8](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation)
- **GOV.UK**: [Show Password](https://technology.blog.gov.uk/2021/04/19/simple-things-are-complicated-making-a-show-password-option/)
- **MDN Web Docs**: [title](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/title)
- **Nielsen Norman Group**: [Flat UI](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/) · [Icon Usability](https://www.nngroup.com/articles/icon-usability/) · [Skeleton Screens](https://nngroup.com/articles/skeleton-screens/) · [Response Times](https://www.nngroup.com/articles/response-times-3-important-limits/) · [Animation Duration](https://nngroup.com/articles/animation-duration) · [Required Fields](https://nngroup.com/articles/required-fields) · [Confirmation Dialogs](https://www.nngroup.com/articles/confirmation-dialog/) · [The 3-Click Rule](https://www.nngroup.com/articles/3-click-rule/) · [Visual Hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)
- **Workday Canvas**: [Loading](https://canvas.workday.com/v9/patterns/loading)
- **Baymard Institute**: [Inline Form Validation](https://baymard.com/blog/inline-form-validation) · [Line Length](https://baymard.com/blog/line-length-readability)
- **UK Parliament Design System**: [Designing Forms](https://designsystem.parliament.uk/how-tos/designing-forms/)
- **Microsoft Learn**: [Confirmations](https://learn.microsoft.com/en-ie/Windows/Win32/uxguide/mess-confirm)

Bacaan, contoh, dan alat lain yang ikut membentuk isinya: [Impeccable (Apache-2.0), asal ide perintahnya](https://github.com/pbakaus/impeccable) · [Refero Skill](https://github.com/referodesign/refero_skill) · [Laws of UX](https://lawsofux.com/) · [Material Design](https://m3.material.io/) · [Google Design](https://design.google/library/expressive-material-design-google-research) · [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/) · [web.dev](https://web.dev/learn/accessibility/) · [Figma Resource Library](https://www.figma.com/resource-library/) · [Josh W. Comeau: gradient](https://www.joshwcomeau.com/css/make-beautiful-gradients/) · [Grainy Gradients](https://blog.master.dev/grainy-gradients/) · [Learn UI Design](https://learnui.design/blog/guide-pairing-fonts.html) · [NN/g: Neobrutalism](https://www.nngroup.com/articles/neobrutalism/) · [daisyUI](https://trends.daisyui.com/how-to-make-ai-ui-less-generic/) · [Smashing: Personality](https://www.smashingmagazine.com/2018/06/bringing-personality-back-to-the-web) · [Smashing: Herb Lubalin](https://www.smashingmagazine.com/2020/04/inspired-design-decisions-herb-lubalin/).

Aturannya ditulis ulang dengan kata sendiri; kesalahan tafsir tanggung jawab skill ini. Hak cipta dan merek milik pemiliknya masing-masing, dan pencantuman
di sini bukan berarti mereka mendukung atau terkait dengan skill ini. Kekuatan bukti dan batas tiap aturan ada di [reference/dasar.md](reference/dasar.md).
