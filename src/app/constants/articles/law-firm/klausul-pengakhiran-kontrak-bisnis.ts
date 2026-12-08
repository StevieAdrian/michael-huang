import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";

type ArticleRecord = Article & ArticleDetail;

export const article: ArticleRecord = {
  id: "16",
  title: "Klausul Pengakhiran Kontrak Bisnis: Poin yang Perlu Diperiksa",
  excerpt: "Ketentuan pengakhiran yang jelas membantu para pihak memahami kapan kerja sama dapat diakhiri dan apa yang harus diselesaikan setelahnya.",
  date: "8 Desember 2026",
  category: "Kontrak Bisnis",
  slug: "klausul-pengakhiran-kontrak-bisnis",
  readTime: "6 menit",
  subtitle: "Pengakhiran kontrak bukan sekadar berhenti bekerja sama. Ketentuannya perlu mengatur alasan, pemberitahuan, kewajiban yang masih berjalan, dan serah terima.",
  author: { name: "Tim Litigasi Michael, Antonius & Co", role: "Litigation & Dispute Resolution Division" },
  content: [
    { type: "paragraph", text: "Kerja sama yang dimulai dengan baik tetap perlu memiliki jalan keluar yang tertata. Tanpa klausul pengakhiran yang jelas, perbedaan ekspektasi ketika hubungan bisnis berhenti dapat berkembang menjadi sengketa mengenai pembayaran, data, barang, atau pekerjaan yang belum selesai." },
    { type: "heading", text: "Hal yang Sebaiknya Diatur" },
    { type: "list", items: ["Alasan pengakhiran, termasuk pelanggaran material, keadaan memaksa, atau kesepakatan bersama.", "Masa pemberitahuan tertulis dan kesempatan memperbaiki pelanggaran bila relevan.", "Status pekerjaan, tagihan, barang, data, dan dokumen pada tanggal berakhirnya kerja sama.", "Kewajiban yang tetap berlaku, seperti kerahasiaan, perlindungan data, atau penyelesaian pembayaran.", "Mekanisme penyelesaian perselisihan bila para pihak berbeda pandangan mengenai pengakhiran."] },
    { type: "heading", text: "Bedakan Pengakhiran dan Pembatalan" },
    { type: "paragraph", text: "Istilah dan akibat hukumnya perlu disesuaikan dengan hubungan serta dokumen yang digunakan. Karena itu, jangan hanya menyalin ketentuan dari kontrak lain. Periksa apakah jadwal proyek, skema pembayaran, dan tanggung jawab para pihak benar-benar tercermin di dalamnya." },
    { type: "quote", text: "Klausul pengakhiran yang baik melindungi hubungan bisnis saat kerja sama berjalan maupun saat harus berakhir." },
    { type: "paragraph", text: "Sebelum menandatangani kontrak bernilai penting, lakukan review terhadap skenario berhenti bekerja sama. Konsultasi hukum diperlukan untuk menilai ketentuan berdasarkan fakta transaksi dan posisi masing-masing pihak." },
  ],
  tags: ["Kontrak Bisnis", "Pengakhiran Kontrak", "Manajemen Risiko", "Law Firm"],
};
