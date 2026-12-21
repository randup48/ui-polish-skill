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
- **Nama:** arti katanya, bahasa asalnya, bunyi atau huruf pertamanya.
- **Tempat/asal:** alam, tumbuhan, bangunan, atau benda khas di sana.
- **Fungsi:** app ini membantu melakukan apa? Benda apa yang mengerjakan hal serupa?
- **Warisan:** apa dari logo lama yang sudah dikenali pengguna (bentuk, titik, warna)?

Arti kata dan fakta tempat/tumbuhan dicek lewat sumber, bukan ingatan. Yang belum pasti ditandai belum pasti.

## 2. Ubah cerita jadi bentuk

Buat 3 opsi yang **ceritanya berbeda**, bukan satu bentuk dengan tiga warna:
- **Penerus:** membawa ciri logo lama ke bentuk baru. Paling aman bagi pengguna lama.
- **Huruf bercerita:** huruf depan dengan satu bagian yang diganti cerita (lubang huruf, batang, ekor). Biasanya paling jelas di ukuran kecil.
- **Benda khas:** satu benda dari cerita, tanpa huruf. Paling berkarakter, paling berisiko generik.

Aturan bentuk:
- **Satu ide per logo.** Dua cerita dalam satu simbol → pilih satu.
- **Satu ciri pembeda** yang membuat bendanya tidak tertukar dengan ikon stok (mis. bercak di satu kelopak, bukan bunga simetris biasa).
- **Organik datang dari lengkung dan asimetri kecil**, bukan dari gradasi atau tekstur. Panjang/lebar elemen berulang dibedakan sedikit.
- **Mulai dari satu warna.** Celah antarbagian harus cukup untuk memisahkan bentuk tanpa bantuan warna.
- Grid boleh membantu; keputusan akhir dari mata (bagian lengkung/lancip sering perlu sedikit melewati garis).
- Gambar dengan path bersih (sedikit titik), bukan hasil trace.

## 3. Tulis filosofinya

Satu kalimat inti, lalu 3–4 bagian. Tiap bagian menyebut **asal** dan **kerjanya**:

```
Inti    : <satu kalimat: apa yang terlihat dan apa artinya>
Bentuk  : <dari mana> → <apa yang dikerjakannya, mis. membentuk huruf A>
Detail  : <dari mana> → <apa yang dikerjakannya, mis. ciri pembeda>
Celah   : <kenapa ada jarak di sini>
Warna   : <asal warna> → <kenapa jumlahnya segini>
Risiko  : <kelemahan yang jujur, mis. detail hilang di 16px>
```

- **Alasan ditulis dari keputusan yang memang dibuat**, bukan dikarang sesudahnya. Bagian yang tidak punya alasan → sederhanakan atau hapus.
- Alasan praktis sah ("titik dipertahankan supaya pengguna lama mengenali"). Tidak semua hal harus simbolis.
- Hindari makna tempelan yang cocok untuk logo apa pun: "lingkaran melambangkan kesatuan", "biru berarti kepercayaan", "mencerminkan inovasi",
  golden ratio yang digambar belakangan.
- **Tes tukar:** ganti nama app di kalimat itu dengan app lain. Masih masuk akal? Berarti terlalu umum, tulis ulang.
- **Tes tutup:** tutup teksnya. Orang tidak harus menebak ceritanya, tapi bentuknya harus tetap jelas dan enak dilihat.

Contoh (browser dari kota di tepi rawa):
> **Inti:** satu huruf a, dengan rawa di dalamnya. **Riak air:** dasar lubang huruf bergelombang seperti muka air, jadi pembeda dari "a" biasa.
> **Mangkuk lebar:** nama kotanya mengandung kata "luas". **Warna:** hijau air rawa dan krem; simbolnya satu warna saja supaya bisa dipakai
> di mana pun. **Risiko:** daya beda bertumpu pada riak, jadi jangan diperhalus.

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
