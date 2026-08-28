import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StructuredData } from "@/components/seo/StructuredData";
import { SITE } from "@/constants/site";
import { FONT_VARIABLES } from "@/lib/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}, ${SITE.city}`,
    template: `%s · ${SITE.name}`,
  },
  description:
    "Fresh fruit merchants at the Manek Chowk fruit market, Danapith, Ahmedabad. Apples, mangoes, anar, oranges, grapes and an exotic counter, graded by hand and supplied since 2014.",
  keywords: [
    "fruit merchant Ahmedabad",
    "Manek Chowk fruit market",
    "wholesale fruit Danapith",
    "Kesar mango supplier Ahmedabad",
    "exotic fruit supplier Gujarat",
    SITE.name,
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_IN",
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      "Apples, mangoes, anar, oranges and grapes by the crate, plus a full exotic counter. Trading from Manek Chowk, Ahmedabad since 2014.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      "Apples, mangoes, anar, oranges and grapes by the crate, plus a full exotic counter. Trading from Manek Chowk, Ahmedabad since 2014.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0d2d1a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN" className={FONT_VARIABLES}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StructuredData />
      </body>
    </html>
  );
}
