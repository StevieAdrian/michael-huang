"use client";

import { ArticleDetailPage } from "@/shared/components/article-detail-page";
import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";
import { TAX_CONSULTANT_WHATSAPP_URL } from "@/app/constants/links";

interface TaxConsultantArticleClientPageProps {
  article: ArticleDetail;
  relatedArticles: Article[];
}

export function TaxConsultantArticleClientPage({
  article,
  relatedArticles,
}: TaxConsultantArticleClientPageProps) {
  return (
    <ArticleDetailPage
      article={article}
      relatedArticles={relatedArticles}
      basePath="/tax-consultant-michael"
      breadcrumbLabel="Konsultan Pajak"
      backLabel="Kembali ke Konsultan Pajak"
      cta={{
        title: "Butuh pendampingan pajak & laporan tahunan PT?",
        subtitle:
          "Tim Michael, Anthony & Co. Tax Consultant (Izin Praktik Tingkat C) siap membantu secara terpadu dalam ekosistem One Stop Solution kami.",
        buttonText: "Konsultasi Pajak Sekarang",
        href: TAX_CONSULTANT_WHATSAPP_URL,
      }}
    />
  );
}
