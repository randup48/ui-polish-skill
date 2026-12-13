# UI non-web: pesan bot (Telegram/chat) & CLI

Aturan tetap tetap berlaku (fungsi dulu, hierarki, konsisten, tanpa overengineering, arah desain per app). Bagian ini hanya yang khas.
Script `cek.mjs` tidak berlaku di sini — verifikasi dengan **membaca keluaran sungguhan** (kirim ke chat uji / jalankan perintahnya).

## Pesan bot (Telegram, chat)
- **Baris pertama = intinya** (apa yang terjadi / apa yang perlu dilakukan): "BBCA — sinyal beli", bukan salam atau judul umum.
  Notifikasi HP hanya menampilkan baris awal.
- **Satu templat per jenis pesan** (sinyal, ringkasan harian, error): urutan & label field selalu sama, supaya bisa dipindai cepat.
- Tebal hanya untuk nilai kunci (kode, harga, aksi); sisanya teks biasa. Pesan pendek (≈ ≤ 10 baris); detail panjang → link atau pesan terpisah.
- Angka & waktu lewat helper format yang sama dengan app (`konten.md`): `Rp 1.250.000`, `+2,35%`, jam dengan zona ("09.00 WIB").
  Kolom angka yang harus sejajar → blok `<pre>`/monospace; di luar itu jangan pakai tabel.
- Emoji mengikuti kartu arah desain; bila dipakai, hanya sebagai penanda status yang konsisten (mis. satu simbol untuk naik, satu untuk turun),
  bukan hiasan. Makna tetap tertulis dalam teks.
- `parse_mode: HTML` → escape `& < >` di semua isi dinamis; batas 4096 karakter (pecah dengan rapi, jangan potong di tengah tag).
  Matikan pratinjau link kecuali link-nya memang isi pesan.
- Error ke user: apa yang gagal + apa yang terjadi selanjutnya ("data IDX belum tersedia, dicoba lagi 15.30 WIB"), tanpa stack trace.

## CLI / terminal
- Baris pertama keluaran = status/hasil ("VPN aktif — Jepang, 42 ms"); detail di bawahnya, dengan label yang sejajar.
- Warna hanya bermakna (hijau ok, kuning peringatan, merah gagal) + kata yang sama; hormati `NO_COLOR` dan matikan warna bila keluaran bukan
  TTY (dipipe ke file). Di Windows pastikan UTF-8 sebelum memakai simbol/kotak; sediakan fallback ASCII.
- Error ke stderr: masalah + cara memperbaiki ("WireGuard belum terpasang — jalankan: winget install WireGuard.WireGuard"); exit code ≠ 0.
- Proses > ~1 detik → tampilkan sedang apa / progres; jangan diam.
- `--help` singkat dengan 2–3 contoh nyata; perintah berbahaya minta konfirmasi (atau `--yes`), sama seperti modal di web.
- Tabel: kolom rata (angka rata kanan), lebar mengikuti terminal, potong teks panjang dengan `…`.
