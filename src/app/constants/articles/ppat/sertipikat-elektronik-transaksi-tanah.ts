import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";

type ArticleRecord = Article & ArticleDetail;

export const article: ArticleRecord = {
  id: "17",
  title: "Sertipikat Elektronik dalam Transaksi Tanah: Hal yang Perlu Diperiksa",
  excerpt: "Digitalisasi layanan pertanahan membuat pemilik dan calon pembeli perlu memahami dokumen, akses informasi, serta proses verifikasi yang sesuai.",
  date: "8 Desember 2026",
  category: "Transaksi Properti",
  slug: "sertipikat-elektronik-transaksi-tanah",
  readTime: "6 menit",
  subtitle: "Sertipikat elektronik merupakan bagian dari modernisasi layanan pertanahan. Dalam transaksi, kehati-hatian terhadap data dan proses tetap diperlukan.",
  author: { name: "Tim PPAT Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.", role: "Konsultan Pertanahan" },
  content: [
    { type: "paragraph", text: "Peralihan layanan pertanahan ke sistem elektronik memberi kemudahan dalam pemantauan dan layanan tertentu. Namun, kemudahan digital tidak menggantikan pemeriksaan yuridis dan fisik yang dibutuhkan sebelum transaksi tanah dilakukan." },
    { type: "heading", text: "Langkah Kehati-hatian dalam Persiapan" },
    { type: "list", items: ["Pastikan identitas para pihak dan dasar kepemilikan dapat diverifikasi.", "Gunakan jalur layanan resmi untuk memeriksa informasi bidang dan status proses.", "Cocokkan informasi dokumen dengan objek tanah, batas bidang, dan kondisi yang diketahui para pihak.", "Pastikan pengurusan dilakukan oleh pihak yang berwenang serta simpan bukti komunikasi dan dokumen.", "Jangan melakukan pembayaran hanya berdasarkan gambar atau file yang dikirim tanpa verifikasi proses yang semestinya."] },
    { type: "heading", text: "Peran PPAT" },
    { type: "paragraph", text: "PPAT membantu para pihak memahami dokumen dan tahapan yang diperlukan dalam akta peralihan atau pembebanan hak. Kebutuhan tiap transaksi dapat berbeda menurut jenis hak, objek, serta kondisi dokumennya." },
    { type: "quote", text: "Format dokumen dapat berubah menjadi elektronik, tetapi prinsip kehati-hatian dalam transaksi tanah tetap sama." },
    { type: "paragraph", text: "Untuk transaksi tertentu, mintalah penjelasan langsung mengenai dokumen dan prosedur yang diperlukan agar keputusan dibuat berdasarkan informasi yang memadai." },
  ],
  tags: ["Sertipikat Elektronik", "PPAT", "Transaksi Tanah", "ATR BPN"],
};
