# Daftar panjang dan data yang berubah

Dibaca saat layar punya daftar, tabel, riwayat, atau data yang bisa berubah tanpa disentuh pengguna.
Tingkat bukti (A–D) mengikuti [dasar.md](dasar.md). Angka bertingkat D adalah pilihan awal, bukan aturan.

## 1. Tentukan dulu: orang datang untuk apa?

| Tujuan | Contoh | Pola | Muat sekali | Dasar |
|---|---|---|---|---|
| Sekilas melihat yang terbaru | "Transfer terakhir" di beranda | cuplikan + tautan "Lihat semua" | 5 (3–7) | D |
| Mencari atau memeriksa satu data | riwayat transaksi, tabel admin | halaman bernomor atau Sebelumnya/Berikutnya + cari dan filter | 25, pilihan 10/25/50/100 | C |
| Menjelajah tanpa sasaran | katalog, galeri | tombol "Muat lagi" | desktop 50–150, HP 15–30 | B, diuji di toko online |
| Mengikuti arus tanpa akhir | linimasa, chat | gulir otomatis | satu sampai dua layar | C |

- Data uang, admin, dan audit → jangan gulir otomatis. Orang perlu tahu posisinya dan bisa kembali ke baris yang sama.
- HP: "Muat lagi" lebih enak ditekan daripada deretan nomor halaman. Tabel kerja tetap boleh Sebelumnya/Berikutnya.
- Isi baris tinggi (gambar, banyak teks) → turunkan jumlahnya. Yang dihitung adalah berapa layar yang harus digulir.
- Batas server tetap ada, apa pun permintaan klien (mis. maks 100 per permintaan).

## 2. Aturan daftar

1. **Pemotongan selalu terlihat.** Ada data yang tidak tampil → sebut jumlahnya ("5 dari 12") dan beri jalan ke sisanya. Data yang menghilang diam-diam = P1.
2. **Yang belum beres tidak boleh hilang karena batas.** Status yang butuh tindakan punya filter dan hitungan sendiri. Hitungannya dari semua data, bukan dari yang sedang tampil.
3. **Satu halaman saja → tanpa kontrol halaman.** Pilihan jumlah baris juga disembunyikan kalau datanya lebih sedikit dari pilihan terkecil.
4. **Urutan bawaan ditulis dan stabil.** Riwayat: terbaru di atas. Waktu bisa sama persis, jadi tambahkan pembeda unik (`ORDER BY created_at DESC, id DESC`).
5. **Kembali ke tempat semula.** Buka detail lalu Back → halaman, filter, dan posisi gulir sama. "Muat lagi" ikut dicatat di riwayat browser.
6. **Ganti filter atau urutan → halaman 1.** Filter yang mengosongkan daftar punya teks sendiri dan tombol hapus filter.
7. **"Muat lagi" menambah di bawah**, fokus keyboard pindah ke baris baru pertama, dan jumlahnya disebut ("Tampilkan 7 lagi").
8. **Pencarian wajib** begitu data yang dicari bisa lebih dari beberapa halaman. Halaman bernomor bukan alat mencari.

## 3. Dari sisi server

- `OFFSET` besar tetap menghitung baris yang dilewati. Data yang terus tumbuh → keyset (`WHERE (created_at, id) < (…)`), yang juga tidak bergeser saat ada data baru.
- Keyset tidak mengenal nomor halaman: pakai Sebelumnya/Berikutnya atau "Muat lagi". Butuh "loncat ke halaman 7" → offset, dan batasi kedalamannya.
- `COUNT(*)` mahal di tabel besar: ambil `size + 1`, atau tampilkan "1.000+".

## 4. Data yang berubah sendiri

| Keadaan | Perilaku |
|---|---|
| Status satu item yang sedang dilihat berubah | ganti di tempat, diumumkan lewat `role="status"` |
| Ada item baru saat orang membaca daftar | jangan geser daftarnya; tampilkan "3 transfer baru" yang ditekan untuk memuat. Aksi pengguna sendiri langsung masuk paling atas |
| Item pindah urutan karena berubah | tahan sampai daftar dimuat ulang; baris tidak boleh pindah saat akan ditekan |
| Diperbarui berkala | berhenti saat status sudah final, saat tab disembunyikan, dan beri cara menjeda kalau isinya terus bergerak |
| Gagal memperbarui | data lama tetap tampil + "Terakhir diperbarui 14.29" + Coba lagi |

- Jeda pembaruan ditulis di spek. Titik awal: 2 detik untuk satu item yang ditunggu, 10–30 detik untuk daftar (D).
- Isian yang sedang diketik, pilihan, dan posisi gulir tidak boleh berubah karena pembaruan.

## 5. Kirim yang hasilnya belum pasti

Untuk uang, pesan, dan apa pun yang tidak boleh terjadi dua kali. Kontraknya di spek-fitur `kontrak-api.md`; ini yang terlihat di layar.

1. Tekan pertama langsung ditanggapi, tekan berikutnya diabaikan sampai ada jawaban. Tombol menulis keadaannya ("Mengirim…").
2. Kunci idempotensi dibuat **saat form dibuka atau diubah**, bukan tiap klik. Coba lagi memakai kunci dan isi yang sama.
3. Setelah diterima, nominal dikosongkan supaya tidak terkirim lagi tanpa sengaja. Gagal sebelum diterima → isian tetap.
4. Tidak ada jawaban ≠ gagal. Tulis "Sedang diproses", sebut posisi uangnya, dan jangan menawarkan kirim ulang.
5. Jangan menampilkan "Berhasil" lebih dulu (optimistic) untuk aksi uang.

## 6. Tes sebelum selesai

Coba dengan 0, 1, tepat di batas, batas + 1, dan 1.000 data. Lalu: tekan tombol kirim dua kali cepat, putuskan jaringan setelah kirim, buka detail lalu Back,
dan biarkan data baru masuk saat daftar digulir. Batas + 1 paling sering terlewat: di situ data mulai hilang dari layar.
