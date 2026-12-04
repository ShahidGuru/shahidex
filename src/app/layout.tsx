import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { site } from "@/config/site";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/layout/providers";
import { ConsentAnalytics } from "@/components/layout/consent-analytics";
import { AttributionCapture } from "@/components/layout/attribution-capture";
import { ChatWidget } from "@/components/chatbot/chat-widget";
import { CursorGlow, MobileCta } from "@/components/home/attract";
import { JsonLd } from "@/components/seo/json-ld";
import { Analytics } from "@vercel/analytics/next";
import { organizationSchema, websiteSchema } from "@/lib/seo";

// Fonts are self-hosted (no request to Google at runtime).
const sora = localFont({ src: "./fonts/sora-latin-wght.woff2", variable: "--font-sora", weight: "100 800", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — AI Automation & CRM Solutions`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { siteName: site.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  // Search Console / Bing Webmaster Tools ownership tags (set env vars, redeploy, then click Verify).
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
};

export const viewport: Viewport = { themeColor: "#071426", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${sora.variable} antialiased`}>
      <body className="min-h-dvh overflow-x-clip">
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <ChatWidget />
          <MobileCta />
          <CursorGlow />
          <ConsentAnalytics />
          <AttributionCapture />
        </Providers>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        {/* Vercel Web Analytics: cookieless, no personal data — no consent banner needed */}
        <Analytics />
      </body>
    </html>
  );
}
