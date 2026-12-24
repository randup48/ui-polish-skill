# Hierarki teks: mata langsung ke isi yang dicari

Tujuannya satu: orang yang baru membuka layar **langsung melihat isi yang ia cari**, tanpa membaca dulu. Kontras lolos dan rata kiri tidak
menjamin itu. Layar yang semua teksnya gelap dan tebal lolos semua cek lain, tapi mata tidak tahu harus ke mana.

**Prinsip utama: redupkan sekitarnya dulu, baru kuatkan fokusnya.** Menebalkan isi penting di tengah layar yang sudah ramai hanya menambah ramai.

## Langkah kerja (wajib berurutan)

1. **Tulis urutan baca sebelum menyentuh CSS.** Satu baris per layar, dari sudut pandang pengguna:
   `Cari makan: 1. nama tempat → 2. skor & menit jalan → 3. buka/tutup → sisanya kalau perlu`.
   Fokus = isi yang membuat orang membuka layar ini. Hampir tidak pernah wordmark, judul filter, atau label. Ragu → tanya user satu pertanyaan.
2. **Ukur urutan yang sekarang:** `cek.mjs --fokus '<selector fokus>'` → baris `urutan mata`, dan lihat `<layar>-picing.png`.
3. **Beri peran ke tiap teks** pakai tabel di bawah. Teks yang tidak kebagian peran → redup, pindah ke detail, atau hapus.
4. **Turunkan dulu** (peran 4–5), foto ulang, **baru naikkan** fokus bila masih kalah.
5. **Bukti:** foto sebelum/sesudah + versi picing. Di foto picing sesudah, yang menonjol harus fokusnya. Kalau dua foto itu harus
   dibandingkan lama untuk mencari bedanya, perubahannya kurang: ulangi langkah 4.

Aturan "perubahan terkecil" di SKILL.md soal **jumlah kode**, bukan alasan untuk selisih yang malu-malu. Mengubah `#555` jadi `#666` bukan hierarki.
Yang tetap ditanyakan dulu: mengecilkan wordmark/logo, mengganti font atau hue merek.

## Lima peran

Skala mengikuti kartu arah desain; yang dijaga adalah **jaraknya**.

| Peran | Untuk | Ukuran (isi = 1×) | Berat | Tinta |
|---|---|---|---|---|
| **1 Fokus** | nama item, angka kunci, pertanyaan yang harus dijawab | 1.5–2.2× (padat: 1.15–1.3×) | 600–700 | `--ink` |
| **2 Penentu** | 1–2 fakta yang dipakai memutuskan (harga, jarak, status bermasalah) | 1–1.4× | 600 | `--ink` |
| **3 Isi** | keterangan yang dibaca setelah memilih; pilihan yang belum aktif | 1× | 400 | `--ink-2` |
| **4 Pendukung** | label, satuan, tanggal, meta, petunjuk | 0.85–0.95× | 400 | `--ink-3` |
| **5 Alat** | aksi sekunder per item, tautan koreksi, tombol ikon | 0.85–0.95× | 400–500 | `--ink-2`/`--ink-3`, bingkai paling tipis |

- **Jarak antar peran harus terasa:** dua peran yang bertetangga di layar berbeda minimal **dua** hal dari: ukuran ≥ 1.2×, berat ≥ 200, tinta satu
  tingkat penuh. Beda satu hal yang tipis (14 vs 15px, 500 vs 600) = tidak berbeda.
- **Kuota:** 1 fokus per item, 1–2 penentu, **maks 4 hal** yang minta perhatian per kartu/baris (tebal, berwarna, atau berbingkai tegas).
- Judul halaman hanya jangkar "saya di mana": maksimal 1.3× kekuatan fokus. Di app yang dibuka tiap hari, wordmark setinggi hero = salah fokus;
  hero besar untuk landing dan state kosong.

## Tangga tinta (terang–gelap)

Cukup **tiga** tingkat netral. Batas 4.5:1 membuat ruang di bawahnya sempit, jadi tingkat ke-4 tidak dibuat dari warna tapi dari ukuran, berat, atau posisi.

| Token | Terang (L OKLCH) | Gelap (L) | Kontras ke latar | Sasaran porsi |
|---|---|---|---|---|
| `--ink` | 0.20–0.25 | 0.92–0.96 | ≥ 13:1 | hanya peran 1–2 dan pilihan aktif |
| `--ink-2` | 0.43–0.46 | 0.77–0.80 | ± 7:1 (gelap 8–10:1) | peran 3 |
| `--ink-3` | 0.53–0.55 | 0.67–0.68 | **4.7–5.3:1** (gelap 5.3–6.6:1) | peran 4–5 |

```css
:root {
  --ink:   oklch(0.22 0.008 var(--hue));
  --ink-2: oklch(0.45 0.012 var(--hue));
  --ink-3: oklch(0.55 0.012 var(--hue));   /* latar L ≤ 0.97: pakai 0.53; ukur dengan contrast.mjs */
}
```
- `--ink-3` tetap harus lolos 4.5:1 karena masih teks. Mau lebih mundur dari itu → kecilkan, pindahkan, atau hapus. Jangan pakai `opacity`.
- Dua abu yang selisih L-nya < 0.07 = satu token. Tiap komponen punya abu sendiri adalah penyebab paling sering layar terasa rata.
- Paragraf bacaan (artikel, catatan panjang) tetap `--ink`: di layar baca, paragrafnya adalah fokus.
- Warna aksen di teks = sinyal kuat, sama dengan menebalkan. Label bagian, tautan sekunder, dan nomor urut tidak memakai aksen.

## Aturan yang paling sering dilanggar

- **Label kalah dari nilainya.** "Cocok untuk **teman**", bukan "**Cocok untuk** teman". Kalau nilainya sudah jelas sendiri ("Rp45.000", "2 mnt jalan"), hapus labelnya.
- **Satuan lebih kecil dan lebih redup dari angkanya:** `88` tebal + `skor` kecil biasa.
- **Normal itu diam, pengecualian bersuara.** "Buka" redup, "Tutup" berwarna. "Lunas" redup, "Jatuh tempo" berwarna. Status normal yang berwarna di tiap baris = kebisingan.
- **Aksi berulang mundur, tapi tetap kelihatan bisa ditekan.** Redupkan lewat tinta dan berat dulu; bingkainya **ditipiskan** (`--border` paling muda), bukan langsung dihapus.
  Maksimal satu aksi utama berbingkai tegas per item. Lihat *Tombol yang diredupkan* di bawah.
- **Filter kalah dari hasil.** Label filter `--ink-3` 400–500, pilihan belum aktif `--ink-2`, hanya yang aktif `--ink` 600.
- **HURUF KAPITAL ber-spasi + tebal + aksen** = tiga pengeras sekaligus untuk teks yang perannya pendukung. Pakai huruf biasa, redup.
- **Nama item minimal 1.5× metanya** di daftar santai/konsumen. Di tabel padat selisih ukurannya kecil, jadi berat dan tinta yang bekerja.
- **Jarak ikut bicara:** fokus diberi ruang lebih; meta menempel ke fokusnya (4–6px), kelompok berikutnya berjarak ≥ 2× itu.

## Tombol yang diredupkan

Hierarki tidak boleh menghapus tanda "ini bisa ditekan". Tiap tombol menyimpan minimal satu tanda yang terlihat **tanpa hover**:

| Tombol | Desktop | HP / layar sentuh (tidak ada hover) |
|---|---|---|
| Ikon + tulisan | bingkai tipis; tanpa bingkai hanya kalau user setuju | bingkai tipis atau latar tipis |
| Ikon saja, di kartu/daftar | bingkai atau latar tipis | **wajib** bingkai atau latar tipis; lebih baik tampilkan tulisannya |
| Ikon saja, di toolbar/kepala layar (kembali, tutup, cari) | tulisan tetap disarankan; tanpa tulisan = pendapat (tingkat D), tanya user | sama; bingkai boleh tidak ada, `aria-label` dan area tekan wajib |

Dasarnya:
- [NN/g, eyetracking](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/): halaman dengan penanda klik lemah (termasuk ghost button) dilihat 22% lebih lama untuk menemukan sasaran.
- [NN/g, ikon](https://www.nngroup.com/articles/icon-usability/): ikon perlu tulisan, dan jangan mengandalkan hover untuk memunculkannya. Menyembunyikan tulisan di HP = keputusan yang ditanyakan.
- [WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html): bingkai tombol tidak wajib, tapi ikon sebagai satu-satunya penanda harus ≥ 3:1. Lolos WCAG ≠ jelas bisa ditekan.

Kasus nyata (2026-12-23): bingkai empat aksi per kartu dihapus supaya nama tempat menonjol. Di HP tulisannya memang disembunyikan, jadi tersisa ikon abu yang mengambang.
Alat ukur bilang bersih; user yang menangkapnya.

## Resep per jenis layar

| Layar | Fokus | Penentu | Diredupkan |
|---|---|---|---|
| Daftar/kartu pilihan | nama | 1–2 fakta pembanding | nomor urut, label, status normal, aksi, filter |
| Dashboard | satu angka kunci | arah perubahan | judul kartu, sumbu & legenda, periode, waktu pembaruan |
| Tabel data | kolom pengenal (600) | kolom yang dibandingkan | kepala kolom (400–500, `--ink-3`), ID, tanggal |
| Detail | judul + nilai utama | status | nama field, riwayat, metadata |
| Form | label field & isinya | tombol utama | petunjuk, "opsional", tautan bantuan |
| Dialog | pertanyaannya | tombol aksi | penjelasan, Batal |
| Bacaan | paragraf (`--ink`) | judul | penulis, tanggal, navigasi |

Di form, label adalah petunjuk kerja, jadi `--ink` 500–600; ini kebalikan dari label di tampilan data.

## Contoh nyata: daftar tempat makan (2026-12-23)

Sebelum: semua cek lain 0 temuan. Wordmark 96px = 3.3× nama tempat; satu kartu punya 14 hal minta perhatian; 57% potongan teks tebal.
Sesudah, hanya lewat CSS, tanpa mengubah font, hue, atau struktur:

| Bagian | Sebelum | Sesudah |
|---|---|---|
| Wordmark | 96px | 40px |
| Nama tempat | 26px/700 | 32px/700 |
| Label filter & bagian | 13px/700 kapital, merah aksen | 14px/500 huruf biasa, `--ink-3` |
| "Buka", nomor urut, label info | 600–700, sebagian hijau | 400, `--ink-3`; "Tutup" tetap berwarna |
| 4 aksi sekunder | berbingkai, 600, `--ink` | 400, `--ink-2`; bingkai sempat dihapus dan ternyata salah, lihat *Tombol yang diredupkan* |
| Pilihan filter belum aktif | `--ink` | `--ink-2` |

## Tes

- **Picing:** lihat `<layar>-picing.png`. Sebutkan 3 hal yang paling menonjol, cocokkan dengan urutan baca di langkah 1.
- **Hapus fokus:** tutup fokusnya. Kalau layar terasa sama ramainya, fokus itu belum menonjol.
- **`hierarki.js` bersih** dengan `--fokus` terisi, di HP dan desktop, terang dan gelap. Temuan yang sengaja dibiarkan → tulis alasannya.
  Script tidak melihat gambar, posisi, dan ruang kosong; foto picing yang memutuskan.
