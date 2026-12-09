import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";

export const taxConsultantArticles: Article[] = [
  {
    id: "1",
    title: "PT Belum Laporan Tahunan Kena Sanksi Pemerintah: Apa yang Harus Dilakukan Pengusaha?",
    excerpt:
      "Pemerintah menjatuhkan sanksi administratif bagi Perseroan Terbatas (PT) yang lalai menyampaikan laporan tahunan. Pahami aturan, risiko denda, dan langkah cepat mengatasinya.",
    date: "2 Desember 2026",
    category: "Kepatuhan Pajak & PT",
    slug: "pt-belum-laporan-tahunan-kena-sanksi-pemerintah",
  },
  {
    id: "2",
    title: "Laporan Tahunan PT vs SPT Tahunan Badan: Perbedaan, Batas Waktu & Risiko Sanksi",
    excerpt:
      "Banyak pemilik perusahaan masih menyamakan laporan tahunan perusahaan dengan SPT Tahunan Badan. Simak perbedaannya agar perusahaan terhindar dari sanksi administratif dan pajak.",
    date: "2 Desember 2026",
    category: "SPT Tahunan",
    slug: "perbedaan-laporan-tahunan-pt-dan-spt-tahunan-badan",
  },
  {
    id: "3",
    title: "Menerima SP2DK dari Kantor Pajak? Ini Langkah Aman Menanggapinya",
    excerpt:
      "Surat Permintaan Penjelasan atas Data dan/atau Keterangan (SP2DK) tidak boleh diabaikan. Pelajari prosedur respons yang tepat bersama Konsultan Pajak Tingkat C.",
    date: "2 Desember 2026",
    category: "Pemeriksaan Pajak",
    slug: "cara-menghadapi-sp2dk-kantor-pajak",
  },
  {
    id: "4",
    title: "Persiapan SPT Tahunan Badan: Dokumen yang Perlu Dirapikan Sejak Awal",
    excerpt:
      "Pelaporan SPT Tahunan Badan akan lebih tertib jika laporan keuangan, bukti pendukung, dan data perpajakan disiapkan secara berkala.",
    date: "9 Desember 2026",
    category: "SPT Tahunan",
    slug: "persiapan-dokumen-spt-tahunan-badan",
  },
  {
    id: "5",
    title: "Rekonsiliasi Fiskal: Mengapa Penting Sebelum Menyampaikan SPT Tahunan Badan?",
    excerpt:
      "Laba komersial dan penghitungan pajak tidak selalu sama. Rekonsiliasi fiskal membantu perusahaan menyusun dasar penghitungan PPh secara lebih terukur.",
    date: "9 Desember 2026",
    category: "Kepatuhan Pajak",
    slug: "rekonsiliasi-fiskal-sebelum-spt-tahunan-badan",
  },
];

export const taxConsultantArticleDetails: Record<string, ArticleDetail> = {
  "pt-belum-laporan-tahunan-kena-sanksi-pemerintah": {
    slug: "pt-belum-laporan-tahunan-kena-sanksi-pemerintah",
    category: "Kepatuhan Pajak & PT",
    readTime: "6 menit baca",
    date: "2 Desember 2026",
    title: "PT Belum Laporan Tahunan Kena Sanksi Pemerintah: Apa yang Harus Dilakukan Pengusaha?",
    subtitle:
      "Pemerintah mulai menegakkan sanksi administratif bagi Perseroan Terbatas (PT) yang belum memenuhi kewajiban penyampaian laporan tahunan. Pastikan kepatuhan hukum dan pajak perusahaan Anda terlindungi.",
    author: {
      name: "Anthony Sutanto, S.E., Ak., M.Ak., CA.",
      role: "Partner — Michael, Anthony & Co. Tax Consultant (Izin Praktik Tingkat C)",
    },
    tags: [
      "Laporan Tahunan PT",
      "Sanksi Administratif PT",
      "Kepatuhan Pajak",
      "SPT Tahunan Badan",
      "Konsultan Pajak Jakarta",
    ],
    content: [
      {
        type: "paragraph",
        text: "Penegakan aturan kepatuhan korporasi di Indonesia semakin ketat. Pemerintah secara resmi menjatuhkan sanksi administratif kepada Perseroan Terbatas (PT) yang belum memenuhi kewajiban penyampaian laporan tahunan. Bagi para direksi dan pemilik bisnis, hal ini menjadi pengingat penting bahwa tata kelola perusahaan tidak berhenti setelah akta pendirian dan NIB terbit.",
      },
      {
        type: "heading",
        text: "Apa Itu Laporan Tahunan (Annual Report) PT?",
      },
      {
        type: "paragraph",
        text: "Laporan tahunan adalah dokumen resmi komprehensif yang merangkum aktivitas operasional, tata kelola, serta laporan keuangan perusahaan selama satu tahun buku. Laporan ini disusun oleh Direksi, ditelaah oleh Dewan Komisaris, dan disahkan dalam Rapat Umum Pemegang Saham (RUPS) Tahunan paling lambat 6 bulan setelah tahun buku berakhir.",
      },
      {
        type: "heading",
        text: "Risiko Sanksi Jika Perusahaan Lalai Melapor",
      },
      {
        type: "list",
        items: [
          "Teguran tertulis hingga pembatasan atau pemblokiran akses layanan administrasi badan hukum (AHU / OSS).",
          "Risiko ketidaksesuaian data laporan keuangan yang memicu penerbitan SP2DK atau pemeriksaan dari Direktorat Jenderal Pajak (DJP).",
          "Denda keterlambatan pelaporan SPT Tahunan Badan (Rp1.000.000 per tahun pajak) ditambah sanksi bunga jika terdapat kurang bayar pajak.",
          "Menurunnya kredibilitas perusahaan di mata perbankan, investor, dan mitra bisnis saat proses due diligence atau pengajuan pembiayaan.",
        ],
      },
      {
        type: "quote",
        text: "Kepatuhan laporan tahunan dan pelaporan pajak bukan sekadar formalitas administratif, melainkan fondasi perlindungan hukum bagi Direksi dan pemegang saham perusahaan.",
      },
      {
        type: "heading",
        text: "Langkah Cepat Jika PT Anda Belum Menyampaikan Laporan Tahunan",
      },
      {
        type: "list",
        items: [
          "Audit dan rapikan pembukuan serta laporan keuangan (Neraca dan Laporan Laba Rugi) tahun buku berjalan maupun tahun sebelumnya.",
          "Lakukan rekonsiliasi fiskal agar angka dalam laporan keuangan komersial selaras dengan pelaporan SPT Tahunan PPh Badan.",
          "Siapkan dokumen RUPS Tahunan pengesahan laporan tahunan bersama Notaris agar sah secara hukum perseroan.",
          "Laporkan kewajiban perpajakan (SPT Masa & SPT Tahunan) serta kewajiban pelaporan korporasi melalui sistem resmi pemerintah.",
        ],
      },
      {
        type: "heading",
        text: "Keunggulan One Stop Solution di Ekosistem Michael Huang",
      },
      {
        type: "paragraph",
        text: "Sering kali perusahaan kesulitan karena harus mengurus pembukuan pajak, akta RUPS Notaris, dan aspek hukum korporasi di tempat yang terpisah-pisah. Melalui ekosistem One Stop Solution kami — yang menggabungkan Michael, Anthony & Co. Tax Consultant (Izin Praktik Konsultan Pajak Tingkat C), Notaris & PPAT, serta Michael, Antonius & Co. Law Firm — seluruh kewajiban laporan tahunan, RUPS, dan pajak perusahaan Anda dapat ditangani secara sinkron di bawah satu atap.",
      },
    ],
  },

  "perbedaan-laporan-tahunan-pt-dan-spt-tahunan-badan": {
    slug: "perbedaan-laporan-tahunan-pt-dan-spt-tahunan-badan",
    category: "SPT Tahunan",
    readTime: "5 menit baca",
    date: "2 Desember 2026",
    title: "Laporan Tahunan PT vs SPT Tahunan Badan: Perbedaan, Batas Waktu & Risiko Sanksi",
    subtitle:
      "Jangan sampai tertukar antara kewajiban hukum perseroan (RUPS & Laporan Tahunan) dengan kewajiban perpajakan (SPT Tahunan PPh Badan). Keduanya wajib dipenuhi secara selaras.",
    author: {
      name: "Anthony Sutanto, S.E., Ak., M.Ak., CA.",
      role: "Partner — Michael, Anthony & Co. Tax Consultant (Izin Praktik Tingkat C)",
    },
    tags: [
      "SPT Tahunan Badan",
      "Laporan Keuangan PT",
      "Pajak Perusahaan",
      "Rekonsiliasi Fiskal",
    ],
    content: [
      {
        type: "paragraph",
        text: "Banyak pengusaha pemula mengira bahwa setelah melaporkan SPT Tahunan Badan ke Kantor Pajak, kewajiban tahunan perusahaan sudah sepenuhnya selesai. Padahal, secara hukum dan regulasi bisnis di Indonesia, terdapat dua kewajiban utama yang saling berkaitan namun memiliki dasar hukum dan batas waktu yang berbeda.",
      },
      {
        type: "heading",
        text: "1. SPT Tahunan PPh Badan (Kewajiban Perpajakan)",
      },
      {
        type: "list",
        items: [
          "Dasar hukum: Undang-Undang Ketentuan Umum dan Tata Cara Perpajakan (UU KUP) & UU HPP.",
          "Batas waktu: Paling lambat 4 bulan setelah akhir tahun pajak (30 April untuk tahun buku Januari–Desember).",
          "Isi utama: Laporan keuangan komersial, koreksi/rekonsiliasi fiskal, perhitungan PPh Badan terutang, serta daftar penyusutan dan pemegang saham.",
          "Sanksi keterlambatan: Denda administrasi Rp1.000.000 serta sanksi bunga atas keterlambatan pembayaran pajak kurang bayar.",
        ],
      },
      {
        type: "heading",
        text: "2. Laporan Tahunan PT & RUPS Tahunan (Kewajiban Hukum Perseroan)",
      },
      {
        type: "list",
        items: [
          "Dasar hukum: Undang-Undang Perseroan Terbatas (UU PT) beserta regulasi turunannya.",
          "Batas waktu: Paling lambat 6 bulan setelah tahun buku berakhir.",
          "Isi utama: Laporan keuangan yang diaudit (bila memenuhi syarat wajib audit), laporan kegiatan perseroan, tanggung jawab sosial, dan pengesahan melalui RUPS.",
          "Sanksi ketidakpatuhan: Sanksi administratif dari pemerintah hingga pembatasan akses layanan perizinan dan badan hukum.",
        ],
      },
      {
        type: "quote",
        text: "Data laporan keuangan yang disahkan dalam RUPS harus konsisten dengan lampiran SPT Tahunan Badan. Ketidaksinkronan data adalah salah satu pemicu utama pemeriksaan pajak.",
      },
      {
        type: "paragraph",
        text: "Dengan pendampingan tim konsultan pajak berlisensi Tingkat C bersama Notaris dalam satu ekosistem, perusahaan Anda dapat memastikan laporan keuangan, rekonsiliasi fiskal, SPT Tahunan, hingga berita acara RUPS tersusun rapi tanpa celah risiko.",
      },
    ],
  },

  "cara-menghadapi-sp2dk-kantor-pajak": {
    slug: "cara-menghadapi-sp2dk-kantor-pajak",
    category: "Pemeriksaan Pajak",
    readTime: "5 menit baca",
    date: "2 Desember 2026",
    title: "Menerima SP2DK dari Kantor Pajak? Ini Langkah Aman Menanggapinya",
    subtitle:
      "SP2DK adalah sarana klarifikasi dari Kantor Pelayanan Pajak sebelum melangkah ke tahap pemeriksaan. Penanganan yang tepat sejak awal sangat menentukan hasil akhirnya.",
    author: {
      name: "Anthony Sutanto, S.E., Ak., M.Ak., CA.",
      role: "Partner — Michael, Anthony & Co. Tax Consultant (Izin Praktik Tingkat C)",
    },
    tags: [
      "SP2DK",
      "Pemeriksaan Pajak",
      "Sengketa Pajak",
      "Konsultan Pajak Tingkat C",
    ],
    content: [
      {
        type: "paragraph",
        text: "Menerima surat SP2DK (Surat Permintaan Penjelasan atas Data dan/atau Keterangan) dari Kantor Pelayanan Pajak (KPP) sering kali membuat pemilik usaha panik. Padahal, SP2DK bukanlah surat ketetapan pajak, melainkan undangan klarifikasi atas data yang dimiliki DJP dibandingkan dengan pelaporan SPT Wajib Pajak.",
      },
      {
        type: "heading",
        text: "Langkah Tepat Saat Menerima SP2DK",
      },
      {
        type: "list",
        items: [
          "Perhatikan tenggat waktu: Wajib Pajak umumnya memiliki waktu 14 hari kalender sejak tanggal kirim/terima surat untuk memberikan tanggapan resmi.",
          "Cek dan cocokkan data: Bandingkan poin temuan dalam SP2DK dengan faktur pajak, bukti potong, rekening koran, kontrak bisnis, dan pembukuan perusahaan.",
          "Jangan mengabaikan surat: Tidak merespons SP2DK dapat menyebabkan Account Representative (AR) mengusulkan pemeriksaan pajak penuh.",
          "Siapkan tanggapan tertulis berbasis bukti: Setiap penjelasan harus didukung dokumen akuntansi dan dasar aturan perpajakan yang kuat.",
        ],
      },
      {
        type: "quote",
        text: "Respons SP2DK yang terstruktur dan didukung data pembukuan yang rapi dapat menyelesaikan klarifikasi pajak secara tuntas tanpa harus berlanjut ke sengketa atau pemeriksaan berkepanjangan.",
      },
      {
        type: "paragraph",
        text: "Tim Michael, Anthony & Co. Tax Consultant siap mendampingi perusahaan Anda dalam menganalisis SP2DK, menyusun tanggapan tertulis, hingga mewakili diskusi klarifikasi dengan KPP secara profesional dan sesuai ketentuan hukum perpajakan.",
      },
    ],
  },
  "persiapan-dokumen-spt-tahunan-badan": {
    slug: "persiapan-dokumen-spt-tahunan-badan",
    category: "SPT Tahunan",
    readTime: "6 menit baca",
    date: "9 Desember 2026",
    title: "Persiapan SPT Tahunan Badan: Dokumen yang Perlu Dirapikan Sejak Awal",
    subtitle:
      "Persiapan yang dilakukan sepanjang tahun membantu perusahaan menyusun SPT Tahunan berdasarkan data yang lebih lengkap dan mudah ditelusuri.",
    author: {
      name: "Anthony Sutanto, S.E., Ak., M.Ak., CA.",
      role: "Partner — Michael, Anthony & Co. Tax Consultant (Izin Praktik Tingkat C)",
    },
    tags: [
      "SPT Tahunan Badan",
      "Laporan Keuangan",
      "Coretax DJP",
      "Konsultan Pajak Jakarta",
    ],
    content: [
      {
        type: "paragraph",
        text: "Pelaporan SPT Tahunan Badan bukan pekerjaan yang idealnya dimulai ketika tenggat sudah dekat. Data transaksi, pembukuan, dan bukti pendukung yang dirapikan secara berkala membuat proses pelaporan lebih terkendali serta membantu manajemen melihat isu lebih awal.",
      },
      {
        type: "heading",
        text: "Dokumen Dasar yang Perlu Disiapkan",
      },
      {
        type: "list",
        items: [
          "Laporan keuangan sesuai pembukuan perusahaan, termasuk neraca dan laporan laba rugi.",
          "Rekap penghasilan, biaya, aset, utang, serta transaksi yang relevan untuk tahun pajak yang dilaporkan.",
          "Bukti pemotongan atau pemungutan pajak dan dokumen pembayaran pajak terkait.",
          "Dokumen pendukung sesuai profil perusahaan, misalnya kontrak, daftar nominatif, atau bukti transaksi tertentu.",
          "Akses akun dan otorisasi yang diperlukan untuk pelaporan melalui sistem DJP yang berlaku.",
        ],
      },
      {
        type: "heading",
        text: "Susun Alur Review Sebelum Disampaikan",
      },
      {
        type: "paragraph",
        text: "Cocokkan angka laporan dengan pembukuan dan data perpajakan sebelum pengisian dimulai. Tentukan penanggung jawab untuk mengumpulkan dokumen, menelaah penghitungan, dan menyetujui pelaporan. Dokumentasi yang rapi juga memudahkan perusahaan menjawab pertanyaan pada masa mendatang.",
      },
      {
        type: "quote",
        text: "SPT yang tertib berawal dari pembukuan yang konsisten, bukan dari pengisian formulir pada menit terakhir.",
      },
      {
        type: "paragraph",
        text: "Kebutuhan lampiran dan proses pelaporan dapat berbeda menurut sektor, transaksi, serta ketentuan yang berlaku. Periksa panduan terbaru DJP dan dapatkan pendampingan profesional untuk kondisi perusahaan Anda.",
      },
    ],
  },
  "rekonsiliasi-fiskal-sebelum-spt-tahunan-badan": {
    slug: "rekonsiliasi-fiskal-sebelum-spt-tahunan-badan",
    category: "Kepatuhan Pajak",
    readTime: "6 menit baca",
    date: "9 Desember 2026",
    title: "Rekonsiliasi Fiskal: Mengapa Penting Sebelum Menyampaikan SPT Tahunan Badan?",
    subtitle:
      "Rekonsiliasi fiskal membantu perusahaan menjelaskan penyesuaian dari laporan laba rugi komersial menuju penghitungan penghasilan kena pajak.",
    author: {
      name: "Anthony Sutanto, S.E., Ak., M.Ak., CA.",
      role: "Partner — Michael, Anthony & Co. Tax Consultant (Izin Praktik Tingkat C)",
    },
    tags: [
      "Rekonsiliasi Fiskal",
      "SPT Tahunan Badan",
      "PPh Badan",
      "Kepatuhan Pajak",
    ],
    content: [
      {
        type: "paragraph",
        text: "Laporan keuangan komersial disusun untuk menggambarkan kinerja perusahaan, sedangkan penghitungan pajak mengikuti ketentuan perpajakan. Karena dasar dan perlakuannya dapat berbeda, perusahaan perlu menyusun rekonsiliasi fiskal sebelum menentukan penghasilan kena pajak dalam SPT Tahunan Badan.",
      },
      {
        type: "heading",
        text: "Apa yang Ditelaah dalam Rekonsiliasi",
      },
      {
        type: "list",
        items: [
          "Penghasilan yang memiliki perlakuan perpajakan berbeda dari pencatatan komersial.",
          "Biaya yang perlu diuji kelengkapan bukti, keterkaitan usaha, dan perlakuan fiskalnya.",
          "Perbedaan waktu pengakuan antara pembukuan dan ketentuan perpajakan.",
          "Penyusutan, amortisasi, transaksi pihak berelasi, serta pos lain yang relevan dengan profil perusahaan.",
        ],
      },
      {
        type: "heading",
        text: "Bangun Kertas Kerja yang Mudah Ditelusuri",
      },
      {
        type: "paragraph",
        text: "Setiap penyesuaian sebaiknya memiliki penjelasan dan dokumen pendukung. Kertas kerja yang rapi membantu tim memahami asal angka, memudahkan proses review, dan mengurangi risiko data SPT tidak konsisten dengan pembukuan perusahaan.",
      },
      {
        type: "quote",
        text: "Rekonsiliasi fiskal adalah jembatan antara laporan keuangan perusahaan dan dasar penghitungan pajaknya.",
      },
      {
        type: "paragraph",
        text: "Perlakuan pajak bergantung pada fakta transaksi dan ketentuan yang berlaku pada tahun pajak bersangkutan. Konsultasikan penyesuaian yang material dengan konsultan pajak sebelum SPT disampaikan.",
      },
    ],
  },
};
