# Bedah aplikasi & produk acuan

Untuk mode `critique`: menilai layar dengan pertanyaan yang sama setiap kali, dan membandingkan dengan produk yang memang bagus di satu hal,
bukan dengan selera umum.

## Sepuluh pertanyaan bedah

Jawab untuk tiap layar utama, dengan screenshot di depan mata (bukan dari kode):

1. Apa satu tujuan halaman ini? Bisa ditulis dalam satu kalimat?
2. Apa yang pertama kali dilihat (tes 3 detik)? Itu hal terpenting?
3. Bagaimana pengguna tahu sedang di mana? (`alur.md` bagian 3)
4. Navigasinya bisa dipahami tanpa penjelasan?
5. Berapa langkah untuk tugas utama di halaman ini? (`alur.md` bagian 2)
6. Apa umpan balik setelah aksi: toast, perubahan di tempat, atau tidak ada?
7. Bagaimana loading, gagal, dan kosong ditangani? Sudah dilihat masing-masing?
8. Tetap nyaman di HP, tablet, dan layar besar? Bisa dipakai dengan keyboard saja?
9. Ada elemen yang sebenarnya tidak perlu? Apa yang hilang kalau dihapus?
10. Satu hal paling penting yang harus diperbaiki?

Jawaban "tidak tahu" atau "belum dicek" adalah temuan juga.

## Checklist cepat (sudut pandang pengguna)

- [ ] Langsung paham fungsi halaman ini.
- [ ] Tahu posisi di dalam app.
- [ ] Informasi utama mudah ditemukan.
- [ ] Navigasi tidak membingungkan.
- [ ] Setiap aksi punya umpan balik.
- [ ] Tipografi dan spasi konsisten.
- [ ] Tidak ada elemen yang tidak perlu.
- [ ] State kosong dan gagal sudah dipikirkan.
- [ ] Nyaman dipakai dengan keyboard.
- [ ] Tugas selesai tanpa banyak langkah.

## Produk acuan

Saat menyarankan perbaikan, sebut produk yang bagus **di aspek itu**, dan apa persisnya yang dicontoh. Tujuannya meminjam pola, bukan meniru
tampilan; arah desain tetap dari kartu app sendiri.

| Produk | Pelajari | Pola yang bisa dipinjam |
|---|---|---|
| [Linear](https://linear.app/) | hierarki visual, tipografi padat tapi terbaca, navigasi, microinteraction, keyboard | daftar padat dengan satu fokus, shortcut tanpa badge, transisi cepat |
| [Notion](https://www.notion.com/) | arsitektur informasi bertingkat, organisasi konten | pohon halaman di sidebar, breadcrumb pendek, blok yang bisa dipakai ulang |
| [Raycast](https://www.raycast.com/) | kecepatan, pengalaman keyboard-first | hasil muncul saat mengetik, aksi kedua lewat satu tombol |
| [Apple Music](https://music.apple.com/) | komposisi visual, gambar sebagai isi, menjelajah | konten yang memberi warna, UI yang mundur |
| [Raindrop.io](https://raindrop.io/) | tata letak kartu, koleksi, pencarian, penemuan visual | kartu preview, koleksi bersarang, filter yang terlihat |

Catatan: beberapa pola dari produk ini (command palette, badge shortcut) termasuk **default dilarang** di skill ini. Boleh dipakai hanya kalau
kartu arah desain app memang membutuhkannya dan user setuju.

## Sumber belajar (untuk user, bukan aturan)

[Nielsen Norman Group](https://www.nngroup.com/articles/) · [Laws of UX](https://lawsofux.com/) ·
[Material Design 3](https://m3.material.io/) · [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) ·
[web.dev Learn Accessibility](https://web.dev/learn/accessibility/) · [Figma Resource Library](https://www.figma.com/resource-library/)
