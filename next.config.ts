import type { NextConfig } from "next";

const BUSINESS_URL = "https://business.michaelhuang.id";

const nextConfig: NextConfig = {
  /* SEO & Performance Optimizations */
  compress: true,

  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    minimumCacheTTL: 60,
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value:
              "geolocation=(), microphone=(), camera=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()",
          },
        ],
      },
      {
        source: "/static/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // Enforce canonical www host
      {
        source: "/:path*",
        has: [{ type: "host", value: "michaelhuang.id" }],
        destination: "https://www.michaelhuang.id/:path*",
        permanent: true,
      },

      // Legal & Tax short aliases (stay on www.michaelhuang.id)
      { source: "/notaris/:path*", destination: "/notaris-michael/:path*", permanent: true },
      { source: "/ppat/:path*", destination: "/ppat-michael/:path*", permanent: true },
      { source: "/law-firm/:path*", destination: "/law-firm-michael/:path*", permanent: true },
      { source: "/law-consulting/:path*", destination: "/law-consulting-michael/:path*", permanent: true },
      { source: "/tax-consultant/:path*", destination: "/tax-consultant-michael/:path*", permanent: true },
      { source: "/konsultan-pajak/:path*", destination: "/tax-consultant-michael/:path*", permanent: true },

      // 301 Permanent Redirects for non-legal modules moved to business.michaelhuang.id
      { source: "/kost-gemini-koolkost/:path*", destination: `${BUSINESS_URL}/kost-gemini-koolkost/:path*`, permanent: true },
      { source: "/kost/:path*", destination: `${BUSINESS_URL}/kost-gemini-koolkost/:path*`, permanent: true },
      { source: "/warteg-gemini/:path*", destination: `${BUSINESS_URL}/warteg-gemini/:path*`, permanent: true },
      { source: "/warteg/:path*", destination: `${BUSINESS_URL}/warteg-gemini/:path*`, permanent: true },
      { source: "/franchise-michael/:path*", destination: `${BUSINESS_URL}/franchise-michael/:path*`, permanent: true },
      { source: "/glory-ministry-church/:path*", destination: `${BUSINESS_URL}/glory-ministry-church/:path*`, permanent: true },
      { source: "/gereja/:path*", destination: `${BUSINESS_URL}/glory-ministry-church/:path*`, permanent: true },
      { source: "/musik-production-michael/:path*", destination: `${BUSINESS_URL}/musik-production-michael/:path*`, permanent: true },
      { source: "/music/:path*", destination: `${BUSINESS_URL}/musik-production-michael/:path*`, permanent: true },
      { source: "/musik/:path*", destination: `${BUSINESS_URL}/musik-production-michael/:path*`, permanent: true },
      { source: "/podcast-michael/:path*", destination: `${BUSINESS_URL}/podcast-michael/:path*`, permanent: true },
      { source: "/podcast/:path*", destination: `${BUSINESS_URL}/podcast-michael/:path*`, permanent: true },
      { source: "/mh-clinic/:path*", destination: `${BUSINESS_URL}/mh-clinic/:path*`, permanent: true },
      { source: "/mh-aesthetic-clinic/:path*", destination: `${BUSINESS_URL}/mh-clinic/:path*`, permanent: true },
      { source: "/software-house-michael/:path*", destination: `${BUSINESS_URL}/software-house-michael/:path*`, permanent: true },
      { source: "/software-house/:path*", destination: `${BUSINESS_URL}/software-house-michael/:path*`, permanent: true },
      { source: "/web-agency/:path*", destination: `${BUSINESS_URL}/software-house-michael/:path*`, permanent: true },
      { source: "/tailor-michael/:path*", destination: `${BUSINESS_URL}/tailor-michael/:path*`, permanent: true },
      { source: "/tailor/:path*", destination: `${BUSINESS_URL}/tailor-michael/:path*`, permanent: true },
    ];
  },

  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },

  webpack: (config) => {
    return config;
  },

  turbopack: {},
  generateEtags: true,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
};

export default nextConfig;
