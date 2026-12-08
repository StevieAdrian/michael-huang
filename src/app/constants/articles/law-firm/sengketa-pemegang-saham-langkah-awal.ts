import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";

type ArticleRecord = Article & ArticleDetail;

export const article: ArticleRecord = {
  id: "17",
  title: "Sengketa Antar Pemegang Saham: Langkah Awal yang Perlu Disiapkan",
  excerpt: "Saat pemegang saham memiliki perbedaan pandangan, dokumentasi dan komunikasi yang tertata membantu perusahaan menjaga operasional sambil mencari solusi.",
  date: "8 Desember 2026",
  category: "Sengketa Korporasi",
  slug: "sengketa-pemegang-saham-langkah-awal",
  readTime: "7 menit",
  subtitle: "Konflik pemegang saham dapat memengaruhi keputusan direksi, pendanaan, hingga kelangsungan usaha. Ketahui langkah awal untuk memetakan isu secara terukur.",
  author: { name: "Tim Litigasi Michael, Antonius & Co", role: "Litigation & Dispute Resolution Division" },
  content: [
    { type: "paragraph", text: "Perbedaan antara pemegang saham dapat muncul dari pembagian peran, pendanaan, kebijakan dividen, atau arah perusahaan. Reaksi yang terburu-buru sering memperbesar masalah. Langkah pertama adalah memisahkan persoalan bisnis, komunikasi antar pihak, dan dokumen hukum yang mengaturnya." },
    { type: "heading", text: "Dokumen yang Perlu Ditelaah" },
    { type: "list", items: ["Anggaran dasar dan data perseroan yang berlaku.", "Perjanjian pemegang saham atau kesepakatan investasi, bila ada.", "Risalah RUPS, keputusan sirkuler, dan korespondensi terkait isu yang diperselisihkan.", "Catatan kepemilikan saham, setoran modal, serta dokumen transaksi terkait.", "Kontrak utama yang dapat terdampak oleh perubahan kendali atau kebuntuan keputusan."] },
    { type: "heading", text: "Jaga Operasional Sambil Mencari Jalan Keluar" },
    { type: "paragraph", text: "Tentukan siapa yang berwenang mengambil keputusan harian dan catat keputusan penting secara tertulis. Bila komunikasi langsung tidak produktif, perundingan dengan pendamping profesional atau mediasi dapat membantu para pihak membahas pilihan tanpa mengorbankan pelanggan, karyawan, dan aset perusahaan." },
    { type: "quote", text: "Penyelesaian sengketa pemegang saham yang baik dimulai dari fakta dan dokumen yang rapi, bukan dari asumsi." },
    { type: "paragraph", text: "Setiap sengketa memiliki struktur kepemilikan dan bukti yang berbeda. Dapatkan nasihat hukum sebelum mengambil tindakan yang berpotensi mengubah hak pemegang saham atau posisi perusahaan." },
  ],
  tags: ["Sengketa Pemegang Saham", "Hukum Korporat", "RUPS", "Law Firm"],
};
