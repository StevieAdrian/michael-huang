import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";

type ArticleRecord = Article & ArticleDetail;

export const article: ArticleRecord = {
  id: "17",
  title: "Kebijakan Privasi Website Bisnis: Dasar yang Perlu Disiapkan",
  excerpt: "Website yang mengumpulkan data pengunjung perlu menjelaskan data apa yang diproses, untuk tujuan apa, dan bagaimana pengunjung dapat menghubungi bisnis Anda.",
  date: "8 Desember 2026",
  category: "Data Pribadi",
  slug: "kebijakan-privasi-website-bisnis",
  readTime: "6 menit",
  subtitle: "Formulir kontak, newsletter, dan analitik website dapat memproses data. Kebijakan privasi yang jelas membantu membangun kepercayaan serta disiplin internal.",
  author: { name: "Tim Konsultasi Hukum Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.", role: "Corporate Legal Consultant" },
  content: [
    { type: "paragraph", text: "Kebijakan privasi bukan sekadar halaman pelengkap di footer. Dokumen ini adalah cara bisnis menjelaskan praktik pengelolaan data kepada pengunjung. Isi kebijakan harus mencerminkan fitur yang benar-benar digunakan, bukan mengambil template yang tidak sesuai." },
    { type: "heading", text: "Informasi yang Perlu Dipetakan" },
    { type: "list", items: ["Jenis data yang dikumpulkan melalui formulir, akun, cookie, atau layanan pihak ketiga.", "Tujuan pemrosesan, seperti menindaklanjuti pertanyaan, mengirim informasi, atau meningkatkan layanan.", "Pihak yang dapat menerima data dan alasan keterlibatan mereka.", "Cara penyimpanan, pengamanan, dan periode peninjauan data.", "Kontak yang dapat dihubungi pengunjung untuk pertanyaan atau permintaan terkait data."] },
    { type: "heading", text: "Selaraskan dengan Praktik Teknis" },
    { type: "paragraph", text: "Bicarakan dengan tim teknologi dan pemasaran sebelum menerbitkan kebijakan. Pastikan formulir, persetujuan, pengaturan akses, dan vendor digital berjalan sesuai penjelasan yang diberikan kepada pengguna." },
    { type: "quote", text: "Transparansi terhadap data dimulai dari memahami alur data di bisnis sendiri." },
    { type: "paragraph", text: "Kewajiban dapat berbeda berdasarkan jenis layanan dan data yang diproses. Lakukan penilaian hukum yang sesuai sebelum menerapkan kebijakan pada operasional bisnis Anda." },
  ],
  tags: ["Kebijakan Privasi", "Data Pribadi", "Website Bisnis", "Kepatuhan"],
};
