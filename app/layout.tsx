import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AuditProvider } from "@/components/AuditProvider";
import { SITE } from "@/lib/data";
import { DEFAULT_DESC, SITE_URL } from "@/lib/seo";

const font = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL), // makes every canonical and Open Graph URL absolute
  title: { default: `${SITE.name} – ${SITE.title}`, template: `%s | ${SITE.name}` },
  description: DEFAULT_DESC,
  robots: { index: true, follow: true },
  authors: [{ name: SITE.name, url: SITE_URL }],
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: SITE.title,
  url: SITE_URL,
  image: `${SITE_URL}/kareem.jpg`,
  email: SITE.email,
  sameAs: [SITE.linkedin, SITE.github],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${font.variable} ${display.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <AuditProvider>
          <div className="top">
            <div className="wrap">
              <span>Dubai · Cairo</span>
              <span>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a> · {SITE.phone}
              </span>
            </div>
          </div>
          <Header />
          <main>{children}</main>
          <Footer />
        </AuditProvider>
      </body>
    </html>
  );
}
