/**
 * SEO Configuration & Constants
 * Central place for all SEO-related settings
 */

export const seoConfig = {
  // Site-wide information
  siteName: "Notaris, PPAT, Law Firm & Consulting di Jakarta | Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.michaelhuang.id",
  description:
    "Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D. — Kantor Notaris Jakarta Barat, PPAT resmi, Law Firm & Konsultan Pajak Tingkat C. Layanan akta autentik, pendirian PT/CV/PMA, AJB & balik nama properti, litigasi korporat, dan kepatuhan pajak.",

  // Social Media
  social: {
    twitter: "@michaelhuang",
    linkedIn: "https://www.linkedin.com/in/michaelshstmkn/",
    facebook: "https://facebook.com/michaelhuangofficial",
    youtube: "https://www.youtube.com/@michaelhuangofficial2022"
  },

  // Author/Organization
  author: {
    name: "Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
    email: "contact@michaelhuang.id",
  },

  // Review & Rating Data
  reviewData: {
    ratingValue: "5.0",
    reviewCount: "691",
    bestRating: "5",
    worstRating: "1",
  },

  // JSON-LD Organization Schema
  organization: {
    name: "Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
    logo: "https://www.michaelhuang.id/images/mich-logo-transparent.png",
    url: "https://www.michaelhuang.id",
    sameAs: [
      "https://facebook.com/michaelhuangofficial",
      "https://www.youtube.com/@michaelhuangofficial2022"
    ],
  },

  // Keywords & Topics (100% focused on Legal, Notary, PPAT & Tax authority)
  primaryKeywords: [
    "Notaris Jakarta Barat",
    "Notaris Jakarta",
    "Jasa Notaris Jakarta Barat",
    "Kantor Notaris Jakarta Barat",
    "PPAT Jakarta Barat",
    "PPAT Jakarta",
    "Balik Nama Sertifikat",
    "Akta Jual Beli Tanah",
    "Pendirian PT Jakarta Barat",
    "Law Firm Jakarta",
    "Michael Antonius & Co Law Firm",
    "Pengacara Jakarta",
    "Konsultan Pajak Jakarta Barat",
    "Konsultan Pajak Tingkat C",
    "Michael Anthony & Co Tax Consultant",
    "Legal Consultant Jakarta",
    "Law Consulting Jakarta",
    "Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
  ] as const,

  // Verification codes
  verification: {
    google: "iyBFpyUPLalkQuyv8chODEcQTA2eWa-gZcV1Hph5UVc",
  },

  // Tag Manager
  gtmId: "GTM-5FKJ4C6J",

  // For structured data
  type: "Person", // The main website is a personal brand/hub
} as const;

/**
 * Generate Open Graph metadata
 */
export function generateOGMetadata(
  title: string,
  description: string,
  image?: string,
  url?: string
) {
  return {
    title,
    description,
    url: url || seoConfig.siteUrl,
    siteName: seoConfig.siteName,
    images: [
      {
        url: image || `${seoConfig.siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
    type: "website" as const,
  };
}

/**
 * Generate Twitter Card metadata
 */
export function generateTwitterMetadata(title: string, description: string) {
  return {
    card: "summary_large_image" as const,
    title,
    description,
    creator: seoConfig.social.twitter,
  };
}
