# Konten: format, bahasa, meta, ikon & emoji, tabel, tes konten ekstrem

## Format angka, tanggal, mata uang & bahasa

Satu helper format untuk seluruh app (mis. `lib/format`), locale default **`id-ID`** — jangan `toFixed`/gabung string sendiri di tiap komponen.

| Data | Cara | Hasil |
|---|---|---|
| Angka | `Intl.NumberFormat('id-ID')` | 1.250.000 · 12,5 |
| Rupiah | `{ style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }` | Rp 1.250.000 |
| Persen berubah | `{ style: 'percent', minimumFractionDigits: 2, signDisplay: 'exceptZero' }` | +2,35% · -1,20% |
| Angka ringkas (kartu/grafik) | `{ notation: 'compact' }` | 1,2 jt · 3,4 M · 1,1 T |
| Tanggal | `Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })` | 12 Des 2026 |
| Jam | `{ hour: '2-digit', minute: '2-digit' }` (24 jam) | 14.30 |
| Relatif | `Intl.RelativeTimeFormat('id-ID', { numeric: 'auto' })` untuk < 7 hari, lewat itu tanggal | 3 menit yang lalu · kemarin |
| Ukuran file | satu desimal, satuan konsisten se-app | 1,5 GB |

- Angka ringkas & waktu relatif selalu punya nilai lengkap yang bisa dibuka tanpa hover (mis. di halaman detail), plus `<time datetime="…">`; `title` hanya tambahan.
- Zona waktu: tampilkan waktu lokal user; data yang terikat zona tertentu (jam bursa, jadwal) sebut zonanya ("09.00 WIB").
- Di tabel/kolom angka: `tabular-nums`, rata kanan, jumlah desimal sama dalam satu kolom. Kode/ID/token: `font-variant-numeric: slashed-zero`.
- **Bahasa:** satu bahasa UI per app. Istilah teknis yang lazim (login, link, upload) boleh asal konsisten — **satu istilah untuk satu konsep**
  di seluruh app (jangan "Hapus" di satu tempat, "Delete" di tempat lain; "Folder" vs "Map"). App besar → daftar istilah singkat di kartu arah desain.
- **Urgensi ditulis, bukan cuma merah:** status/tenggat/error menyebut tingkatnya dengan kata ("Jatuh tempo besok", "Gagal", "Peringatan")
  + ikon; warna hanya penguat.
- **Microcopy:** tombol = kata kerja ("Simpan perubahan"); kapitalisasi kalimat biasa, bukan Title Case semua; tanpa titik di label/tombol;
  sapaan konsisten (kamu / Anda) sesuai nada app.

## Meta & pratinjau link
- Tiap halaman: `<html lang>`, `<title>` unik, `meta description`, favicon (SVG + PNG 32px) + `apple-touch-icon` 180px, `theme-color`
  (terang & gelap lewat `media`).
- Pratinjau saat link dibagikan: `og:title`, `og:description`, `og:image` (1200×630, URL absolut, teks terbaca di thumbnail kecil, warna & font
  app — bukan screenshot mentah), `og:url`, `twitter:card=summary_large_image`. App privat/login cukup satu kartu brand umum.
- Verifikasi di `<head>` hasil build; `og:image` bisa diakses (200) dan ukurannya benar.
- **Aksen/brand diganti → aset di luar CSS ikut diganti.** Warna aksen tidak hanya tinggal di token: cek juga `favicon.svg`/`.ico`,
  `apple-touch-icon.png`, ikon PWA di `manifest` (`theme_color`, `background_color`, `icons`), `<meta name="theme-color">`, `og:image`,
  dan logo/ilustrasi SVG berwarna. Cari nilai lama di seluruh repo (`rg -i '<hex lama>'`, termasuk `public/`) sampai kosong; aset PNG
  dibuat ulang dari SVG-nya. (Pola yang sering terjadi: aksen sudah pindah, favicon/ikon Home Screen masih warna lama berminggu-minggu tanpa ketahuan.)
- **Arah desain diganti → bentuk ikon ikut diganti, bukan hanya warnanya.** Favicon yang cuma diwarnai ulang tetap membawa arah lama
  (kasus nyata: arah "bistro klasik" serif + taplak, tapi favicon masih ikon garis cangkir dari arah sebelumnya, hanya diganti merah).
  Simbol diturunkan dari identitas baru: glyph wordmark (diubah jadi path — font web tidak dimuat di favicon), motif, atau benda dari konsep.
  Tawarkan 2–3 opsi di tab browser 16px terang/gelap + ikon Home Screen sebelum memasang (`tata-letak.md` › Logo).
  `apple-touch-icon` 180px tanpa sudut membulat (iOS memotong sendiri) dan tanpa transparansi.

## Ikon & emoji

- **Satu set ikon per app** (Lucide, Tabler, Phosphor, atau ikon sendiri) — jangan campur set. Ukuran dari skala (16 di baris/tombol kecil,
  20 di toolbar/nav), ketebalan garis sama dan **sesuai berat teks di sebelahnya** (teks 400 → stroke ~1.5px di 16px, teks 600–700 → ~2px), warna `currentColor`, jarak ikon–teks tetap (6–8px).
- Ikon tanpa teks hanya untuk aksi yang umum dikenali (hapus, edit, tutup, cari, menu); selain itu ikon + label atau label saja.
  Ikon-only wajib `aria-label` + tooltip.
- **Emoji boleh kalau sesuai tujuan app** — putuskan di kartu arah desain (baris *Emoji*).
  - Cocok: app pribadi/santai, hiburan, komunitas, kebiasaan/jurnal, edukasi — sebagai penanda kategori, reaksi, empty state, toast yang ramah.
  - Tidak cocok: finansial/trading, admin, monitoring, alat kerja formal → ikon SVG.
  - Kalau dipakai: satu peran yang konsisten (bukan ditabur di mana-mana), bukan satu-satunya penanda makna, ukuran selaras teks,
    `aria-hidden="true"` bila dekoratif atau `role="img"` + `aria-label` bila bermakna. Tampilannya beda per OS — cek di Windows & HP.

## Tabel & daftar data

- Teks rata kiri, angka rata kanan + `tabular-nums`, status/ikon di tengah; header sejajar dengan isinya.
- Tabel lebih tinggi dari layar → header lengket (`position: sticky; top: 0`); tabel melebar → kolom pertama juga lengket.
- Urutkan: header bisa diklik, penanda arah hanya di kolom aktif, `aria-sort`; urutan & filter disimpan di URL.
- Tinggi baris seragam sesuai kepadatan (32–36px padat, 44–52px lega), hover baris jelas; zebra hanya untuk tabel yang sangat lebar.
- Kolom teks utama fleksibel + ellipsis; kolom angka/tanggal lebar tetap secukupnya, tidak wrap.
- Aksi per baris di kolom kanan (lihat aturan kolom kanan); aksi massal muncul di bar saat ada baris dipilih.
- **HP:** ≤ 4 kolom penting tetap tabel; lebih dari itu → kartu per baris (label + nilai), atau scroll horizontal **di dalam kontainer tabel**
  (bukan halaman) dengan kolom pertama lengket + bayangan tepi sebagai tanda bisa digeser.
- Jumlah baris per halaman, paging, "Muat lagi", dan data yang berubah sendiri → [daftar-data.md](daftar-data.md).

## Tes konten ekstrem

Sebelum menyatakan layar selesai, simulasikan (lewat `js` di `shot.mjs` atau data dev — **jangan mengubah data asli user**):
- **Teks panjang:** judul 200 karakter, kata tanpa spasi (URL, `aaaaaaaa…`), email panjang → `overflow-wrap: anywhere`, `min-width: 0` pada
  anak flex/grid, ellipsis + jalan untuk melihat teks lengkapnya.
- **Kosong / pendek:** nama 1 huruf, field opsional kosong → tidak ada "undefined", "null", "NaN", "Invalid Date", atau label tanpa nilai.
- **Jumlah:** 0 item (empty state), 1 item, tepat di batas halaman, 1.000+ item (paging/virtualisasi, tidak lag), angka sangat besar
  (Rp 1.000.000.000.000), negatif, desimal panjang.
- **Media:** gambar gagal dimuat (fallback warna/ikon, rasio tetap), gambar sangat tinggi/lebar, tanpa gambar.
- **Karakter:** emoji & aksara non-Latin di nama/judul tidak merusak tinggi baris.
- **Lebar & zoom:** 320px (HP kecil) dan zoom browser 200% tetap bisa dipakai.
- **Lambat & gagal:** throttle jaringan (CDP `Network.emulateNetworkConditions` atau DevTools "Slow 3G") → skeleton, error, dan "Coba lagi"
  muncul benar; mode offline.

## Grafik & visualisasi data
Untuk grafik, chart, sparkline, KPI tile, atau dashboard: pakai skill **`dataviz`** (warna kategori, sumbu, tooltip, aksesibilitas grafik) —
jangan menulis aturan grafik sendiri di sini. Dari skill ini cukup pastikan: warna grafik diambil dari token app (termasuk versi mode gelap),
angka di tooltip/label memakai helper format `id-ID`, dan grafik ikut aturan responsif & tumpang tindih.
