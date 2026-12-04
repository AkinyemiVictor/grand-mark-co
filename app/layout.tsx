import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "@/components/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://grandmarkco.com"),
  title: {
    default: "Grand Mark & Co | Sourcing Confidence. Supplying Progress.",
    template: "%s | Grand Mark & Co",
  },
  description:
    "Grand Mark & Co supplies mono carton packaging and dependable sourcing solutions for businesses across Nigeria.",
  openGraph: {
    title: "Grand Mark & Co",
    description: "Sourcing confidence. Supplying progress.",
    type: "website",
    locale: "en_NG",
  },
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
