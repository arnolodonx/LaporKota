export const COPY = {
  appName: "LaporKota",
  cityLabel: "Bandar Lampung",
  skipToContent: "Lewati ke konten utama",
  nav: {
    home: "Beranda",
    report: "Buat Laporan",
    track: "Lacak Laporan",
    admin: "Admin",
  },
  home: {
    eyebrow: "LAYANAN PENGADUAN FASILITAS PUBLIK",
    heroTitle: "Suaramu untuk Kota yang Lebih Baik.",
    heroDescription:
      "Temukan masalah, laporkan kerusakan fasilitas publik, dan pantau tindak lanjutnya. Bersama, kita wujudkan lingkungan kota yang lebih nyaman dan aman.",
    primaryAction: "Buat Laporan",
    secondaryAction: "Lacak Laporan",
    sampleCodeLabel: "Contoh kode pelacakan",
    sampleCodeValue: "LK-7K3M-9P2R-4W8N",
    howItWorksTitle: "Bagaimana LaporKota Bekerja?",
    howItWorksSubtitle:
      "Tiga langkah sederhana untuk menyampaikan laporan permasalahan fasilitas publik dan memantau statusnya secara transparan.",
    steps: [
      {
        title: "Temukan Masalah",
        description:
          "Identifikasi kerusakan fasilitas publik di sekitar Anda, mulai dari jalan berlubang, lampu jalan padam, hingga saluran tersumbat.",
      },
      {
        title: "Kirim Laporan",
        description:
          "Isi kategori, informasi lokasi yang jelas, deskripsi kondisi, serta unggah foto bukti pendukung bila tersedia.",
      },
      {
        title: "Pantau Perkembangan",
        description:
          "Gunakan kode pelacakan unik tanpa perlu membuat akun untuk mengetahui status terkini dan catatan peninjauan.",
      },
    ],
    categoriesTitle: "Kategori Pengaduan",
    categoriesSubtitle:
      "Pilih jenis permasalahan fasilitas umum di Bandar Lampung yang ingin Anda laporkan.",
    ctaTitle: "Melihat fasilitas publik yang rusak?",
    ctaDescription:
      "Jangan biarkan masalah berlalu begitu saja. Laporkan sekarang dan bantu wujudkan lingkungan kota yang lebih baik.",
    ctaButton: "Buat Laporan Sekarang",
    prototypeTitle: "Informasi Prototipe Akademik",
    prototypeBody:
      "LaporKota dikembangkan sebagai prototipe proyek mata kuliah Pengembangan Proyek Sistem Informasi (PPSI) dan tidak terhubung langsung dengan instansi pemerintah. Untuk pengaduan resmi, silakan gunakan kanal pemerintah berikut:",
  },
  reportForm: {
    pageTitle: "Sampaikan Laporanmu",
    pageSubtitle:
      "Berikan informasi yang jelas agar permasalahan fasilitas publik dapat dipahami dan ditinjau dengan baik.",
    backHome: "Beranda",
    errorSummaryTitle: "Periksa kembali isian berikut:",
    sectionWhat: "Informasi Permasalahan",
    sectionWhere: "Lokasi Kejadian",
    sectionPhoto: "Bukti Pendukung",
    sectionConfirm: "Konfirmasi Laporan",
    categoryLabel: "Kategori masalah",
    titleLabel: "Judul laporan",
    titlePlaceholder: "Contoh: Aspal berlubang di depan pasar",
    descriptionLabel: "Deskripsi kondisi",
    descriptionPlaceholder:
      "Jelaskan kondisi kerusakan, ukuran perkiraan, dan sejak kapan terjadi...",
    kecamatanLabel: "Kecamatan",
    kecamatanPlaceholder: "Pilih kecamatan di Bandar Lampung",
    kelurahanLabel: "Kelurahan (opsional)",
    kelurahanPlaceholder: "Contoh: Labuhan Ratu",
    addressDetailLabel: "Nama jalan atau detail lokasi",
    addressDetailPlaceholder: "Depan minimarket Jl. Z.A. Pagar Alam, sisi arah Rajabasa",
    incidentDateLabel: "Tanggal kejadian (opsional)",
    photoLabel: "Unggah foto bukti (opsional)",
    photoPrivacyHint: "Format JPEG, PNG, atau WebP maksimal 2 MB. Hindari foto wajah dan plat nomor.",
    removePhoto: "Hapus foto",
    confirmCheckbox:
      "Saya menyatakan informasi yang saya sampaikan sesuai dengan kondisi fasilitas publik yang saya temui.",
    submitButton: "Kirim Laporan",
    submittingButton: "Mengirim Laporan…",
    serverError:
      "Laporan belum dapat disimpan karena gangguan sistem. Coba kirim ulang beberapa saat lagi.",
  },
  confirmation: {
    title: "Laporan Berhasil Terkirim",
    subtitle: "Terima kasih telah berkontribusi melaporkan kondisi fasilitas publik di Bandar Lampung.",
    signLabel: "Kode Pelacakan Anda",
    warning:
      "Simpan kode ini sekarang. Kode hanya ditampilkan satu kali dan tidak dapat dipulihkan jika hilang.",
    copyButton: "Salin Kode",
    copiedButton: "Kode Tersalin",
    downloadButton: "Unduh Kode (.txt)",
    prototypeReminder:
      "Pengingat: LaporKota adalah prototipe akademik PPSI dan tidak meneruskan laporan ke dinas atau instansi resmi.",
    trackNow: "Lacak Laporan",
    backHome: "Kembali ke Beranda",
  },
  track: {
    pageTitle: "Pantau Perkembangan Laporan",
    subtitle:
      "Masukkan kode pelacakan untuk mengetahui status dan riwayat peninjauan laporanmu.",
    inputLabel: "Kode pelacakan",
    inputPlaceholder: "LK-XXXX-XXXX-XXXX",
    inputHint: "Tidak peka huruf besar/kecil dan toleran terhadap spasi atau tanda hubung.",
    submitButton: "Lacak Laporan",
    searchingButton: "Mencari…",
    notFoundTitle: "Laporan Tidak Ditemukan",
    notFoundError:
      "Kode pelacakan yang Anda masukkan tidak ditemukan dalam sistem. Periksa kembali penulisan kode lalu coba lagi.",
    invalidFormatError:
      "Format kode pelacakan belum lengkap. Gunakan format LK-XXXX-XXXX-XXXX.",
    systemError: "Pencarian belum dapat diproses. Silakan coba beberapa saat lagi.",
    historyTitle: "Perjalanan & Riwayat Laporan",
    statusGuideTitle: "Memahami Status Laporan",
    nextPossibleLabel: "Tahap berikutnya",
    photoAlt: "Foto lampiran bukti laporan fasilitas publik",
  },
  adminLogin: {
    pageTitle: "Masuk admin LaporKota",
    subtitle: "Masuk dengan akun pengelola untuk meninjau laporan dan memperbarui status.",
    emailLabel: "Email",
    passwordLabel: "Kata sandi",
    showPassword: "Tampilkan",
    hidePassword: "Sembunyikan",
    submitButton: "Masuk",
    submittingButton: "Memeriksa…",
    invalidCredentials: "Email atau kata sandi salah.",
    systemError: "Proses masuk gagal karena gangguan sistem. Coba lagi nanti.",
  },
  adminDashboard: {
    headerTitle: "LaporKota Admin",
    logoutButton: "Keluar",
    searchPlaceholder: "Cari judul laporan…",
    allStatuses: "Semua",
    allCategories: "Semua kategori",
    clearFilters: "Hapus filter",
    emptyTitle: "Belum ada laporan dengan filter ini",
    emptyDescription: "Ubah kata kunci pencarian atau hapus filter untuk melihat seluruh laporan.",
    selectPromptTitle: "Pilih laporan di daftar",
    selectPromptDescription:
      "Pilih salah satu laporan di sebelah kiri untuk memeriksa detail lokasi, foto, dan memperbarui status.",
    backToList: "Kembali ke daftar",
    noteLabel: "Catatan tindak lanjut",
    noteHint:
      "Catatan ini akan dibaca oleh pelapor pada halaman pelacakan. Jangan masukkan data pribadi atau informasi internal sensitif.",
    terminalNotice: "Laporan sudah berstatus akhir dan tidak dapat diubah lagi.",
    confirmTitle: "Konfirmasi penutupan laporan",
    confirmDescription:
      "Status akhir bersifat permanen pada prototipe ini dan tidak dapat diubah kembali setelah disimpan.",
    confirmCancel: "Batal",
    confirmProceed: "Simpan status",
  },
} as const;
