# Technical Design Document (TDD) & Production Audit Report

## Identitas Dokumen
- **Judul Proyek:** LaporKota: Platform Web untuk Pelaporan dan Pemantauan Fasilitas Publik di Bandar Lampung
- **Nama Kelompok:** BASING
- **Anggota Kelompok:**
  - `24311038` — Alzahra Yuovita
  - `24311040` — Dian Aris Munanda
  - `24311130` — Rafly Iqbal Maulana
  - `24311039` — Arnol Muhammad Aditya
  - `24311037` — Adendra Farenzi Saputra
- **Repositori GitHub:** https://github.com/arnolodonx/LaporKota
- **Commit Referensi:** `f393fd4`
- **Status Evaluasi:** **READY WITH LIMITATIONS** (build produksi, typecheck, lint, dan 60/60 unit/integration test lulus; memerlukan konfigurasi Supabase produksi untuk persistensi serverless).

---

## 1. Ringkasan Eksekutif
**LaporKota** adalah aplikasi web berbasis **Next.js 16.5.1 (App Router)**, **React 19**, **TypeScript**, dan **Tailwind CSS v4** yang memfasilitasi masyarakat Bandar Lampung untuk melaporkan kerusakan fasilitas publik (Jalan & Trotoar, Lampu Jalan, Drainase, dan Fasilitas Umum Lain) serta memantau tindak lanjutnya menggunakan kode pelacakan unik tanpa perlu membuat akun.

Di sisi operasional, aplikasi menyediakan **Portal Admin** terproteksi untuk memantau statistik nyata, meninjau dan memfilter laporan, memetakan titik koordinat lokasi kerusakan, memisahkan catatan publik dari catatan internal pengelola, mencatat log audit aktivitas, serta mengekspor laporan ke format CSV yang aman.

> **Penetapan Status Akademik:** LaporKota adalah *Prototipe Sistem Informasi Pengaduan Fasilitas Publik — Proyek Akademik* dan tidak terhubung langsung dengan sistem internal Pemerintah Kota Bandar Lampung.

---

## 2. Arsitektur Teknis (Technical Design)

### 2.1 Stack Utama
| Lapisan | Teknologi |
| :--- | :--- |
| Frontend & SSR | Next.js 16.5.1 (App Router), React 19.3.1, TypeScript 5.8 |
| Styling & Ikon | Tailwind CSS v4, Lucide React, Plus Jakarta Sans & Overpass Mono (`next/font/google`) |
| Validasi Data | Zod v4 (skema tunggal di `src/lib/validation.ts` untuk client & server) |
| Peta & Koordinat | Proyeksi Web Mercator kustom (`src/lib/coordinates.ts`) + tile OpenStreetMap + Geolocation API |
| Pemrosesan Media | Sharp v0.35.6 (validasi magic bytes, konversi WebP, strip EXIF, maks. 1600px) |
| Backend & DB (Produksi) | Supabase PostgreSQL (RLS + Transactional RPC) + Supabase Auth + Private Storage |
| Mode Lokal (Dev/Demo) | Store JSON lokal (`.laporkota-local/db.json`) + foto WebP bertanda tangan HMAC |
| Pengujian | Vitest v5 + React Testing Library + Playwright + axe-core |

### 2.2 Peta Rute Hasil Build Produksi (`next build --webpack`)
| Rute | Tipe | Fungsi |
| :--- | :---: | :--- |
| `/` | Static (`○`) | Beranda, hero peta kota, cara kerja, kategori pengaduan |
| `/informasi` | Static (`○`) | Panduan layanan, syarat laporan, arti status, kanal resmi |
| `/privasi` | Static (`○`) | Kebijakan privasi, hashing kode pelacakan, strip EXIF |
| `/icon.svg`, `/robots.txt`, `/sitemap.xml` | Static (`○`) | Favicon & metadata SEO |
| `/lapor` | Dynamic (`ƒ`) | Formulir laporan 4 tahap, peta koordinat interaktif, upload foto |
| `/lacak` | Dynamic (`ƒ`) | Pelacakan kode unik, ringkasan, peta titik lokasi, timeline vertikal |
| `/admin/masuk` | Dynamic (`ƒ`) | Autentikasi admin (no-index) |
| `/admin/dashboard` | Dynamic (`ƒ`) | Statistik nyata per status/kategori & aktivitas terbaru |
| `/admin` | Dynamic (`ƒ`) | Manajemen laporan (filter, pencarian, pagination server-side) |
| `/admin/laporan/[id]` | Dynamic (`ƒ`) | Detail laporan penuh, catatan publik vs internal, cetak |
| `/admin/aktivitas` | Dynamic (`ƒ`) | Log audit append-only |
| `/admin/pengaturan` | Dynamic (`ƒ`) | Ringkasan konfigurasi & keamanan sistem (read-only) |
| `/api/health` | Dynamic (`ƒ`) | Healthcheck readiness/liveness |
| `/api/admin/export` | Dynamic (`ƒ`) | Export CSV terproteksi admin & anti formula injection |
| `/api/local-photo` | Dynamic (`ƒ`) | Pengiriman foto lokal dengan tanda tangan HMAC & TTL |

### 2.3 Desain Database & Integritas Data
Migrasi tersedia pada `supabase/migrations/`:
1. `20261208000001_init_laporkota.sql` — Enum (`report_category`, `report_status`), tabel (`admins`, `reports`, `status_history`), constraint `CHECK`, indeks `(status, category, created_at DESC)`, row-level locking (`FOR UPDATE`) dalam `change_report_status`, RLS aktif, pencabutan akses langsung `anon`, serta private storage bucket `report-photos`.
2. `20261230000001_add_report_coordinates.sql` — Penambahan kolom nullable `latitude`/`longitude` dengan constraint rentang dan indeks parsial, serta pembaruan RPC `create_report_with_history` untuk validasi pasangan koordinat.

### 2.4 Alur Transisi Status
- `MENUNGGU` → `DITINJAU` atau `DITOLAK` (wajib alasan ≥ 5 karakter)
- `DITINJAU` → `DIPROSES` atau `DITOLAK` (wajib alasan ≥ 5 karakter)
- `DIPROSES` → `SELESAI` (wajib catatan hasil ≥ 10 karakter) atau kembali ke `DITINJAU`
- `SELESAI` dan `DITOLAK` bersifat **terminal** (dikunci permanen).

---

## 3. Audit Keamanan & Kualitas Aplikasi

| Aspek | Status | Implementasi Aktual |
| :--- | :---: | :--- |
| Autentikasi & Otorisasi Admin | PASS | Middleware `src/proxy.ts` memproteksi `/admin/*`; seluruh mutasi status, catatan internal, dan export CSV memverifikasi `requireAdminSession()` di sisi server. |
| Kode Pelacakan & Privasi | PASS | Entropi ≥ 60 bit, tidak berurutan, disimpan sebagai hash (`tracking_code_hash`), bebas kebocoran ID database atau data pribadi pelapor. |
| Pemisahan Catatan Publik vs Internal | PASS | `internalNotes` disimpan terpisah dari `statusHistory` dan tidak pernah dikembalikan oleh `trackReportAction`. |
| Keamanan Upload Foto | PASS | Validasi magic bytes (`sharp`), konversi WebP, strip EXIF, batas 2 MB, nama file UUID acak, signed URL TTL 10 menit, pencegahan path traversal via regex & `path.basename()`. |
| Rate Limiting & Anti-Spam | PASS | Honeypot anti-bot + rate limit server-side: submit (`10 / 10 mnt`), tracking (`30 / mnt`), login admin (`8 / 5 mnt`). |
| Keamanan Export CSV | PASS | Otorisasi admin wajib + penetralan formula injection (`=`, `+`, `-`, `@`, `\t`, `\r`). |
| HTTP Security Headers | PASS | CSP ketat, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(self)`. |
| SEO & Proteksi Indexing | PASS | `robots.ts` melarang `/admin` & `/api/`; `sitemap.ts` hanya memuat rute publik; halaman admin menyertakan `robots: { index: false, follow: false }`. |

---

## 4. Hasil Verifikasi & Pengujian Aktual

Seluruh perintah berikut telah dijalankan secara langsung dan lulus tanpa error:

| Perintah | Hasil | Ringkasan |
| :--- | :---: | :--- |
| `npm run typecheck` (`tsc --noEmit`) | **PASS** | 0 TypeScript error |
| `npm run lint` (`eslint .`) | **PASS** | 0 error, 0 warning |
| `npm test` (`vitest run`) | **PASS** | **16/16 test file, 60/60 test lulus** (durasi ~22.5s) |
| `npm run build` (`next build --webpack`) | **PASS** | Compiled in 36.1s, TypeScript 14.2s, 11/11 static pages generated |

### Cakupan Suite Unit & Integration Test (60 Test)
- `tests/unit/submit-action-photo.test.ts` (5/5) — foto, honeypot, cleanup saat DB gagal
- `tests/unit/migration-contract.test.ts` (5/5) — kontrak skema SQL & RLS
- `tests/unit/tracking-code.test.ts` (4/4) — entropi ≥ 60 bit, keunikan 10.000 sampel, hashing
- `tests/unit/photo.test.ts` (3/3) — magic bytes, resize 1600px, WebP, strip EXIF
- `tests/unit/validation.test.ts` (6/6) — validasi Zod form laporan & status
- `tests/unit/status.test.ts` (5/5) — aturan transisi status & catatan wajib
- `tests/unit/coordinates.test.ts` (4/4) — 20 kecamatan Bandar Lampung & proyeksi Web Mercator
- `tests/unit/rate-limit.test.ts` (2/2) — batas frekuensi per namespace/IP
- `tests/unit/admin-insights.test.ts` (1/1) — sanitasi CSV formula injection
- `tests/unit/admin-security.test.ts` (1/1) — otorisasi server action admin
- `tests/unit/local-mode.test.ts` (3/3) — persistensi & sesi mode lokal
- `tests/unit/date-and-channels.test.ts` (3/3) — format waktu WIB & kanal resmi
- `src/test/smoke.test.tsx` (1/1) — render beranda & ilustrasi peta
- `tests/unit/components.test.tsx` (8/8) — komponen UI inti & timeline
- `tests/unit/citizen-flows.test.tsx` (4/4) — alur kirim, konfirmasi, dan lacak warga
- `tests/unit/admin-flows.test.tsx` (5/5) — alur login, detail, dan dialog konfirmasi admin

---

## 5. Audit Kesiapan Deploy Vercel & Keterbatasan

### Langkah Deploy ke Vercel
1. Pastikan branch `main` pada `https://github.com/arnolodonx/LaporKota` sudah terbaru.
2. Buka [vercel.com/new](https://vercel.com/new), login dengan GitHub, lalu **Import** repositori `arnolodonx/LaporKota`.
3. Konfigurasi **Environment Variables** pada Vercel Project Settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_APP_URL` (URL domain Vercel, mis. `https://laporkota.vercel.app`)
4. Jalankan kedua migrasi Supabase secara berurutan pada Supabase SQL Editor.
5. Buat akun admin pertama melalui `npm run admin:create`.
6. Klik **Deploy**. Setelah aktif, verifikasi endpoint `GET /api/health`.

### Keterbatasan yang Didokumentasikan
1. **Persistensi Serverless:** Jangan menjalankan mode lokal (`.laporkota-local/`) di Vercel untuk data permanen karena filesystem serverless bersifat sementara. Konfigurasikan Supabase untuk produksi.
2. **Rate Limiter In-Memory:** `src/lib/rate-limit.ts` cocok untuk single-instance. Untuk trafik tinggi multi-region serverless, disarankan memindahkan backing store ke Upstash Redis.
3. **Tabel `internal_notes` & `audit_logs` di Supabase:** Berjalan penuh pada mode lokal; pada mode Supabase produksi saat ini riwayat perubahan status tersimpan di `status_history` dan memerlukan migrasi tambahan bila tabel catatan internal & log autentikasi terpusat dibutuhkan.
4. **Pengujian E2E & Lighthouse Live:** Belum dijalankan pada URL produksi karena aplikasi belum di-deploy ke domain live.

---

## 6. Kesimpulan Kesiapan Produksi
**Status: READY WITH LIMITATIONS**

Seluruh fitur inti Portal Warga dan Portal Admin, sistem keamanan utama, identitas Lambang Daerah Kota Bandar Lampung resmi, `typecheck`, `lint`, `60/60 test`, dan **production build Next.js 16** telah berhasil lulus verifikasi. Aplikasi siap di-deploy ke Vercel dengan mengikuti checklist environment Supabase di atas.
