import type { Metadata } from "next";
import { LawFirmClientPage } from "./law-firm-client";
import { generateOGMetadata, seoConfig } from "@/config/seo-config";
import { generateLegalServiceSchema , generateBreadcrumbSchema } from "@/lib/structured-data";
import { StructuredData } from "@/shared/components/StructuredData";

export const metadata: Metadata = {
  title: "Michael, Antonius & Co. Law Firm Jakarta | Pengacara Korporasi & Litigasi",
  description:
    "Michael, Antonius & Co. Law Firm — Firma hukum profesional di Jakarta dengan Managing Partner Antonius Edwin, S.H. (NIA 17.02077) dan Partner Yohanes Martien, S.H., M.Kn. (NIA 24.01528). Menangani hukum korporasi, litigasi perdata & komersial, M&A, properti, dan keluarga.",
  keywords: [
    "Michael Antonius & Co Law Firm",
    "law firm jakarta",
    "pengacara jakarta",
    "pengacara korporasi jakarta",
    "litigasi perdata jakarta",
    "konsultasi hukum jakarta",
    "pengacara bisnis jakarta",
    "firma hukum jakarta barat",
    "Antonius Edwin S.H.",
    "Yohanes Martien S.H. M.Kn.",
    "Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D. pengacara",
    "hukum korporasi jakarta",
  ],
  openGraph: generateOGMetadata(
    "Michael, Antonius & Co. Law Firm Jakarta | Pengacara Korporasi & Litigasi",
    "Michael, Antonius & Co. Law Firm — Firma hukum profesional di Jakarta. Menangani hukum korporasi, litigasi perdata & komersial, merger & akuisisi (M&A), hukum properti, dan hukum keluarga.",
    `${seoConfig.siteUrl}/og-image.png`,
    `${seoConfig.siteUrl}/law-firm-michael`
  ),
  alternates: {
    canonical: `${seoConfig.siteUrl}/law-firm-michael`,
  },
};

export default function LawFirmPage() {
  const schema = generateLegalServiceSchema({
    name: "Law Firm Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
    description: "Professional legal firm specializing in corporate and litigations.",
    url: `${seoConfig.siteUrl}/law-firm-michael`,
  });

  return (
    <>
      <StructuredData data={schema} />
      <StructuredData data={generateBreadcrumbSchema([{ name: "Beranda", url: "https://www.michaelhuang.id/" }, { name: "Law Firm", url: "https://www.michaelhuang.id/law-firm-michael" }])} />
      <LawFirmClientPage />
    </>
  );
}
