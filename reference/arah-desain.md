# Arah desain per app

Tujuan: setiap app user terasa sesuai tujuannya sendiri. Tabel di bawah adalah **titik awal**, bukan cetakan —
gabungkan dan sesuaikan dengan app nyata, lalu tuangkan ke kartu arah desain.

## Kartu arah desain (isi untuk tiap app)

```
App        : <nama> — <satu kalimat tujuan>
Prinsip    : <satu kalimat: apa yang harus terasa paling mudah, mis. "Menyimpan tanpa usaha, menemukan lagi terasa menyenangkan">
Tugas utama: <3–5 tugas + target langkah (lihat alur.md)>
Pengguna   : <siapa> · <situasi pakai: di meja kerja / di HP sambil jalan / malam hari / sekilas lihat>
Rasa       : <2–3 kata, mis. "tenang, rapi, personal">
Kepadatan  : padat | sedang | lega
Warna      : netral <hangat/dingin/netral> + aksen <warna & dipakai untuk apa> + warna status bila perlu
Tipografi  : <display + UI> · skala <mis. 12/14/17/22> · berat dipakai <mis. 400/600> · alasan dari konsep app (skill identitas-brand, mode font)
Bentuk     : radius <kecil 4–6 / sedang 8–12 / besar 14–20> · garis vs bayangan
Ekspresi   : <tenang / santai / ekspresif> (lihat ekspresif.md) · satu detail khas: <mis. poster 9:16, sudut −4°, taplak kotak-kotak>
Latar      : <rata / atmosfer + tekstur / + motif dari konsep app>
Gerak      : <minimal / halus / ekspresif> (lihat gerak.md) · durasi <ms>
Terang/gelap: <default apa dan kenapa (situasi pakai)> · latar gelap = shade gelap dari hue aksen (lihat warna.md)
Emoji      : <tidak / ya untuk apa — kategori, reaksi, empty state> (sesuai tujuan app)
Sumber variasi: <apa yang membuat layar tidak monoton: foto konten, warna kategori, grafik, tipografi besar, dll.>
Hindari    : <hal yang tidak cocok untuk app ini>
```

## Titik awal per jenis app

| Jenis app | Rasa | Kepadatan | Warna | Tipografi | Bentuk & gerak | Sumber variasi |
|---|---|---|---|---|---|---|
| **Tool pribadi / produktivitas** (pengelola link, catatan, todo) | tenang, rapi, personal | sedang | netral berona + 1 aksen hangat | sans humanis, 14px isi | radius sedang, bayangan tipis, gerak halus | konten pengguna (preview, warna folder) |
| **Dashboard data / trading / monitoring** (portofolio, analitik, bot trading) | presisi, terpercaya, cepat dibaca | padat | netral dingin; gelap berona aksen kalem (chroma rendah); hijau-merah HANYA untuk naik/turun & status | sans dengan angka tabular, 13px, angka besar untuk metrik kunci saja | radius kecil, garis tipis > bayangan, gerak minimal; update angka tanpa kedip berlebihan | grafik, perubahan nilai, status |
| **Utilitas sistem / CLI-ish** (disk analyzer, VPN, transfer file) | jujur, teknis, tidak menggurui | sedang–padat | netral + aksen fungsional (status ok/peringatan/error) | sans + mono hanya untuk path/ukuran/kode | radius kecil–sedang, progress jelas, gerak hanya untuk progres | visualisasi ukuran/progres, ikon tipe file |
| **Konten / bacaan / dokumentasi** | tenang, fokus, nyaman lama | lega | latar hangat lembut, teks gelap pekat, aksen untuk tautan | serif atau sans enak baca, 16–18px, line-height 1.6+, 65ch | radius kecil, nyaris tanpa bayangan, gerak minimal | tipografi (judul besar), gambar ilustratif dari konten |
| **Galeri / kreatif / media** (pencari gambar, portofolio visual) | konten di depan, UI mundur | sedang | UI mundur (sering gelap, berona aksen dengan chroma paling rendah) agar gambar menonjol; aksen tipis | sans netral, kecil | chrome UI minimal, transisi lembut saat buka gambar | gambar itu sendiri |
| **Konsumen / hiburan / komunitas** | hangat, hidup, ramah | sedang–lega | boleh 2 warna brand + netral, lebih saturasi | sans bulat/berkarakter, ukuran lebih besar | radius besar, gerak ekspresif tapi fungsional (konfirmasi aksi), ≤250 ms | foto, avatar, warna brand |
| **Finansial / admin / formulir resmi** | serius, jelas, aman | sedang | netral + aksen biru/hijau tua; merah hanya untuk bahaya | sans netral, label jelas | radius kecil–sedang, validasi jelas, konfirmasi untuk aksi berisiko | tabel rapi, status, ringkasan |
| **Landing / marketing** | berani, satu pesan | lega | boleh lebih berani sesuai brand | display font untuk judul | gerak satu momen utama, bukan semua elemen | tipografi besar, visual produk |

## Cara memakai

1. Tentukan jenis terdekat (bisa gabungan, mis. "tool pribadi + galeri").
2. Turunkan ke kartu: pilih nilai konkret (warna hex, font, skala, radius, durasi) — jangan biarkan "tergantung".
3. Cek situasi pakai untuk terang/gelap: trading malam / media → gelap; bacaan & kerja siang → terang; sediakan keduanya bila app dipakai lama.
   Palet gelap diturunkan dari hue aksen ([warna.md](warna.md)) — itu juga yang membuat versi gelap tiap app tetap berbeda.
   Emoji: putuskan dari jenis app (santai/hiburan/komunitas boleh; finansial/trading/admin tidak).
4. Pastikan **berbeda** dari app user lain bila tujuannya beda: aksen, font, atau bentuk minimal satu harus berbeda jelas.
   **Hindari kombinasi default "AI slop"** kecuali ada alasan dari tujuan app: aksen indigo/ungu (atau gradien ungu-biru) + Inter + kartu putih
   rounded generik + ikon stok di kotak warna sebagai logo. Turunkan aksen & font dari konsep app (mis. "tempat menyimpan" → kayu → terakota + sage),
   lalu tunjukkan **2–3 arah palet di halaman perbandingan** (mock app asli: sidebar, tombol, kartu, item aktif, terang & gelap, kontras dicek)
   sebelum memasang — jangan memilih sendiri.
   Pilihan dikirim sebagai **screenshot mock layar asli** (desktop + HP, `SendUserFile` kalau user memantau dari perangkat lain), bukan cuma deskripsi.
   **Merevisi arah yang sudah dipilih**: kalau user suka satu arah tapi tidak suka sebagiannya ("pakai yang 3 tapi font & warnanya aneh"),
   pertahankan semua yang membawa konsep (struktur, tata letak, metafora) dan ganti **hanya** bagian yang ditolak. Jangan diam-diam
   mengganti struktur ikut berubah — itu yang membuat kesan yang disukai hilang (lihat `ekspresif.md` → *Metafora benda nyata*).
   Situasi pakai menentukan terang/gelap: app yang dibuka siang di jalan (cari tempat makan, peta) → terang; latar gelap + emas terasa
   "restoran mahal", bukan app sehari-hari.
5. Aturan tetap (aksesibilitas, kecepatan, tanpa overengineering, tata letak) tetap berlaku untuk semua jenis.
6. Kartu yang sudah disetujui disimpan di repo app (`docs/design.md`), supaya sesi berikutnya langsung memakainya di Langkah 0.

## Contoh kartu: pengelola link (fiktif)
```
App        : pengelola link — simpan & temukan lagi link sebagai galeri kartu preview
Prinsip    : menyimpan tanpa usaha, menemukan lagi terasa menyenangkan
Tugas utama: simpan link (1 langkah: tempel) · temukan link lama (2: buka cari lalu ketik) · rapikan ke folder (seret) · buka lagi (1 klik)
Pengguna   : user sendiri · di laptop, sering, sekilas
Rasa       : tenang, rapi, personal
Kepadatan  : sedang
Warna      : latar #F7F7F4 + kartu putih + aksen terakota #B4532A (teks #A04824) + sage hangat #A4A98F untuk folder;
             teks sekunder #656973 (AA); bahaya digeser ke crimson #C62F3E supaya tidak tertukar dengan aksen;
             gelap = hangat hampir netral #13100F, aksen #E08A64, isian tombol tetap #B4532A + tulisan putih
Tipografi  : Geist untuk semua teks (wordmark juga) · 13/14/17/22 · 400/500/600
Bentuk     : radius kartu 12 · tombol/input 8 · kontrol 40px · garis #E8E8E3 + bayangan halus saat hover · gerak 150–220 ms
Logo       : simbol kotak penyimpan dengan potongan pita bookmark (polos di app, kotak terakota hanya favicon) + wordmark nama app;
             lockup simbol 1.2× tinggi ascender, jarak = tinggi huruf x, sejajar kolom ikon menu, setinggi topbar
Terang/gelap: keduanya, ikut pilihan user
Sumber variasi: gambar preview link, favicon, warna folder, tag
Emoji      : tidak — app tenang & rapi, pakai ikon SVG
Hindari    : hiasan, statistik, efek tilt/glare
```
