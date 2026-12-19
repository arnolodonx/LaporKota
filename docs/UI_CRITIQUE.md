# Audit UI/UX Sebelum & Sesudah (`ui-refresh`)

Dokumen ini mencatat hasil audit visual pada screenshot baseline (`docs/ui-before/`) di viewport `390×844` dan `1440×900`, daftar masalah konkret tiap halaman, serta rencana perbaikannya agar LaporKota terasa sebagai layanan publik Bandar Lampung dengan konsep **rambu kota**, bukan templat SaaS generik.

---

## 1. Baseline Lighthouse (Mobile 390×844)

| Rute     | Performance | Accessibility | Best Practices |
| :------- | :---------: | :-----------: | :------------: |
| `/`      |     71      |      100      |       96       |
| `/lapor` |     81      |      100      |       92       |
| `/lacak` |     70      |      100      |       96       |

---

## 2. Audit Masalah Per Bagian & Rencana Perbaikan

### A. Global (Tipografi, Permukaan, Header, Footer)

- **Masalah konkret:**
  1. `tracking-tight` pada H1 hero membuat jarak antarkata terlihat sempit dan rapat, terutama pada `Plus Jakarta Sans` ukuran besar.
  2. `Plus Jakarta Sans` belum memuat bobot `500`; ukuran body desktop masih `16px` dan lebar kontainer bervariasi (`1040px` di halaman warga, `640px`/`760px` terpusat, `1280px` di admin), sehingga tepi kiri antarhalaman tidak sejajar.
  3. Hampir semua seksi dibungkus kartu putih (`bg-kertas border`) sehingga halaman beranda terasa seperti tumpukan kartu SaaS generik alih-alih kanvas `#F6F7F5` yang lega.
  4. Header memakai chip `"Bandar Lampung"`, menaruh tautan `"Admin"` di navigasi utama warga, dan menandai halaman aktif memakai latar solid tombol alih-alih penanda garis bawah tegas.
  5. Footer belum mencantumkan afiliasi akademik PPSI Universitas Teknokrat Indonesia dan tautan `"Masuk admin"`.
- **Rencana perbaikan:**
  - Hapus `tracking-tight` negatif global; atur body `letter-spacing: 0`, `word-spacing: normal`, ukuran `17px` desktop / `16px` mobile (`line-height: 1.6`, `max-width: 62ch`), dan heading `letter-spacing: -0.01em` maks dengan `line-height: 1.15`. Muat `Plus Jakarta Sans` bobot `400, 500, 600, 700`.
  - Gunakan kontainer seragam `max-w-[1120px] px-5 sm:px-6` di seluruh halaman warga dan admin.
  - Gunakan latar `#F6F7F5` langsung di halaman warga; kartu putih hanya untuk objek nyata (panel form, hasil lacak, papan kode, item laporan admin).
  - Header tinggi `64px`, border bawah `1px #D9DDDB`, logo SVG rambu kota + wordmark `LaporKota` tanpa chip kota, menu `"Buat laporan"` & `"Lacak laporan"` dengan indikator aktif garis bawah `2px #0B6B4D`. Pindahkan tautan `"Masuk admin"` ke footer bersama keterangan prototipe PPSI Universitas Teknokrat Indonesia.

### B. Beranda (`/`)

- **Masalah konkret:**
  1. Hero terbungkus kartu putih besar, melemahkan kesan terbuka; `TrackingSign` masih berupa kartu melayang dengan strip kuning di bawahnya, bukan rambu jalan bertiang.
  2. Bagian "Cara kerja" tampil sebagai 3 kolom kartu putih identik (`rounded-[10px] border bg-kertas`) — pola generik UI buatan AI.
  3. Bagian "Kategori laporan" juga dibungkus panel putih kotak dengan ikon di dalam kotak abu kecil.
- **Rencana perbaikan:**
  - Hero langsung di atas `#F6F7F5` tanpa kartu pembungkus; kiri H1 (`max-w-[16ch]`, `clamp(2rem, 4vw, 3.25rem)`), 1 kalimat penjelas, 2 tombol aksi; kanan papan rambu jalan bertiang abu (`#8A9396`, tinggi ~120px, 2 klem kecil) dengan label `"Contoh kode"` di bawah tiang; garis marka jalan kuning (`#F2C230`) putus-putus horizontal di dasar hero.
  - "Cara kerja" menjadi rute horizontal 3 titik pemberhentian dihubungkan garis putus-putus `#F2C230` (desktop horizontal, mobile vertikal) tanpa kotak atau bayangan.
  - "Kategori laporan" menjadi daftar 2 kolom dengan ikon garis `24px` tanpa latar kotak, dipisah garis tipis `#D9DDDB`.
  - "Keterangan prototipe" memakai blok putih beraksen garis kiri `3px #1F2A2E` tanpa ikon dekoratif berlebih.

### C. Form Laporan (`/lapor`) & Konfirmasi

- **Masalah konkret:**
  1. Form terpecah menjadi 3 kartu putih terpisah sehingga terasa berat di mobile (`02-lapor-mobile.png`) dan memutus ritme pengisian.
  2. Tinggi input saat ini `44px` dengan border `#D9DDDB` yang agak tipis; teks bantuan belum ditempatkan konsisten di bawah label sebelum kontrol input.
  3. Radio kategori belum menampilkan ikon centang yang tegas saat terpilih selain perubahan border.
  4. Di halaman konfirmasi (`03-konfirmasi-desktop.png`), peringatan sekali tampil masih berupa teks abu di atas putih, sementara pengingat prototipe di bawah memakai kotak abu datar; fokus visual tidak langsung jatuh pada papan kode dan tombol simpan.
- **Rencana perbaikan:**
  - Satukan seluruh form ke dalam **satu panel putih** (`max-w-[680px]`) berisi 3 grup bernomor (`"1. Apa masalahnya?"`, `"2. Di mana lokasinya?"`, `"3. Foto (opsional)"`) yang dipisah garis tipis `#D9DDDB`.
  - Gunakan input tinggi `48px`, border `#C5CBC8`, fokus ring `2px #0B6B4D` dengan offset, label di atas input, hint di bawah label, error di bawah input dengan ikon.
  - Pilihan kategori 2×2 (mobile 1 kolom) dengan border `2px #0B6B4D`, latar hijau sangat muda (`#EEF6F2`), dan ikon centang saat terpilih.
  - Area unggah foto mendukung klik dan drag-and-drop (`"Pilih foto atau seret ke sini"`).
  - Halaman konfirmasi fokus tunggal: papan rambu besar, tombol `"Salin kode"` & `"Unduh kode (.txt)"` sejajar, dan satu kotak peringatan kuning muda (`#FEF7DC`) berikon peringatan dengan teks `#1F2A2E`.

### D. Lacak Laporan (`/lacak`)

- **Masalah konkret:**
  1. Pada hasil pelacakan (`04-lacak-hasil-desktop.png`), badge status ditaruh kecil di kiri atas sebelum judul, sedangkan ringkasan dan riwayat dipisah menjadi dua kartu putih berbeda.
  2. Saat belum ada pencarian, halaman terlalu kosong atau menampilkan daftar status penuh yang mencuri fokus dari kolom input pelacakan.
- **Rencana perbaikan:**
  - Input kode lebar berfont `Overpass Mono` tinggi `48px` di dalam panel pencarian yang tenang.
  - Hasil pelacakan ditampilkan sebagai satu alur objek yang utuh dan rapi: kepala berisi judul laporan + badge status besar, metadata (kategori, kecamatan, tanggal) dalam satu baris rapi di bawahnya, foto bukti (bila ada), lalu timeline vertikal riwayat status seperti rute dengan titik & garis serta tahap berikutnya yang ditampilkan samar.

### E. Admin (`/admin/masuk`, `/admin`, `/admin/laporan/[id]`)

- **Masalah konkret:**
  1. Di `/admin` (`06-admin-desktop.png`), tabel belum memiliki header lengket (`sticky`), tinggi baris tidak seragam akibat badge status `Menunggu ditinjau` dan kolom `Umur` membungkus menjadi 2–3 baris, dan layout `1280px` terlalu sempit untuk dua panel bersebelahan.
  2. Panel detail admin kanan (`06-admin-desktop.png` & `07-admin-detail-desktop.png`) memecah info laporan, tindakan status, dan riwayat menjadi 3 kartu bertumpuk, dan menempatkan kontrol aksi di tengah (antara info dan riwayat) alih-alih lengket di bawah (`sticky`) sehingga admin harus menggulir saat laporan punya riwayat panjang.
- **Rencana perbaikan:**
  - Header aspal tinggi `64px`, kontainer kerja seragam/terbaca, tabel dengan header lengket, tinggi baris konsisten (`min-h-[52px]`), `whitespace-nowrap` pada badge status dan kolom umur (`tabular-nums`), serta hover latar sangat muda (`#F6F7F5`).
  - Panel detail mengikuti urutan: **info laporan → riwayat status → aksi status lengket (`sticky bottom-0`)** di bagian bawah.

---

## 3. Perbandingan Sebelum & Sesudah

_(Akan diisi setelah seluruh halaman selesai diperbaiki dan screenshot `docs/ui-after/` serta Lighthouse akhir dijalankan.)_
