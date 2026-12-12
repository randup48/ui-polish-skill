# Arah desain per app

Tujuan: setiap app user terasa sesuai tujuannya sendiri. Tabel di bawah adalah **titik awal**, bukan cetakan —
gabungkan dan sesuaikan dengan app nyata, lalu tuangkan ke kartu arah desain.

## Kartu arah desain (isi untuk tiap app)

```
App        : <nama> — <satu kalimat tujuan>
Pengguna   : <siapa> · <situasi pakai: di meja kerja / di HP sambil jalan / malam hari / sekilas lihat>
Rasa       : <2–3 kata, mis. "tenang, rapi, personal">
Kepadatan  : padat | sedang | lega
Warna      : netral <hangat/dingin/netral> + aksen <warna & dipakai untuk apa> + warna status bila perlu
Tipografi  : <font> · skala <mis. 12/14/17/22> · berat dipakai <mis. 400/600>
Bentuk     : radius <kecil 4–6 / sedang 8–12 / besar 14–20> · garis vs bayangan
Gerak      : <minimal / halus / ekspresif-fungsional> · durasi <ms>
Terang/gelap: <default apa dan kenapa (situasi pakai)> · latar gelap = shade gelap dari hue aksen (lihat tema-gelap.md)
Emoji      : <tidak / ya untuk apa — kategori, reaksi, empty state> (sesuai tujuan app)
Sumber variasi: <apa yang membuat layar tidak monoton: foto konten, warna kategori, grafik, tipografi besar, dll.>
Hindari    : <hal yang tidak cocok untuk app ini>
```

## Titik awal per jenis app

| Jenis app | Rasa | Kepadatan | Warna | Tipografi | Bentuk & gerak | Sumber variasi |
|---|---|---|---|---|---|---|
| **Tool pribadi / produktivitas** (pengelola link, catatan, todo) | tenang, rapi, personal | sedang | netral berona + 1 aksen hangat | sans humanis, 14px isi | radius sedang, bayangan tipis, gerak halus 120–180 ms | konten pengguna (preview, warna folder) |
| **Dashboard data / trading / monitoring** (mis. bot saham) | presisi, terpercaya, cepat dibaca | padat | netral dingin; gelap berona aksen kalem (chroma rendah); hijau-merah HANYA untuk naik/turun & status | sans dengan angka tabular, 13px, angka besar untuk metrik kunci saja | radius kecil, garis tipis > bayangan, gerak minimal; update angka tanpa kedip berlebihan | grafik, perubahan nilai, status |
| **Utilitas sistem / CLI-ish** (disk analyzer, VPN, transfer file) | jujur, teknis, tidak menggurui | sedang–padat | netral + aksen fungsional (status ok/peringatan/error) | sans + mono hanya untuk path/ukuran/kode | radius kecil–sedang, progress jelas, gerak hanya untuk progres | visualisasi ukuran/progres, ikon tipe file |
| **Konten / bacaan / dokumentasi** | tenang, fokus, nyaman lama | lega | latar hangat lembut, teks gelap pekat, aksen untuk tautan | serif atau sans enak baca, 16–18px, line-height 1.6+, 65ch | radius kecil, nyaris tanpa bayangan, gerak minimal | tipografi (judul besar), gambar ilustratif dari konten |
| **Galeri / kreatif / media** (pencari sumber gambar) | konten di depan, UI mundur | sedang | UI mundur (sering gelap, berona aksen dengan chroma paling rendah) agar gambar menonjol; aksen tipis | sans netral, kecil | chrome UI minimal, transisi lembut saat buka gambar | gambar itu sendiri |
| **Konsumen / hiburan / komunitas** | hangat, hidup, ramah | sedang–lega | boleh 2 warna brand + netral, lebih saturasi | sans bulat/berkarakter, ukuran lebih besar | radius besar, gerak ekspresif tapi fungsional (konfirmasi aksi), ≤250 ms | foto, avatar, warna brand |
| **Finansial / admin / formulir resmi** | serius, jelas, aman | sedang | netral + aksen biru/hijau tua; merah hanya untuk bahaya | sans netral, label jelas | radius kecil–sedang, validasi jelas, konfirmasi untuk aksi berisiko | tabel rapi, status, ringkasan |
| **Landing / marketing** | berani, satu pesan | lega | boleh lebih berani sesuai brand | display font untuk judul | gerak satu momen utama, bukan semua elemen | tipografi besar, visual produk |

## Cara memakai

1. Tentukan jenis terdekat (bisa gabungan, mis. "tool pribadi + galeri").
2. Turunkan ke kartu: pilih nilai konkret (warna hex, font, skala, radius, durasi) — jangan biarkan "tergantung".
3. Cek situasi pakai untuk terang/gelap: trading malam / media → gelap; bacaan & kerja siang → terang; sediakan keduanya bila app dipakai lama.
   Palet gelap diturunkan dari hue aksen ([tema-gelap.md](tema-gelap.md)) — itu juga yang membuat versi gelap tiap app tetap berbeda.
   Emoji: putuskan dari jenis app (santai/hiburan/komunitas boleh; finansial/trading/admin tidak).
4. Pastikan **berbeda** dari app user lain bila tujuannya beda: aksen, font, atau bentuk minimal satu harus berbeda jelas.
5. Aturan tetap (aksesibilitas, kecepatan, tanpa overengineering, tata letak) tetap berlaku untuk semua jenis.

## Contoh: Laci (pengelola link)
```
App        : Laci — simpan & temukan lagi link sebagai galeri kartu preview
Pengguna   : user sendiri · di laptop, sering, sekilas
Rasa       : tenang, rapi, personal
Kepadatan  : sedang
Warna      : netral hangat #f7f6f3 + aksen oranye logo untuk aksi utama & status aktif; gelap = shade gelap oranye
             (mis. oklch(0.18 0.02 60) ≈ #180f09 — sekarang masih #161514 netral, perlu disesuaikan)
Tipografi  : Plus Jakarta Sans · 12/14/17/22 · 400/500/600/700
Bentuk     : radius 10–14 · garis tipis + bayangan halus saat hover · gerak 150–200 ms
Terang/gelap: keduanya, ikut pilihan user
Sumber variasi: gambar preview link, favicon, warna folder, tag
Emoji      : tidak — app tenang & rapi, pakai ikon SVG
Hindari    : hiasan, statistik, efek tilt/glare
```
