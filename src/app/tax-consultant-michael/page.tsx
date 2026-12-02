import type { Metadata } from "next";
import { TaxConsultantClientPage } from "./tax-consultant-client";
import { generateOGMetadata, seoConfig } from "@/config/seo-config";
import {
  generateTaxConsultantSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
} from "@/lib/structured-data";
import { StructuredData } from "@/shared/components/StructuredData";
import { taxConsultantFaqs } from "@/app/constants/tax-consultant";

export const metadata: Metadata = {
  title:
    "Michael, Anthony & Co. Tax Consultant | Konsultan Pajak Tingkat C Jakarta",
  description:
    "Michael, Anthony & Co. Tax Consultant — Konsultan Pajak berlisensi resmi Tingkat C (KEP-213/IP.C/PJ/2015) bersama Partner Anthony Sutanto, S.E., Ak., M.Ak., CA. Layanan SPT, Tax Planning, Pemeriksaan & Sengketa Pajak di Jakarta.",
  keywords: [
    "Michael Anthony & Co Tax Consultant",
    "konsultan pajak jakarta",
    "konsultan pajak jakarta barat",
    "konsultan pajak tingkat C",
    "Anthony Sutanto konsultan pajak",
    "jasa konsultan pajak jakarta",
    "tax consultant jakarta",
    "pendampingan pemeriksaan pajak",
    "tax planning jakarta",
    "jasa lapor SPT perusahaan",
    "KEP-213/IP.C/PJ/2015",
  ],
  openGraph: generateOGMetadata(
    "Michael, Anthony & Co. Tax Consultant | Konsultan Pajak Tingkat C Jakarta",
    "Konsultan Pajak berlisensi resmi Tingkat C (KEP-213/IP.C/PJ/2015) bersama Partner Anthony Sutanto, S.E., Ak., M.Ak., CA. Solusi pajak korporasi, PMA & perorangan.",
    `${seoConfig.siteUrl}/og-image.png`,
    `${seoConfig.siteUrl}/tax-consultant-michael`
  ),
  alternates: {
    canonical: `${seoConfig.siteUrl}/tax-consultant-michael`,
  },
};

export default function TaxConsultantPage() {
  const schema = generateTaxConsultantSchema();
  const faqSchema = generateFAQSchema(
    taxConsultantFaqs,
    `${seoConfig.siteUrl}/tax-consultant-michael`
  );

  return (
    <>
      <StructuredData data={schema} />
      <StructuredData data={faqSchema} />
      <StructuredData
        data={generateBreadcrumbSchema([
          { name: "Beranda", url: `${seoConfig.siteUrl}/` },
          {
            name: "Konsultan Pajak",
            url: `${seoConfig.siteUrl}/tax-consultant-michael`,
          },
        ])}
      />
      <TaxConsultantClientPage />
    </>
  );
}
