# Form: fokus, keyboard & validasi

## Urutan fokus & keyboard di form
Contoh patokan — login: username → (Tab / Enter "Next" di HP) → password → (Tab / Enter "Go") → submit. Berlaku untuk semua form & dialog.
- **Urutan Tab = urutan visual = urutan kerja**: field pertama → field berikutnya → tombol submit → baru aksi sekunder. Urutan DOM mengikuti
  tampilan; jangan `tabindex` positif, jangan membalik urutan lewat CSS (`order`, `flex-direction: *-reverse`, posisi grid) tanpa membalik DOM-nya.
- **Elemen sekunder tidak menyela field → submit.** Link "Lupa password?" dan "Daftar" diletakkan setelah submit di DOM (boleh
  tetap tampil di dekat field). Checkbox yang merupakan isian ("Ingat saya") boleh sebelum submit. Tombol lihat-password **tetap bisa dicapai Tab** (`<button type="button">`, tanpa `tabindex="-1"`): semua fungsi harus
  bisa lewat keyboard (WCAG 2.1.1). Enter di password tetap langsung mengirim, jadi jalur cepatnya tidak hilang.
- **Fokus awal:** layar/dialog yang tugas utamanya mengisi form (login, tambah item) → `autofocus` di field pertama yang kosong. Jangan di halaman
  yang isinya banyak (di HP itu memunculkan keyboard tiba-tiba).
- **Enter:** pakai `<form>` + `<button type="submit">` (bukan `div` dengan onclick) supaya Enter berfungsi; tombol lain di dalam form `type="button"`.
  Enter di field yang **bukan terakhir** → pindah ke field berikutnya bila field itu masih kosong; kalau semua sudah terisi (mis. autofill) →
  submit. Enter di field terakhir → submit. (Ini **pilihan**, bukan standar: bawaan browser langsung mengirim form dari field mana pun. Pakai kalau user memang mau.) Abaikan Enter saat `event.isComposing` (IME). Satu helper untuk semua form, bukan per halaman.
- **Keyboard HP:** `enterkeyhint="next"` di field selain terakhir, `enterkeyhint="go"` / `"done"` / `"send"` / `"search"` di field terakhir
  sesuai aksinya (atribut ini hanya mengubah label tombol — perilakunya tetap dari helper Enter di atas).
  Tipe yang tepat supaya keyboard-nya benar: `type="email" | "tel" | "url" | "search"`, `inputmode="numeric" | "decimal"`.
  Username/email: `autocapitalize="off"` `autocorrect="off"` `spellcheck="false"`.
- **Autofill:** `autocomplete="username"`, `"current-password"`, `"new-password"`, `"one-time-code"`, `"email"`, `"name"` — supaya password manager &
  saran keyboard HP mengisi field yang benar.
- **Setelah submit gagal:** fokus ke field error pertama, pesan di field itu (`aria-invalid` + `aria-describedby`). Isian yang sudah diketik
  tidak dihapus (kecuali password bila server menolak).
- `textarea`: Enter = baris baru, jangan dibajak — kecuali input chat (Enter kirim, Shift+Enter baris baru).
- Verifikasi: tekan Tab dari awal sampai akhir & Enter di tiap field (sungguhan di browser, atau `js` di `shot.mjs` yang memanggil `.focus()` lalu
  mencetak `document.activeElement` per langkah). Di HP: cek label tombol Enter & bahwa keyboard tidak menutupi field yang sedang aktif.

## Validasi form
- **Kapan:** saat field ditinggal (blur) dan saat submit. Selagi mengetik hanya untuk **menghapus** error yang sudah diperbaiki — jangan memunculkan
  error baru saat user belum selesai mengetik. Pengecualian live: kekuatan password, penghitung karakter.
- **Pesan:** di bawah field, warna danger + ikon, spesifik + cara memperbaiki ("Email perlu tanda @, mis. nama@contoh.com"), bukan
  "Input tidak valid". `aria-invalid="true"` + `aria-describedby` ke pesan. Pada form pendek boleh menyisihkan tinggi satu baris supaya tidak melompat.
- **Tombol submit tidak di-disable** hanya karena form belum valid — biarkan diklik, tampilkan semua error, fokus ke yang pertama.
  Disable hanya selama diproses.
- **Batas jumlah/kuota (beda dengan "belum valid"): beri tahu SEBELUM dilanggar, jangan menolak setelah submit.**
  Semua batas backend (jumlah pilih untuk aksi massal, URL/file sekali unggah, tag/item per entri, kedalaman folder, kuota akun, panjang teks)
  disalin ke satu konstanta frontend (`LIMITS`, dengan komentar sumbernya) lalu:
  - **Mendekati batas** (≥ ~90%): tampilkan penghitung di dekat kontrolnya ("18/20 tag", "95/100 link", "950/1000").
  - **Batas tercapai:** nonaktifkan **aksi yang akan melanggar** — kotak pilih kartu lain, tombol "Subfolder", input tag, "Tambah link",
    tombol submit — dan tulis **alasannya terlihat** (teks di bar/menu/di bawah field; jangan hanya di `title`, karena tidak muncul di HP dan keyboard). Jangan sembunyikan
    aksinya; aksi lain tetap jalan.
  - **Sudah lewat batas** (mis. tempel 103 URL padahal maks 100): pesan langsung saat itu juga ("103 link terdeteksi — maks 100. Hapus 3 baris
    dulu.") + submit dinonaktifkan sampai beres. Ini pengecualian dari aturan "submit tidak di-disable" di atas, karena alasannya terlihat.
  - "Pilih semua" yang melebihi batas → pilih sejumlah batas ("Pilih 200 pertama"), bukan semuanya lalu gagal.
  - Aksi massal yang hasilnya melewati batas per item (mis. menambah tag ke link yang sudah punya 19 tag) → hitung dulu di frontend,
    tampilkan "3 link akan melebihi 20 tag" dan nonaktifkan tombolnya.
  - Pilihan di dropdown yang akan melanggar batas (lokasi folder yang terlalu dalam) → `disabled` + keterangan "(terlalu dalam)".
  - Backend tetap memvalidasi (frontend bisa dilewati); pesan error backend jadi cadangan, bukan cara utama memberi tahu.
- **Wajib vs opsional:** sumbernya berbeda pendapat, jadi pilih **satu cara per app** dan catat: (a) tandai yang wajib dengan `*` + penjelasan di atas form (NN/g), atau
  (b) tulis "(opsional)" di yang opsional + kalimat "Semua wajib diisi kecuali yang bertanda opsional" (gaya layanan publik Inggris). Kurangi field opsional dulu.
  Form 1–2 field seperti login tidak perlu tanda. Atribut `required` tetap dipasang.
- **Batasan ditunjukkan sebelum dilanggar:** hint di bawah label ("Min. 8 karakter"), penghitung karakter saat mendekati `maxlength`.
- **Label selalu terlihat** — placeholder bukan pengganti label (placeholder untuk contoh format). Label di atas field (HP/form sempit) atau
  di kiri (form lebar desktop) — satu pola per app.
- **Terima format wajar, normalisasi di kode:** trim spasi, "0812-3456-789" / "+62 812…", angka bertitik ribuan, email huruf besar. Jangan salahkan user.
- **Error dari server** (mis. email sudah terdaftar) ditempel ke field terkait; error umum (jaringan) di atas tombol submit atau toast error —
  isian tidak hilang.
- Form panjang (> ~6 field) → ringkasan error di atas form berisi link ke tiap field.
- Pesan kustom → `novalidate` di `<form>` supaya bubble bawaan browser tidak tumpang tindih; `type`, `required`, `autocomplete` tetap dipasang
  (dipakai keyboard HP & autofill).

## Upload & drag-drop
- Area unggah jelas: tombol "Pilih file" (selalu ada, untuk keyboard & HP) + area drop dengan teks yang menyebut tipe & batas ukuran
  ("PNG/JPG, maks 5 MB"). Saat file diseret di atasnya: bingkai aksen + latar tinta tipis; di luar area tidak berubah.
- `accept` di `<input type="file">` sesuai tipe; validasi tipe & ukuran **sebelum** mengunggah, pesan per file ("foto.heic: format belum didukung").
- Progres per file (bar + persen / ukuran), bisa dibatalkan; banyak file → daftar dengan status masing-masing (menunggu / mengunggah / selesai / gagal + "Coba lagi").
- Pratinjau untuk gambar (thumbnail rasio tetap), nama file panjang di-ellipsis (ekstensinya tetap terlihat).
- Selesai → toast ("3 file diunggah"); gagal sebagian → yang berhasil tetap tersimpan, yang gagal tetap di daftar dengan alasannya.
- Jangan biarkan file yang di-drop di luar area membuka file itu di tab (cegah `dragover`/`drop` default di `window` selama halaman punya area unggah).
