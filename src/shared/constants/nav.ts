const BUSINESS_URL = "https://business.michaelhuang.id";

export const legalNavItems = [
  { name: "Law Firm", footerName: "Law Firm Jakarta", path: "/law-firm-michael" },
  { name: "Konsultan Pajak", footerName: "Konsultan Pajak (Tax)", path: "/tax-consultant-michael" },
  { name: "Notaris", footerName: "Notaris Jakarta Barat", path: "/notaris-michael" },
  { name: "PPAT", footerName: "PPAT Jakarta Barat", path: "/ppat-michael" },
  { name: "Konsultasi Hukum", footerName: "Konsultasi Hukum", path: "/law-consulting-michael" },
  { name: "FAQ Hukum", footerName: "FAQ Hukum Indonesia", path: "/indonesia-legal-faq" },
];

export const navItems = [
  { name: "Hub", path: "/" },
  { name: "Kost", path: `${BUSINESS_URL}/kost-gemini-koolkost` },
  { name: "Warteg", path: `${BUSINESS_URL}/warteg-gemini` },
  { name: "Franchise", path: `${BUSINESS_URL}/franchise-michael` },
  { name: "Gereja", path: `${BUSINESS_URL}/glory-ministry-church` },
  { name: "Musik", path: `${BUSINESS_URL}/musik-production-michael` },
  { name: "Podcast", path: `${BUSINESS_URL}/podcast-michael` },
  { name: "MH Aesthetic", path: `${BUSINESS_URL}/mh-clinic` },
  { name: "Web Agency", path: `${BUSINESS_URL}/software-house-michael` },
  { name: "Tailor", path: `${BUSINESS_URL}/tailor-michael` },
];

export const mainNavItems = navItems.slice(1);
export const footerNavItems = mainNavItems;
