# Panduan Pengelola (Admin) & Deployment — LaporKota

## 1. Alur Operasional Admin
1. Masuk melalui `/admin/masuk`.
2. Pantau ringkasan statistik di `/admin/dashboard` atau klik **Tinjau Laporan Baru**.
3. Gunakan filter status, kategori, dan pencarian judul di `/admin`.
4. Pada detail laporan:
   - Periksa deskripsi, alamat, **peta titik koordinat** (dengan tautan Google Maps/OSM), dan foto bukti.
   - Tambahkan **Catatan Tindak Lanjut Publik** ketika memperbarui status (tampil di `/lacak`).
   - Gunakan **Catatan Internal Pengelola** untuk koordinasi internal (**tidak pernah** ditampilkan ke publik).
   - Klik **Cetak** untuk mencetak ringkasan laporan atau **Export CSV** di bilah navigasi admin.
5. Tinjau jejak perubahan di `/admin/aktivitas`.

## 2. Transisi Status yang Valid
- `MENUNGGU` → `DITINJAU` atau `DITOLAK` (wajib alasan ≥ 5 karakter)
- `DITINJAU` → `DIPROSES` atau `DITOLAK` (wajib alasan ≥ 5 karakter)
- `DIPROSES` → `SELESAI` (wajib ringkasan hasil ≥ 10 karakter) atau kembali ke `DITINJAU`
- `SELESAI` dan `DITOLAK` bersifat terminal (tidak dapat diubah kembali).

## 3. Checklist Deployment Produksi (Supabase + Next.js)
1. Buat project Supabase dan atur variabel lingkungan pada platform hosting (lihat `.env.example`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only, jangan diberi prefix `NEXT_PUBLIC_`)
   - `NEXT_PUBLIC_APP_URL` (domain HTTPS produksi)
2. Jalankan migrasi secara berurutan (non-destruktif):
   - `supabase/migrations/20261208000001_init_laporkota.sql`
   - `supabase/migrations/20261230000001_add_report_coordinates.sql`
3. Buat akun admin pertama melalui skrip `npm run admin:create` dengan kredensial kuat (jangan gunakan password contoh).
4. Jalankan verifikasi build & tes pada lingkungan dengan akses internet:
   - `npm run typecheck`
   - `npm run lint`
   - `npm test`
   - `npm run build`
5. Pantau kesehatan aplikasi melalui `GET /api/health`.

## 4. Catatan Keamanan Penting
- Jangan men-deploy aplikasi dalam mode lokal (`.laporkota-local/`) ke platform serverless karena filesystem lokal bersifat sementara.
- Rate limiter saat ini (`src/lib/rate-limit.ts`) menggunakan memori proses (cocok untuk single instance). Untuk skala multi-instance serverless, migrasikan ke shared store seperti Redis/Upstash.
- Backup berkala database Supabase wajib diaktifkan sebelum penggunaan operasional nyata.
