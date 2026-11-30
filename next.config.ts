import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    // Industries consolidated after research (Dec 2026).
    const toHome = ["plumbing", "hvac", "roofing", "electrical-contractors"];
    return [
      ...toHome.map((slug) => ({ source: `/industries/${slug}`, destination: "/industries/home-services", permanent: true })),
      { source: "/industries/beauty-salons", destination: "/industries/med-spas", permanent: true },
      { source: "/industries/spas-wellness", destination: "/industries/med-spas", permanent: true },
      { source: "/industries/consulting-professional-services", destination: "/industries", permanent: true },
      { source: "/case-studies/:slug", destination: "/case-studies", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
