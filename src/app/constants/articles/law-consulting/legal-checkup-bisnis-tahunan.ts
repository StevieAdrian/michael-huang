import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";

type ArticleRecord = Article & ArticleDetail;

export const article: ArticleRecord = {
  id: "16",
  title: "Legal Checkup Tahunan untuk Bisnis yang Bertumbuh",
  excerpt: "Pemeriksaan legal berkala membantu perusahaan melihat dokumen, perizinan, dan kontrak yang perlu dirapikan sebelum menjadi risiko operasional.",
  date: "8 Desember 2026",
  category: "Kepatuhan Hukum",
  slug: "legal-checkup-bisnis-tahunan",
  readTime: "6 menit",
  subtitle: "Seiring bisnis berkembang, dokumen yang dulu memadai belum tentu tetap sesuai. Legal checkup memberi peta prioritas yang lebih jelas bagi manajemen.",
  author: { name: "Tim Konsultasi Hukum Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.", role: "Corporate Legal Consultant" },
  content: [
    { type: "paragraph", text: "Pertumbuhan usaha biasanya diikuti cabang baru, karyawan tambahan, vendor baru, atau produk digital. Perubahan ini dapat membuat dokumen dan proses lama tidak lagi sejalan dengan operasional. Legal checkup membantu perusahaan mengevaluasi area penting secara terstruktur." },
    { type: "heading", text: "Area Pemeriksaan yang Umum" },
    { type: "list", items: ["Data perseroan, kewenangan penandatanganan, serta keputusan korporasi yang perlu diperbarui.", "Perizinan dan kewajiban pelaporan yang relevan dengan kegiatan usaha.", "Kontrak dengan pelanggan, vendor, karyawan, dan mitra strategis.", "Pengelolaan merek, materi promosi, data pribadi, dan aset digital.", "Prosedur internal untuk persetujuan, penyimpanan dokumen, dan penanganan keluhan."] },
    { type: "heading", text: "Hasil yang Dicari" },
    { type: "paragraph", text: "Tujuannya bukan mencari kesalahan, melainkan membuat daftar risiko dan tindakan yang realistis. Prioritaskan isu yang berdampak besar terhadap izin, arus kas, aset, atau hubungan dengan pelanggan. Tetapkan penanggung jawab dan tenggat agar temuan tidak berhenti sebagai laporan." },
    { type: "quote", text: "Kepatuhan yang baik dibangun melalui kebiasaan meninjau, memperbarui, dan mendokumentasikan keputusan bisnis." },
    { type: "paragraph", text: "Ruang lingkup legal checkup sebaiknya disesuaikan dengan industri dan tahap perusahaan. Konsultasikan kondisi spesifik perusahaan sebelum menentukan tindakan hukum." },
  ],
  tags: ["Legal Checkup", "Kepatuhan Hukum", "Bisnis", "Manajemen Risiko"],
};
