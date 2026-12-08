/**
 * Dynamic Sitemap Generation — Pure Legal & Tax Authority (www.michaelhuang.id)
 * Non-legal business units are indexed separately on https://business.michaelhuang.id/sitemap.xml
 */

import { MetadataRoute } from "next";
import { seoConfig } from "@/config/seo-config";
import { latestDate, parseIndoDate } from "@/app/utils/parse-date";
import { lawConsultingArticles } from "@/app/constants/law-consulting-articles";
import { lawFirmArticles } from "@/app/constants/law-firm-articles";
import { notarisArticles } from "@/app/constants/notaris-articles";
import { ppatArticles } from "@/app/constants/ppat-articles";
import { taxConsultantArticles } from "@/app/constants/tax-consultant-articles";

const articleSections = [
  { base: "/notaris-michael", articles: notarisArticles },
  { base: "/ppat-michael", articles: ppatArticles },
  { base: "/law-firm-michael", articles: lawFirmArticles },
  { base: "/tax-consultant-michael", articles: taxConsultantArticles },
  { base: "/law-consulting-michael", articles: lawConsultingArticles },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = seoConfig.siteUrl;

  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/notaris-michael`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/ppat-michael`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/law-firm-michael`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tax-consultant-michael`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/law-consulting-michael`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/indonesia-legal-faq`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const articleRoutes = articleSections.flatMap(({ base, articles }) => [
    {
      url: `${baseUrl}${base}/artikel`,
      lastModified: latestDate(articles),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...articles.map((article) => ({
      url: `${baseUrl}${base}/artikel/${article.slug}`,
      lastModified: parseIndoDate(article.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]);

  return [...routes, ...articleRoutes];
}
