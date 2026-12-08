import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";

type ArticleRecord = Article & ArticleDetail;

export const article: ArticleRecord = {
  id: "17",
  title: "Persiapan RUPS PT: Dokumen dan Agenda yang Perlu Dirapikan",
  excerpt: "RUPS yang tertata membantu pemegang saham mengambil keputusan berdasarkan agenda, data, dan dokumentasi yang jelas.",
  date: "8 Desember 2026",
  category: "Bisnis",
  slug: "persiapan-rups-pt",
  readTime: "6 menit",
  subtitle: "Persiapan sebelum rapat membuat proses pengambilan keputusan perusahaan lebih efisien dan memudahkan penyusunan risalah atau akta.",
  author: { name: "Kantor Notaris Dr. Michael, S.H., S.T., M.Kn.", role: "Tim Redaksi Notaris" },
  content: [
    { type: "paragraph", text: "RUPS merupakan forum penting bagi pemegang saham untuk membahas keputusan perusahaan. Persiapan yang baik membantu peserta memahami tujuan rapat dan meminimalkan kebutuhan perbaikan dokumen setelah keputusan diambil." },
    { type: "heading", text: "Checklist Sebelum Rapat" },
    { type: "list", items: ["Susun agenda dan bahan keputusan secara jelas.", "Perbarui daftar pemegang saham serta kewenangan pihak yang hadir atau mewakili.", "Siapkan laporan, rancangan keputusan, dan dokumen pendukung yang sesuai agenda.", "Periksa ketentuan anggaran dasar mengenai pemanggilan, kuorum, dan pengambilan suara.", "Koordinasikan keterlibatan notaris jika hasil rapat akan dituangkan dalam akta."] },
    { type: "heading", text: "Catat Proses dan Keputusan" },
    { type: "paragraph", text: "Risalah rapat perlu mencerminkan peserta, agenda, pembahasan yang relevan, dan keputusan yang diambil. Penyimpanan dokumen yang rapi akan membantu perusahaan saat perlu menunjukkan dasar suatu tindakan kepada bank, investor, atau mitra." },
    { type: "quote", text: "RUPS yang baik tidak hanya menghasilkan keputusan, tetapi juga jejak dokumentasi yang dapat dipercaya." },
    { type: "paragraph", text: "Tata cara dan kebutuhan dokumen bergantung pada agenda serta anggaran dasar perseroan. Mintalah arahan notaris sebelum rapat bila keputusan memiliki dampak penting bagi perusahaan." },
  ],
  tags: ["RUPS", "PT", "Notaris", "Tata Kelola Perusahaan"],
};
