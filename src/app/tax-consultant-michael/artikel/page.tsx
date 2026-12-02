import type { Metadata } from "next";
import { AllArticlesPage } from "@/shared/components/all-articles-page";
import { taxConsultantArticles } from "@/app/constants/tax-consultant-articles";
import { seoConfig } from "@/config/seo-config";

export const metadata: Metadata = {
  title: "Semua Artikel Konsultan Pajak | Michael, Anthony & Co. Tax Consultant",
  description:
    "Kumpulan artikel dan wawasan perpajakan seputar laporan tahunan PT, SPT Tahunan Badan, SP2DK, tax planning, dan kepatuhan pajak perusahaan di Indonesia.",
  alternates: {
    canonical: `${seoConfig.siteUrl}/tax-consultant-michael/artikel`,
  },
};

export default function TaxConsultantAllArticlesPage() {
  return (
    <AllArticlesPage
      articles={taxConsultantArticles}
      basePath="/tax-consultant-michael"
      title="Semua Artikel Konsultan Pajak"
      description="Wawasan perpajakan terbaru seputar laporan tahunan PT, SPT Tahunan, SP2DK, dan strategi kepatuhan pajak korporasi."
      breadcrumbLabel="Konsultan Pajak"
      backLabel="Kembali ke Konsultan Pajak"
      sectionLabel="Konsultan Pajak"
    />
  );
}
