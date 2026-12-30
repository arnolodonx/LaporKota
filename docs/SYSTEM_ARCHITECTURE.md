# Panduan Arsitektur Sistem — LaporKota

Dokumen ini merangkum arsitektur aktual aplikasi **LaporKota** (Prototipe Sistem Informasi Pengaduan Fasilitas Publik — Bandar Lampung).

## Stack Teknologi
- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 dengan design token kustom di `src/app/globals.css`
- **Validasi:** Zod (`src/lib/validation.ts`)
- **Ikon:** Lucide React
- **Pemrosesan Gambar:** Sharp (`src/lib/photo-server.ts`)
- **Database & Auth (Produksi):** Supabase PostgreSQL (RLS) + Supabase Auth + Private Storage
- **Mode Lokal (Pengembangan):** `.laporkota-local/db.json` + foto WebP bertanda tangan HMAC
- **Testing:** Vitest + React Testing Library + Playwright

## Portal & Rute
### Portal Warga (Publik)
- `/` — Beranda, ilustrasi peta wilayah, cara kerja, dan kategori pengaduan
- `/lapor` — Formulir pengaduan 4 tahap dengan peta pemilihan koordinat interaktif (`LocationPickerMap`) dan unggah foto
- `/lacak` — Pelacakan laporan dengan kode unik, ringkasan metadata, peta titik lokasi (`ReportLocationMap`), dan timeline vertikal
- `/informasi` — Informasi layanan, definisi kategori, persyaratan bukti, dan penjelasan status
- `/privasi` — Kebijakan privasi, prinsip minimalisasi data, dan penjelasan hash kode pelacakan

### Portal Admin (Terproteksi)
- `/admin/masuk` — Autentikasi pengelola
- `/admin/dashboard` — Statistik nyata (status, kategori, jumlah laporan berkoordinat) & aktivitas terbaru
- `/admin` — Manajemen laporan (filter status/kategori, pencarian, pagination server-side, panel detail)
- `/admin/laporan/[id]` — Halaman detail laporan penuh, peta koordinat, cetak laporan, catatan publik & catatan internal terpisah
- `/admin/aktivitas` — Log audit append-only (login, perubahan status, catatan internal)
- `/admin/pengaturan` — Ringkasan konfigurasi sistem & keamanan (read-only, tanpa secret)

### API Routes
- `GET /api/health` — Readiness/liveness check (tanpa informasi sensitif)
- `GET /api/admin/export` — Export laporan ke CSV (terproteksi sesi admin + proteksi CSV formula injection)
- `GET /api/local-photo` — Pengiriman foto mode lokal dengan verifikasi tanda tangan HMAC & batas kedaluwarsa

## Identitas Visual & Lambang Daerah
Sesuai kebijakan integritas aset, lambang daerah resmi Kota Bandar Lampung **tidak digambar ulang atau dihasilkan secara sintetis**. Untuk menambahkan aset resmi yang sudah diverifikasi:
- Sumber referensi resmi:
  - https://ipkd.bandarlampungkota.go.id/profil/lambang_daerah
  - https://peraturan.bpk.go.id/Details/317442/perda-kota-bandar-lampung-no-09-tahun-2012
- Simpan file PNG/SVG transparan resolusi tinggi di `public/images/lambang-bandar-lampung.png` bila telah memperoleh izin penggunaan yang sesuai.
