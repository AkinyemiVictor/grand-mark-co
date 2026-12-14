import type { Metadata, Viewport } from "next";
import { SiteHeader, SiteFooter } from "@/components/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://grandmarkco.com"),
  applicationName: "GRANDMARK & CO",
  title: {
    default: "GRANDMARK & CO | Sourcing Confidence. Supplying Progress.",
    template: "%s | GRANDMARK & CO",
  },
  description:
    "GRANDMARK & CO supplies mono carton packaging and dependable sourcing solutions for businesses across Nigeria.",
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
    description: "Sourcing confidence. Supplying progress.",
    type: "website",
    locale: "en_NG",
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
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
