import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";

type ArticleRecord = Article & ArticleDetail;

export const article: ArticleRecord = {
  id: "16",
  title: "Perubahan Anggaran Dasar PT: Kapan Perlu Akta Notaris?",
  excerpt: "Ketika identitas, modal, kegiatan usaha, atau struktur perseroan berubah, perusahaan perlu memastikan keputusan dan dokumennya ditangani dengan tepat.",
  date: "8 Desember 2026",
  category: "Bisnis",
  slug: "perubahan-anggaran-dasar-pt",
  readTime: "6 menit",
  subtitle: "Anggaran dasar adalah dasar pengaturan perseroan. Memahami perubahan yang direncanakan membantu direksi dan pemegang saham menyiapkan proses dengan lebih tertib.",
  author: { name: "Kantor Notaris Dr. Michael, S.H., S.T., M.Kn.", role: "Tim Redaksi Notaris" },
  content: [
    { type: "paragraph", text: "Perusahaan yang berkembang dapat mengubah nama, alamat, modal, kegiatan usaha, atau susunan organ perseroan. Karena berkaitan dengan dasar perseroan, perubahan perlu diputuskan dan didokumentasikan menurut ketentuan yang berlaku." },
    { type: "heading", text: "Contoh Perubahan yang Perlu Dipetakan" },
    { type: "list", items: ["Nama dan domisili perseroan.", "Maksud, tujuan, serta kegiatan usaha.", "Struktur modal dan komposisi pemegang saham.", "Pengaturan kewenangan direksi dan komisaris.", "Ketentuan lain dalam anggaran dasar yang hendak diperbarui."] },
    { type: "heading", text: "Persiapkan Keputusan dan Data Pendukung" },
    { type: "paragraph", text: "Sebelum rapat atau keputusan sirkuler dibuat, pastikan data pemegang saham, persentase suara, dan agenda perubahan sudah jelas. Notaris membantu menuangkan keputusan dalam akta serta menangani proses administrasi yang diperlukan sesuai jenis perubahan." },
    { type: "quote", text: "Perubahan yang terdokumentasi dengan benar memberi kepastian bagi perusahaan, pemegang saham, dan mitra bisnis." },
    { type: "paragraph", text: "Jenis perubahan dan proses administrasinya dapat berbeda. Konsultasikan rencana perusahaan dengan notaris agar dokumen dan langkah yang diambil sesuai keadaan perseroan." },
  ],
  tags: ["Anggaran Dasar PT", "Notaris", "Perubahan PT", "Akta Perusahaan"],
};
