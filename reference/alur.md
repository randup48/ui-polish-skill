# Arsitektur informasi & alur tugas

Tata letak yang rapi tidak menolong kalau orang tidak tahu harus ke mana. File ini mengecek **struktur** app: menu apa saja, isinya
dikelompokkan bagaimana, dan berapa langkah untuk tugas utama. Detail navigasi (aktif, Back, breadcrumb) ada di `interaksi.md`.

## 1. Peta app dulu, baru layar

Sebelum menilai satu layar, tulis peta app dari router/menu (bukan dari ingatan):

```
Beranda
├── Semua catatan         (tugas: temukan lagi)
├── Kotak masuk           (tugas: rapikan yang baru masuk)
├── Favorit
├── Folder
│   └── <folder>/<subfolder>
└── Pengaturan
```

Cek dari peta itu:
- **Tiap menu punya satu tugas yang jelas.** Dua menu dengan tugas sama → gabung. Satu menu dengan dua tugas berbeda → pecah atau jadikan tab.
- **Nama menu = kata yang dipakai pengguna**, bukan istilah internal atau nama tabel database ("Kotak masuk", bukan "Uncategorized items").
  Nama pendek (1–2 kata), kata benda atau tugas, konsisten dengan judul halaman yang dibuka.
- **Kedalaman:** yang dijaga adalah **kejelasan tiap langkah**, bukan jumlah kliknya. "Maksimal 3 klik" tidak didukung data ([dasar](dasar.md)). Tujuan tersering tetap diberi
  jalan pintas; hierarki dalam → tambah pencarian/filter. Tanda masalah: orang ragu memilih, salah masuk, atau mundur, bukan "kliknya empat".
- **Jumlah di satu tingkat:** tidak ada angka ajaib; menu yang terlihat tidak perlu diingat, jadi hukum Miller tidak berlaku di sini. Sulit dipindai → kelompokkan (dengan judul grup) atau pindahkan yang jarang ke Pengaturan/menu ⋯.
- **Urutan menu** mengikuti frekuensi dan alur kerja (yang paling sering di atas), bukan urutan fitur dibuat.
- **Tidak ada halaman buntu:** tiap halaman punya jalan ke langkah berikutnya atau kembali.

## 2. Tugas utama dan jumlah langkahnya

Tulis 3–5 tugas utama app (dari tujuan di kartu arah desain), lalu hitung langkahnya **dengan benar-benar mengkliknya**:

| Tugas | Langkah sekarang | Target | Catatan |
|---|---|---|---|
| Simpan catatan baru | tekan N → ketik → tersimpan otomatis | 2 | tanpa tombol Simpan |
| Temukan catatan lama | `/` → ketik → hasil | 2 | hasil langsung, tanpa tombol Cari |

- **Langkah = keputusan atau aksi pengguna** (klik, ketik, pilih), bukan jumlah layar.
- **Tugas tersering harus paling pendek.** Tugas utama butuh ≥ 4 langkah? Cari yang bisa dihilangkan. Caranya: default yang benar,
  isi otomatis, aksi di tempat (tanpa pindah halaman), atau pilihan opsional dipindah ke sesudah aksi ("Tersimpan. Pindahkan ke folder").
- **Jangan minta keputusan sebelum perlu** (progressive disclosure): pilihan lanjutan disembunyikan sampai diminta, bukan ditampilkan di awal.
- **Kenali, bukan ingat** (Nielsen): pilihan ditampilkan untuk dipilih (folder terakhir, saran), bukan harus diketik dari ingatan.
- **Cegah kesalahan** sebelum terjadi: tombol yang tidak bisa dipakai dinonaktifkan dengan alasan, batas diberi tahu lebih dulu (`form.md`).

## 3. Lokasi dan arah

Di setiap layar, pengguna bisa menjawab empat pertanyaan tanpa berpikir:
1. **Saya di mana?** Judul halaman sama dengan nama menu yang aktif; menu aktif terlihat.
2. **Apa yang bisa saya lakukan di sini?** Satu aksi utama yang menonjol; aksi lain lebih tenang.
3. **Bagaimana kembali?** Back browser bekerja, halaman dalam punya jalan pulang.
4. **Ke mana selanjutnya?** State kosong dan akhir alur menunjuk langkah berikutnya.

## 4. Laporan

Mode `audit`/`critique` menambahkan bagian *Struktur*: peta app, tabel tugas utama + langkah, dan temuan (menu dobel, nama internal, tugas
tersering yang terlalu panjang, halaman buntu). Usulan perubahan struktur (menambah/menggabung/menghapus menu) **selalu ditanya dulu**,
karena itu mengubah cara user memakai app-nya.
