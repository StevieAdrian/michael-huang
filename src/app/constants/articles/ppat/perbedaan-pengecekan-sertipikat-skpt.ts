import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";

type ArticleRecord = Article & ArticleDetail;

export const article: ArticleRecord = {
  id: "16",
  title: "Pengecekan Sertipikat dan SKPT: Perbedaan untuk Persiapan Transaksi Tanah",
  excerpt: "Keduanya sama-sama terkait informasi pertanahan, tetapi pengecekan sertipikat dan SKPT memiliki fungsi serta kebutuhan dokumen yang berbeda.",
  date: "8 Desember 2026",
  category: "Panduan",
  slug: "perbedaan-pengecekan-sertipikat-skpt",
  readTime: "6 menit",
  subtitle: "Memahami layanan yang tepat membantu pembeli dan penjual menyiapkan transaksi properti dengan informasi yang lebih memadai.",
  author: { name: "Tim PPAT Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.", role: "Konsultan Pertanahan" },
  content: [
    { type: "paragraph", text: "Dalam persiapan transaksi tanah, istilah pengecekan sertipikat dan Surat Keterangan Pendaftaran Tanah (SKPT) sering dianggap sama. Padahal, keduanya merupakan layanan yang berbeda. Pilihan layanan perlu disesuaikan dengan tujuan dan tahap transaksi." },
    { type: "heading", text: "Mengapa Verifikasi Tetap Penting" },
    { type: "list", items: ["Memastikan data sertipikat yang diperiksa selaras dengan catatan pertanahan.", "Membantu mengidentifikasi informasi yang perlu ditindaklanjuti sebelum akta dibuat.", "Memberi dasar yang lebih baik bagi para pihak untuk menyiapkan dokumen transaksi.", "Mengurangi risiko keputusan dibuat hanya berdasarkan salinan atau informasi tidak lengkap."] },
    { type: "heading", text: "Siapkan Permohonan Sesuai Kebutuhan" },
    { type: "paragraph", text: "Persyaratan, otoritas pengajuan, dan informasi yang diberikan dapat berbeda. Untuk keperluan persiapan akta peralihan atau pembebanan hak, PPAT dapat membantu menentukan dokumen yang relevan dan mengarahkan proses ke Kantor Pertanahan." },
    { type: "quote", text: "Verifikasi pertanahan bukan tahapan administratif semata; ia adalah bagian dari kehati-hatian sebelum transaksi bernilai besar." },
    { type: "paragraph", text: "Informasi layanan pertanahan dapat diperbarui oleh instansi berwenang. Periksa kebutuhan transaksi Anda secara spesifik bersama PPAT sebelum mengajukan permohonan." },
  ],
  tags: ["Pengecekan Sertipikat", "SKPT", "PPAT", "Transaksi Tanah"],
};
