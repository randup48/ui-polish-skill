# Identitas: logo & palet yang punya filosofi

Baca saat membuat atau mengganti logo, simbol, atau palet warna. Aturan ukuran, lockup, dan `ikon.py` ada di `tata-letak.md` › Logo;
turunan warna ada di `warna.md`. File ini soal **arti**: setiap bentuk dan warna harus bisa dijelaskan.

Kenapa file ini ada (kasus Laci, 2026-12-21): logo dan warna ditawarkan tanpa filosofi. Hijaunya "terasa lemari", kuningannya ditempel ke
kartu tanpa alasan, dan huruf di dalam simbol menabrak wadahnya. User: "itu filosofinya apa?"

## Aturan
1. **Filosofi ikut di tawaran pertama**, bukan setelah ditanya. Logo tanpa filosofi = belum siap ditunjukkan.
2. **Tiap bagian satu arti**, maksimal 4 bagian: bentuk 1, bentuk 2, hubungan keduanya (jarak, arah, sambungan), warna. Bagian yang tidak
   bisa dijelaskan dalam ≤ 2 kalimat → hapus dari logo.
3. **Arti datang dari app**, bukan kata sifat umum. "Dua garisnya judul dan deskripsi, seperti kartu di galeri" boleh; "melambangkan
   kepercayaan dan inovasi" tidak.
4. **Arti warna ikut bendanya dan perannya.** Sebut bendanya (map manila, taplak, terpal), lalu pastikan warna itu dipakai di bagian logo
   yang memang benda itu. Yang paling penting bagi pengguna mendapat warna paling menonjol.
5. **Alasan dibuat sebelum menggambar.** Kalau alasan dikarang setelah jadi, bilang terus terang dan perbaiki desainnya, jangan alasannya saja.

## Alur
1. Tulis konsep dari kartu arah desain: benda apa, dan apa yang dilakukan pengguna dengannya.
2. **Tiga arah logo** yang idenya berbeda, bukan tiga gaya dari ide yang sama.
   - Default: glyph font identitas lewat `ikon.py`.
   - User minta *simbol*, atau huruf polos terasa kurang berkarakter → simbol digambar dari konsep: 2–3 bentuk padat, tanpa huruf di dalam wadah.
3. **Tiga arah palet**, diturunkan dari tiga acuan nyata yang ditampilkan bersama hasilnya:
   - kombinasi Sanzo Wada (`npm i dictionary-of-colour-combinations`), sebut nomornya;
   - benda atau tempat dari konsep app, diukur dari foto bila ada; kalau perkiraan, tulis "perkiraan";
   - warna app sejenis (hex resmi, mis. paket `simple-icons`) untuk tahu apa yang dihindari.
   Untuk tiap acuan tulis "Yang diambil: …". Satu arah selalu warna app yang sekarang, kalau app sudah punya.
4. Tandai satu saran, sebut kekurangan tiap arah dengan jujur, lalu biarkan user memilih logo dulu, baru warna.
5. Setelah dipilih: catat di `docs/keputusan/` (filosofi, pilihan, alasan, akibat) dan perbarui kartu di `docs/design.md`.

## Papan yang ditunjukkan
| Papan | Isi |
|---|---|
| **Logo** | tiap opsi: simbol besar, lockup dengan nama, ikon app 84 & 44px, tab browser 16–18px terang/gelap |
| **Filosofi** | satu kalimat inti sebagai judul + 4 kolom: bagian yang dibahas berwarna, sisanya abu; kolom terakhir warna |
| **Palet** | 3 acuan di atas; di bawahnya 3 arah, masing-masing mock app kecil terang & gelap: nama + logo, menu aktif, kartu, tombol, status sukses/peringatan/gagal |

## Cek sebelum ditunjukkan
- **Tidak ada yang bersentuhan**: foto simbol diperbesar ≥ 200px. Huruf vs wadah, garis hias vs huruf, panah penjelas vs gambar. Jarak antar
  bentuk ≥ 6% lebar simbol. Huruf wordmark juga tidak saling menempel (serif tebal sering perlu `letter-spacing` positif).
- **Tes salah lihat**: tutup namanya, simbol ini mirip apa? Mobil, mahkota, burger, sepatu → gambar ulang.
- **Simbol tidak mengulang wordmark**: monogram "K" di sebelah tulisan "Kliping" = dobel → pakai wordmark saja.
- **16px**: siluetnya tetap terbaca walau detailnya hilang.
- Bekerja di latar terang, gelap, dan warna brand; warna status (sukses, peringatan, bahaya) tidak tertukar dengan warna brand.
- Kontras teks & tombol tiap palet dihitung dengan `contrast.mjs`, terang dan gelap. `a11y.js` tidak melihat latar yang digambar lewat
  `::before`/`::after`, jadi pasangan itu diukur manual.
- Kemiripan merek (PDKI, WIPO) dicek, atau dilaporkan belum dicek.
