# Dasar keputusan

Dari mana aturan di skill ini berasal, seberapa kuat buktinya, dan di mana batasnya. Saat menjelaskan keputusan ke user, sebut tingkatnya:
"standar bilang", "riset menunjukkan", atau "ini pendapat saya".

| Tingkat | Artinya | Sikap |
|---|---|---|
| **A** | standar atau dokumentasi resmi alatnya | ikuti; menyimpang butuh alasan tertulis |
| **B** | riset atau pengujian pengguna yang diterbitkan | ikuti kalau konteksnya mirip |
| **C** | panduan ahli atau sistem desain besar | bawaan yang baik, boleh kalah oleh kebutuhan app |
| **D** | pendapat atau pengalaman, **tanpa sumber** | tawarkan sebagai pilihan, jangan disebut aturan |

Sumber bertanda ✓ dicek 2026-12-23 lewat hasil pencarian (kutipan atau ringkasan halamannya, bukan seluruh isi). Tanpa ✓ = dari versi sebelumnya atau pengetahuan umum, belum dibuka ulang.

## Aturan yang punya dasar

| Aturan | Sumber | Tingkat | Batas / yang membantah |
|---|---|---|---|
| Kontras teks ≥ 4.5:1, teks besar ≥ 3:1 | [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | A | lolos kontras ≠ hierarki jelas |
| Ikon/penanda kontrol ≥ 3:1 | [WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) ✓ | A | bingkai tombol sendiri tidak wajib |
| Target ≥ 24px, idealnya 44px | [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) ✓ · [2.5.5](https://w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) ✓ | A | 24 = AA (ada pengecualian jarak), 44 = AAA |
| Semua fungsi bisa lewat keyboard, termasuk lihat-password | [GOV.UK: show password](https://technology.blog.gov.uk/2021/04/19/simple-things-are-complicated-making-a-show-password-option/) ✓ · [WCAG 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) | A |  |
| Toast yang memuat aksi butuh jalan lain | [WCAG 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) ✓ | A | para ahli berbeda pendapat untuk toast yang murni informasi; yang murni informasi umumnya dianggap aman bila hasilnya bisa ditemukan di tempat lain |
| `title` bukan tempat info penting | [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/title) ✓ | A |  |
| Tombol harus punya tanda bisa ditekan | [NN/g: flat UI](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/) ✓ | B | 22% lebih lama; diuji di desktop, 9 situs |
| Ikon ditemani tulisan | [NN/g: icon usability](https://www.nngroup.com/articles/icon-usability/) ✓ | B | hanya rumah, cetak, dan cari yang hampir dikenal semua orang, dan itu pun lebih aman bertulisan; artikelnya tidak memberi pengecualian untuk toolbar |
| Skeleton/spinner hanya > 1 detik, progres > 10 detik | [NN/g: skeleton screens](https://nngroup.com/articles/skeleton-screens/) ✓ · [Workday Canvas](https://canvas.workday.com/v9/patterns/loading) ✓ | C | hasil studi soal "terasa lebih cepat" saling bertentangan |
| Batas 0,1 / 1 / 10 detik | [NN/g: response times](https://www.nngroup.com/articles/response-times-3-important-limits/) | B | patokan lama, pakai sebagai rentang |
| Animasi 100–500 ms, umpan balik kecil ± 100 ms, umumnya ease-out | [NN/g: animation duration](https://nngroup.com/articles/animation-duration) ✓ | C | batas 400 ms di `gerak.md` lebih ketat dan itu pilihan kami |
| Validasi saat field ditinggal, error hilang begitu benar | [Baymard: inline validation](https://baymard.com/blog/inline-form-validation) ✓ | B | form pendek boleh saat submit saja |
| Tandai wajib **atau** opsional, konsisten | [NN/g](https://nngroup.com/articles/required-fields) ✓ · [UK Parliament](https://designsystem.parliament.uk/how-tos/designing-forms/) ✓ | C | dua sumber ini berlawanan; pilih satu bersama user |
| Konfirmasi hanya untuk akibat berat; sisanya Urungkan | [NN/g: confirmation dialog](https://www.nngroup.com/articles/confirmation-dialog/) ✓ · [Microsoft](https://learn.microsoft.com/en-ie/Windows/Win32/uxguide/mess-confirm) ✓ | C |  |
| Baris bacaan 50–75 karakter, maks 80 | [Baymard](https://baymard.com/blog/line-length-readability) ✓ · [WCAG 1.4.8](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation) ✓ | B | 80 = AAA; di HP wajar lebih pendek |
| Jumlah klik bukan ukuran navigasi | [NN/g: 3-click rule](https://www.nngroup.com/articles/3-click-rule/) ✓ | B |  |
| Hierarki lewat ukuran, kontras, pengelompokan; tes sipit | [NN/g: visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) | C | menyebut alatnya, bukan angka ambang kami |
| Tabel kerja: 25 baris, pilihan 10/25/50/100 | [Elastic](https://eui.elastic.co/docs/patterns/tables/table-pagination/) ✓✓ · [Penn Libraries](https://designsystem.library.upenn.edu/patterns/results-per-page/) ✓ | C | [Visa](https://design.visa.com/components/pagination/usage/) ✓ menyarankan 10–20 |
| Daftar jelajah: 50–150 di desktop, 15–30 di HP | [Baymard](https://baymard.com/blog/number-of-items-loaded-by-default) ✓✓ | B | diuji di toko online, jangan dipakai untuk tabel kerja |
| Gulir otomatis dihindari untuk mencari dan data kerja | [MoJ](https://design-patterns.service.justice.gov.uk/components/pagination) ✓✓ · [NHS](https://service-manual.nhs.uk/design-system/components/pagination) ✓ · [Komisi Eropa](https://ec.europa.eu/component-library/ec/components/navigation/pagination/usage/) ✓ | C | [ICDS](https://design.sis.gov.uk/components/pagination) ✓ membolehkan untuk menjelajah; Visa tidak menyarankan nomor halaman di HP |
| Satu halaman → tanpa kontrol halaman | [GOV.UK](https://design-system.service.gov.uk/components/pagination) ✓ | C |  |
| Back mengembalikan posisi di daftar | [Baymard](https://baymard.com/blog/return-same-place) ✓ | B | toko online |
| Urutan harus unik, `OFFSET` besar tidak efisien | [PostgreSQL](https://www.postgresql.org/docs/current/queries-limit.html) ✓ | A |  |
| Keyset untuk tabel besar, tanpa nomor halaman | [GitLab](https://docs.gitlab.com/development/database/pagination_guidelines/) ✓ | C | offset tetap wajar untuk data kecil |
| Item baru ditawarkan, tidak menggeser daftar | [Chromatic](https://www.chromatic.com/blog/design-for-realtime/) ✓✓ | C |  |
| Data lama tetap tampil + waktu pembaruan terakhir | [Cloudscape](https://cloudscape.design/patterns/general/loading-and-refreshing/) ✓✓ | C |  |
| Isi yang terus berubah sendiri bisa dijeda | [WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) ✓✓ | A | kecuali memang bagian penting dari kegiatannya |
| Coba lagi memakai kunci idempotensi yang sama | [Stripe](https://docs.stripe.com/error-low-level) ✓ | C | kunci baru bisa menjalankan operasi kedua |

Baris tentang daftar dan data dicek 2026-12-27: ✓ lewat hasil pencarian, ✓✓ lewat ringkasan halamannya.

## Tingkat D: belum punya sumber

- Cuplikan 5 item, jeda pembaruan 2 detik dan 10–30 detik di `daftar-data.md`.

- Semua ambang `hierarki.js` (1,3×, 0,85×, 45%, 75%, maks 4 hal per item) dan rasio di tabel lima peran: disetel dari satu app nyata dan halaman uji.
- Angka palet: L/C mode gelap, porsi aksen, chroma latar 0.005–0.008. Yang punya dasar hanya hasil kontrasnya.
- Skala z-index, radius konsentris, kolom kanan, proporsi lockup, squash 12%, stagger 20–40 ms, `scale(.97)`.
- Enter pindah ke field berikutnya: pilihan skill ini, berbeda dari bawaan browser. Tanyakan dulu ke user.
- Ikon toolbar tanpa tulisan untuk menghemat tempat: kebiasaan umum, tidak didukung artikel NN/g yang kami pakai.
- Durasi toast (5 s, 8 s) dan jeda debounce 250 ms.
- Bahwa keluar 20% lebih singkat dan memakai ease-in: lazim di panduan gerak, belum dicek ke riset.

## Koreksi

| Tanggal | Dulu | Sekarang | Kenapa |
|---|---|---|---|
| 2026-12-23 | "Sering dipakai maksimal 2 klik" | kejelasan tiap langkah | aturan jumlah klik tidak didukung studi terbitan (NN/g) |
| 2026-12-23 | Miller 5–9 untuk membatasi menu | hanya untuk hal yang harus **diingat** | Laws of UX sendiri melarang pemakaian itu |
| 2026-12-23 | Skeleton mulai 300 ms, jeda 200 ms | hanya > ± 1 detik | kedipan di bawah 1 detik mengganggu (NN/g) |
| 2026-12-23 | Lihat-password boleh `tabindex="-1"` | selalu bisa dicapai Tab | melanggar WCAG 2.1.1 |
| 2026-12-23 | Toast Urungkan 5–8 s tanpa syarat | ≥ 8 s + wajib jalan lain | WCAG 2.2.1 |
| 2026-12-23 | Teks lengkap cukup di `title` | harus bisa dibuka tanpa hover | tidak muncul di HP dan keyboard (MDN) |
| 2026-12-23 | "Tandai yang lebih sedikit" sebagai aturan | dua cara, pilih satu | sumbernya bertentangan |
| 2026-12-23 | Bingkai aksi sekunder dihapus | ditipiskan | NN/g flat UI + temuan user |
| 2026-12-24 | Ikon umum (cari, tutup) "lebih aman tanpa tulisan"; ikon toolbar boleh polos | tulisan tetap disarankan; tanpa tulisan = keputusan yang ditanyakan | salah kutip: NN/g mengatakan sebaliknya |
| 2026-12-27 | "> ~500 baris → paging" | jumlah menurut tujuan daftar | angkanya tidak punya sumber, dan jauh di atas panduan yang ada |

## Menambah atau mengubah aturan
1. Cari sumbernya dulu, termasuk yang **membantah**. Buka halamannya, jangan mengandalkan ingatan atau ringkasan orang.
2. Tulis barisnya di sini: aturan, sumber, tingkat, batas. Tidak ketemu → tingkat D, dan katakan begitu.
3. Sumber saling bertentangan → tulis keduanya, pilih bersama user.
4. Aturan yang terbukti salah **dihapus atau dikoreksi**, lalu dicatat di *Koreksi*.
