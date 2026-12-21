# Filosofi logo: simbol yang punya cerita

Dipakai saat membuat atau mengganti logo/simbol app, dan saat user bertanya "kenapa logonya begini?". Tiap opsi logo yang ditunjukkan ke
user **wajib datang bersama filosofinya**: dari mana bentuknya, dan apa kerja tiap bagiannya. Logo tanpa alasan yang bisa disebut belum selesai.

## Pilih jalur dulu

| Keadaan | Jalur |
|---|---|
| Font identitas punya huruf/tanda baca yang khas | **Glyph font** lewat `scripts/ikon.py` (`tata-letak.md` › Ikon organik) |
| Font identitas netral (Inter, Roboto, Geist, font sistem), atau nama/asal app punya cerita kuat | **Simbol dari cerita** (file ini) |

Ragu → buat satu contoh dari tiap jalur dan bandingkan di 16px.

## 1. Gali cerita sebelum menggambar

Isi yang ada saja, dari README, landing page, dan jawaban user. Jangan mengarang asal-usul.
- **Fungsi (selalu yang pertama):** app ini membantu melakukan apa? Orang yang melihat logonya harus bisa mengaitkannya dengan produk,
  bukan cuma dengan pembuat atau kotanya.
- **Nama:** arti katanya, bahasa asalnya, bunyi atau huruf pertamanya.
- **Tempat/asal:** alam, tumbuhan, bangunan, atau benda khas di sana. Bumbu saja; jangan jadi satu-satunya cerita.
- **Warisan:** apa dari logo lama yang sudah dikenali pengguna (bentuk, titik, warna)?

Arti kata dan fakta tempat/tumbuhan dicek lewat sumber, bukan ingatan. Yang belum pasti ditandai belum pasti.

## 2. Ubah cerita jadi bentuk

Buat 3 opsi yang **ceritanya berbeda**, bukan satu bentuk dengan tiga warna:
- **Penerus:** membawa ciri logo lama ke bentuk baru. Paling aman bagi pengguna lama.
- **Huruf bercerita:** huruf depan dengan satu bagian yang diganti cerita (lubang huruf, batang, ekor). Biasanya paling jelas di ukuran kecil.
- **Benda khas:** satu benda dari cerita, tanpa huruf. Paling berkarakter, paling berisiko generik.

Aturan bentuk:
- **Harmonis, bukan tempelan** (aturan user, wajib): satu bentuk utuh, atau dua bagian yang satu adegan tanpa tumpang tindih. Rinciannya di bawah.
- **Satu ide per logo.** Dua cerita dalam satu simbol → pilih satu.
- **Satu ciri pembeda** yang membuat bendanya tidak tertukar dengan ikon stok (mis. bercak di satu kelopak, bukan bunga simetris biasa).
- **Organik datang dari lengkung dan asimetri kecil**, bukan dari gradasi atau tekstur. Panjang/lebar elemen berulang dibedakan sedikit.
- **Mulai dari satu warna.** Bentuknya harus sudah selesai sebelum warna masuk.
- Grid boleh membantu; keputusan akhir dari mata (bagian lengkung/lancip sering perlu sedikit melewati garis).
- Gambar dengan path bersih (sedikit titik), bukan hasil trace.

### Harmonis, bukan tempelan

Logo boleh satu bentuk utuh atau **dua bagian yang harmonis**. Yang ditolak user: bagian yang tumpang tindih, atau terlihat seperti dua benda
ditempel jadi satu (pin + garis, pin + gagang cangkir, garpu + jalan). Aturan ini dilonggarkan user pada 2026-12-21: "klo harmonis ga papa,
klo tumpang tindih itu seolah kaya di tempel doang ya jangan".

**Pilihan pertama: satu garis atau satu siluet.** Makna kedua muncul dari bentuk yang sama. Paling aman, paling mudah diingat.

**Dua bagian boleh, kalau semua ini terpenuhi:**
- **Satu adegan.** Di dunia nyata keduanya memang bersama (kartu di laci, surat di amplop), dan hubungannya itulah idenya.
- **Tidak bertumpuk.** Tidak ada bagian yang menutupi, memotong, atau menyentuh bagian lain tanpa sengaja. Kalau terpisah, celahnya satu
  ukuran, jelas disengaja, dan ≥ 6% lebar simbol.
- **Satu bahasa bentuk.** Radius, tebal, ujung, dan jenis lubang sama. Jangan campur bidang padat dengan garis.
- **Satu susunan.** Sumbu tengah atau tepinya sejajar, dan proporsinya membuat satu siluet, bukan dua ikon berdampingan.
- **Paling banyak dua bagian dan dua warna.** Warna kedua hanya bila punya arti di filosofinya. Versi satu warna tetap terbaca.

| Ditolak | Diterima |
|---|---|
| Pin padat ditaruh di atas garis supaya jadi "&" | "&" satu garis yang lengkung atasnya menyempit seperti pin |
| Garpu yang gagangnya diganti jalan berkelok | Huruf w satu garis yang kedua lengkungnya terbaca mangkuk |
| Huruf di dalam wadah yang kakinya menabrak tepi atau garis hias | Kartu yang muncul dari laci: sumbu sama, lubang sama, celah satu ukuran |

Tes sebelum ditunjukkan; gagal satu saja → gambar ulang:
1. **Tes tabrak:** foto simbol ≥ 200px. Tidak ada tepi yang bersentuhan atau tertutup tanpa sengaja, termasuk di dalam wadah ikon app.
2. **Tes gunting:** kalau dipotong jadi dua, apakah idenya hilang? Hilang → harmonis. Dua-duanya tetap ikon biasa dan tidak ada yang hilang → tempelan.
3. **Tes satu nama:** disebut dengan satu frasa ("huruf w", "kartu di laci"), bukan daftar benda ("pin sama cangkir").
4. **Tes siluet:** diisi satu warna di 32px, masih terbaca sebagai satu simbol.
5. **Tes salah lihat:** tutup namanya, mirip apa? Mobil, mahkota, burger → gambar ulang.
6. **Tes jujur:** makna halus boleh dijelaskan sebagai "seperti", tapi jangan mengklaim semua orang langsung melihatnya.

Menghaluskan sambungan tidak menolong kalau idenya memang dua benda yang tidak berhubungan. Ganti idenya, bukan sudutnya.
Logo dua bagian yang ditawarkan → sebutkan bahwa ini dua bagian dan kenapa tetap harmonis, supaya user memilih dengan sadar.

**Wordmark:** hurufnya juga tidak saling menempel (serif tebal sering perlu `letter-spacing` positif), dan simbol huruf tidak dipasang di
sebelah nama yang diawali huruf yang sama ("K" + "Kliping" = dobel).

## 3. Tulis filosofinya

Satu kalimat inti, lalu 3–4 bagian (bagian = ruas dari satu bentuk, atau dua bagian yang harmonis beserta hubungannya). Tiap bagian menyebut **asal** dan **kerjanya**:

```
Inti    : <satu kalimat: apa yang terlihat dan apa artinya>
Bentuk  : <dari mana> → <apa yang dikerjakannya, mis. membentuk huruf A>
Detail  : <dari mana> → <apa yang dikerjakannya, mis. ciri pembeda>
Warna   : <asal warna> → <kenapa jumlahnya segini>
Risiko  : <kelemahan yang jujur, mis. detail hilang di 16px>
```

- **Alasan ditulis dari keputusan yang memang dibuat**, bukan dikarang sesudahnya. Bagian yang tidak punya alasan → sederhanakan atau hapus.
- Alasan praktis sah ("titik dipertahankan supaya pengguna lama mengenali"). Tidak semua hal harus simbolis.
- Hindari makna tempelan yang cocok untuk logo apa pun: "lingkaran melambangkan kesatuan", "biru berarti kepercayaan", "mencerminkan inovasi",
  golden ratio yang digambar belakangan.
- **Tes tukar:** ganti nama app di kalimat itu dengan app lain. Masih masuk akal? Berarti terlalu umum, tulis ulang.
- **Tes tutup:** tutup teksnya. Orang tidak harus menebak ceritanya, tapi bentuknya harus tetap jelas dan enak dilihat.

Contoh (app pencari tempat makan yang bisa dicapai jalan kaki):
> **Inti:** jalan yang mampir dan jadi huruf e. **Datang:** garisnya masuk dari kiri, seperti orang yang berjalan mencari tempat.
> **Mampir:** lalu berputar mengelilingi satu tempat, dan putaran itu membentuk e. **Lanjut:** ujungnya terbuka ke tempat berikutnya.
> **Warna:** satu, dari aksen app. **Risiko:** tanpa penjelasan, yang terbaca cuma huruf e.

Bukan begini:
> "Huruf a yang modern melambangkan inovasi dan semangat tanpa batas."

## 4. Tunjukkan dan uji

- Per opsi: ikon app besar, lockup di latar terang & gelap, 128/64/32/16px, tab browser terang & gelap, versi satu warna, lalu filosofinya
  dengan **tiap bagian disorot** di gambar simbolnya.
- Lihat sendiri dulu, terutama 16px diperbesar. Cek salah baca: apakah "a" terbaca "d", daun terbaca sayap, atau bentuknya punya asosiasi
  tidak pantas? Ada → gambar ulang sebelum ditunjukkan.
- Sebutkan opsi yang disarankan beserta alasannya, lalu biarkan user memilih.
- Lisensi font wordmark dan kemiripan merek (WIPO + PDKI) tetap wajib sebelum dipasang: `tata-letak.md` › Lisensi & kemiripan.
- Setelah user memilih, tawarkan menyimpan filosofinya sebagai catatan keputusan (skill **product-design** mode `keputusan`).

## Sumber

- Logo yang menggambarkan produknya terkait dengan kesan autentik & niat beli (Journal of Marketing Research, 2019; 597 logo):
  https://creativebloq.com/news/descriptive-logo-study
- Logo dengan sedikit elemen lebih mudah diingat (studi Branded in Memory): https://www.ionos.com/digitalguide/websites/web-design/what-does-a-good-logo-look-like-a-new-study.md
- Ikon app sederhana, tidak penuh detail (Apple HIG): https://developer.apple.com/design/human-interface-guidelines/app-icons
- Grid vs koreksi optik: https://inkbotdesign.com/designing-logos-grid-system/
