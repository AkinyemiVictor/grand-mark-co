import type { Metadata, Viewport } from "next";
import { SiteHeader, SiteFooter } from "@/components/site-shell";
import "./globals.css";

const siteUrl = "https://grand-mark-co.vercel.app";
const businessDescription =
  "GRANDMARK & CO supplies mono carton packaging and dependable supply solutions for businesses across Nigeria.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "GRANDMARK & CO",
      url: siteUrl,
      logo: `${siteUrl}/brand/grandmark-mark-black.png`,
      description: businessDescription,
      areaServed: "Nigeria",
      knowsAbout: [
        "Mono carton packaging",
        "Commercial product supply",
        "Industrial product supply",
      ],
    },
    { "@type": "WebSite", name: "GRANDMARK & CO", url: siteUrl },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "GRANDMARK & CO",
  title: {
    default: "GRANDMARK & CO | Premium, precise, professional.",
    template: "%s | GRANDMARK & CO",
  },
  description: businessDescription,
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    title: "GRANDMARK & CO",
    statusBarStyle: "black",
  },
  openGraph: {
    title: "GRANDMARK & CO",
    description: "Premium, precise, professional.",
    type: "website",
    locale: "en_NG",
    siteName: "GRANDMARK & CO",
    url: siteUrl,
  },
  twitter: {
    card: "summary",
    title: "GRANDMARK & CO",
    description: "Premium, precise, professional.",
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
