import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "@/components/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://grandmarkco.com"),
  title: {
    default: "GRANDMARK & CO | Sourcing Confidence. Supplying Progress.",
    template: "%s | GRANDMARK & CO",
  },
  description:
    "GRANDMARK & CO supplies mono carton packaging and dependable sourcing solutions for businesses across Nigeria.",
  openGraph: {
    title: "GRANDMARK & CO",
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
