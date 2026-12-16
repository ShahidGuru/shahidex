import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  // Inlined into the build: approved articles dated after this stay hidden until a later build (drip publishing).
  env: { BUILD_DATE: new Date().toISOString().slice(0, 10) },
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-*", search: "?auto=format&fit=crop&w=1600&q=70" }],
  },
  async redirects() {
    // Industries consolidated after research (Dec 2026).
    const toHome = ["plumbing", "hvac", "roofing", "electrical-contractors"];
    return [
      ...toHome.map((slug) => ({ source: `/industries/${slug}`, destination: "/industries/home-services", statusCode: 301 })),
      { source: "/industries/beauty-salons", destination: "/industries/med-spas", statusCode: 301 },
      { source: "/industries/spas-wellness", destination: "/industries/med-spas", statusCode: 301 },
      { source: "/industries/consulting-professional-services", destination: "/industries", statusCode: 301 },
      { source: "/case-studies/:slug(demo-.*)", destination: "/case-studies", permanent: false },
      { source: "/portfolio", destination: "/case-studies", statusCode: 301 },
      // SEO URL architecture (Dec 2026) — see seo/strategy/seo-strategy.md
      { source: "/services/ai-business-automation", destination: "/services/ai-automation", statusCode: 301 },
      { source: "/services/ai-integration-services", destination: "/services/api-integration", statusCode: 301 },
      { source: "/services/gohighlevel-automation", destination: "/integrations/gohighlevel", statusCode: 301 },
      { source: "/services/hubspot-automation", destination: "/integrations/hubspot", statusCode: 301 },
      { source: "/solutions/ai-receptionist", destination: "/services/ai-receptionist", statusCode: 301 },
      { source: "/solutions/ai-appointment-booking", destination: "/solutions/appointment-booking-automation", statusCode: 301 },
      { source: "/solutions/ai-lead-qualification", destination: "/solutions/lead-qualification", statusCode: 301 },
      { source: "/solutions/automated-follow-ups", destination: "/solutions/automated-lead-follow-up", statusCode: 301 },
      { source: "/solutions/ai-customer-support", destination: "/solutions/customer-support-automation", statusCode: 301 },
      { source: "/solutions/client-onboarding", destination: "/solutions/customer-onboarding", statusCode: 301 },
      { source: "/industries/healthcare", destination: "/industries/dental-practices", permanent: false },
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
