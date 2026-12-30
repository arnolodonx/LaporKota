# Script & Storyboard Video Proyek — LaporKota

## Identitas Video
- **Judul Proyek:** LaporKota: Platform Web untuk Pelaporan dan Pemantauan Fasilitas Publik di Bandar Lampung
- **Kelompok:** BASING
- **Anggota Kelompok:**
  1. `24311038` — Alzahra Yuovita
  2. `24311040` — Dian Aris Munanda
  3. `24311130` — Rafly Iqbal Maulana
  4. `24311039` — Arnol Muhammad Aditya
  5. `24311037` — Adendra Farenzi Saputra
- **Durasi Target:** 4 – 5 menit (format MP4, 1920×1080 Full HD, 30 fps)
- **Repositori:** https://github.com/arnolodonx/LaporKota

---

## Pembagian Segmen & Narasi Lengkap

### Segmen 1 — Pembukaan & Latar Belakang (00:00 – 00:45)
- **Pembicara:** Alzahra Yuovita (`24311038`)
- **Visual / Rekam Layar:**
  - Intro singkat (5 dtk): logo/lambang Kota Bandar Lampung + judul **LaporKota** + nama Kelompok BASING.
  - Tampilkan halaman **Beranda (`/`)**: scroll perlahan melewati Hero Section, ilustrasi peta wilayah layanan, section *Bagaimana LaporKota Bekerja?*, dan *Kategori Pengaduan*.
- **Narasi:**
  > "Assalamu’alaikum warahmatullahi wabarakatuh. Kami dari kelompok BASING mempersembahkan **LaporKota**, platform web untuk pelaporan dan pemantauan fasilitas publik di Bandar Lampung. Permasalahan seperti jalan berlubang, lampu jalan padam, dan drainase tersumbat sering kali sulit dicatat secara terstruktur dan dipantau perkembangannya. LaporKota hadir sebagai prototipe akademik yang memudahkan masyarakat menyampaikan pengaduan dan memantau status tindak lanjut secara transparan menggunakan kode pelacakan unik tanpa perlu membuat akun."

### Segmen 2 — Demo Portal Warga: Buat Laporan & Titik Koordinat (00:45 – 02:00)
- **Pembicara:** Dian Aris Munanda (`24311040`)
- **Visual / Rekam Layar:**
  - Klik tombol **Buat Laporan** (`/lapor`).
  - Pilih kategori **Jalan dan Trotoar** (tunjukkan state terpilih).
  - Isi judul laporan, deskripsi kondisi (sorot penghitung karakter).
  - Pilih **Kecamatan** (mis. *Rajabasa*), isi detail patokan lokasi.
  - **Sorot fitur peta interaktif:** klik titik lokasi pada peta Bandar Lampung / tombol *Gunakan Lokasi Saya*, tunjukkan koordinat otomatis muncul.
  - Unggah foto bukti (tunjukkan pratinjau gambar), centang konfirmasi, lalu klik **Kirim Laporan**.
  - Tunjukkan halaman keberhasilan dengan **kode pelacakan unik**, klik **Salin Kode**.
- **Narasi:**
  > "Untuk menyampaikan pengaduan, warga cukup membuka menu Buat Laporan. Formulir dirancang dalam empat tahap yang jelas: pertama memilih kategori masalah dan menjelaskan kondisinya; kedua mengisi wilayah kecamatan, patokan alamat, serta menandai **titik koordinat lokasi langsung pada peta interaktif** agar titik kerusakan mudah ditemukan secara presisi; ketiga mengunggah foto bukti dengan validasi format dan ukuran otomatis; dan keempat memeriksa ringkasan sebelum mengirim. Setelah laporan tersimpan, sistem membangkitkan kode pelacakan unik yang hanya ditampilkan satu kali."

### Segmen 3 — Demo Portal Warga: Lacak Laporan & Halaman Informasi (02:00 – 02:55)
- **Pembicara:** Rafly Iqbal Maulana (`24311130`)
- **Visual / Rekam Layar:**
  - Klik **Lacak Laporan** (`/lacak`) dengan kode yang baru disalin (atau masukkan kode demo).
  - Tunjukkan **Ringkasan Laporan**, **Peta Titik Koordinat** (klik/hover tautan *Buka di Google Maps*), dan **Timeline Vertikal** status (*Menunggu ditinjau → Ditinjau → Diproses → Selesai*).
  - Coba masukkan kode acak yang salah untuk menampilkan empty state **Laporan Tidak Ditemukan**.
  - Buka sebentar halaman **Informasi Layanan (`/informasi`)** dan **Kebijakan Privasi (`/privasi`)**.
- **Narasi:**
  > "Warga dapat memantau laporan kapan saja melalui menu Lacak Laporan tanpa perlu login. Cukup masukkan kode pelacakan, maka sistem akan menampilkan detail laporan, peta titik koordinat lengkap dengan tautan Google Maps, serta timeline perjalanan status secara transparan. Jika kode tidak ditemukan, sistem menampilkan pesan informatif. Kami juga menyediakan halaman Informasi Layanan dan Kebijakan Privasi agar pengguna memahami cakupan dan perlindungan data pada platform ini."

### Segmen 4 — Demo Portal Admin, Catatan Internal & Export CSV (02:55 – 04:05)
- **Pembicara:** Arnol Muhammad Aditya (`24311039`)
- **Visual / Rekam Layar:**
  - Dari navbar atas, klik **Masuk → Masuk Admin** (`/admin/masuk`).
  - Login dan arahkan ke **Dashboard Admin (`/admin/dashboard`)** — sorot 6 kartu statistik nyata, distribusi kategori, dan aktivitas terbaru.
  - Pindah ke **Manajemen Laporan (`/admin`)** — coba filter status/kategori dan buka salah satu laporan.
  - Ubah status laporan (mis. dari *Menunggu* ke *Ditinjau*) dengan catatan tindak lanjut publik.
  - Scroll ke **Catatan Internal Pengelola** — tambahkan satu catatan internal, jelaskan bahwa catatan ini tidak tampil di `/lacak`.
  - Buka tab **Log Aktivitas (`/admin/aktivitas`)** dan tunjukkan tombol **Export CSV** serta **Pengaturan (`/admin/pengaturan`)**.
- **Narasi:**
  > "Di sisi pengelola, admin dapat masuk langsung melalui tombol Masuk di navbar atas. Dashboard Admin menampilkan statistik laporan secara real-time, distribusi per kategori, dan aktivitas terbaru. Pada halaman Manajemen Laporan, admin dapat memfilter dan memperbarui status sesuai aturan transisi yang valid. Catatan publik untuk warga dipisahkan secara ketat dari Catatan Internal Pengelola. Seluruh aktivitas penting tercatat pada Log Aktivitas, dan laporan dapat diekspor ke format CSV dengan perlindungan formula injection."

### Segmen 5 — Arsitektur Teknis, Pengujian & Penutup (04:05 – 04:50)
- **Pembicara:** Adendra Farenzi Saputra (`24311037`)
- **Visual / Rekam Layar:**
  - Tampilkan slide/layar ringkas arsitektur: Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 + Supabase PostgreSQL (RLS) / Mode Lokal.
  - Tampilkan cuplikan terminal hasil `npm test` (60/60 test lulus), `npm run typecheck`, dan `npm run lint`.
  - Tampilkan URL deploy Vercel (setelah deploy selesai) & repositori GitHub.
  - Outro card: nama Kelompok BASING + terima kasih.
- **Narasi:**
  > "Secara teknis, LaporKota dibangun menggunakan Next.js 16, TypeScript, Tailwind CSS v4, dan mendukung Supabase PostgreSQL dengan Row Level Security. Aspek keamanan meliputi validasi Zod server-side, hashing kode pelacakan, pemrosesan foto WebP tanpa metadata EXIF, dan pembatasan frekuensi permintaan. Seluruh 60 unit dan integration test telah berhasil lulus bersama pemeriksaan TypeScript dan ESLint. Demikian presentasi proyek LaporKota dari kelompok BASING. Terima kasih."

---

## Panduan Teknis Rekaman & Export
- **Alat Rekam Layar:** OBS Studio / Windows Game Bar (`Win + G`) / Loom.
- **Resolusi:** `1920 × 1080` (16:9), `30 fps`, zoom browser `100%` (atau `110%` agar teks lebih terbaca di layar kecil).
- **Audio:** Gunakan mikrofon dekat mulut di ruangan tenang; normalisasi volume di CapCut / DaVinci Resolve ke `-14 LUFS`.
- **Format Output:** MP4 (H.264 + AAC 48 kHz), upload ke Google Drive dengan akses *"Anyone with the link can view"*, lalu tempel tautannya pada kolom **Video Proyek**.
