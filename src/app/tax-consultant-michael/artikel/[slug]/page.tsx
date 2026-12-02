import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TaxConsultantArticleClientPage } from "./article-client";
import {
  taxConsultantArticleDetails,
  taxConsultantArticles,
} from "@/app/constants/tax-consultant-articles";
import { seoConfig } from "@/config/seo-config";
import { ArticleStructuredData } from "@/shared/components/article-structured-data";

interface TaxConsultantArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: TaxConsultantArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = taxConsultantArticleDetails[slug];

  if (!article) {
    return {
      title: "Artikel Konsultan Pajak | Michael, Anthony & Co. Tax Consultant",
      description:
        "Artikel dan edukasi perpajakan dari Michael, Anthony & Co. Tax Consultant.",
    };
  }

  return {
    title: `${article.title} | Konsultan Pajak | Michael Huang`,
    description: article.subtitle,
    alternates: {
      canonical: `${seoConfig.siteUrl}/tax-consultant-michael/artikel/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  return taxConsultantArticles.map((article) => ({ slug: article.slug }));
}

export default async function TaxConsultantArticlePage({
  params,
}: TaxConsultantArticlePageProps) {
  const { slug } = await params;
  const article = taxConsultantArticleDetails[slug];

  if (!article) {
    notFound();
  }

  const relatedArticles = taxConsultantArticles
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <ArticleStructuredData
        article={article}
        basePath="/tax-consultant-michael"
        sectionLabel="Konsultan Pajak"
      />
      <TaxConsultantArticleClientPage
        article={article}
        relatedArticles={relatedArticles}
      />
    </>
  );
}
