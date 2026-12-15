import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { site } from "@/content/site";
import { mapsUrl } from "@/lib/links";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const jost = Jost({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jost", display: "swap" });

const description =
  "Laadli Boutique is a ladies' ethnic wear and custom stitching boutique in Andheri East, Mumbai. Bridal lehengas, designer blouse stitching, Anarkali suits, kurti sets and gowns. Rated 4.7 on Google. Book a fitting on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Laadli Boutique | Ladies' Boutique in Andheri East, Mumbai | Bridal Lehenga & Blouse Stitching",
  description,
  keywords: [
    "boutique in Andheri East",
    "blouse stitching Andheri East",
    "bridal lehenga Andheri",
    "ladies tailor Andheri East",
    "custom stitching Mumbai",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    url: "/",
    title: "Laadli Boutique | Har Laadli ke liye, a perfect fit",
    description: "Bridal lehengas, designer blouses and custom stitching in Andheri East, Mumbai. Book a fitting on WhatsApp.",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "Laadli Boutique, Andheri East, Mumbai" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#5b1228", viewportFit: "cover" };

/* LocalBusiness schema for Google. Empty details are left out. */
const schema = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: site.name,
  description:
    "Ladies' ethnic wear and custom stitching boutique in Andheri East, Mumbai. Bridal lehengas, designer blouses, Anarkali suits, kurti sets, sarees and gowns.",
  url: site.url,
  image: `${site.url}/images/og-cover.jpg`,
  telephone: site.phoneDial || undefined,
  areaServed: site.area,
  hasMap: mapsUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address || undefined,
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  openingHours: site.openingHoursSchema.length ? site.openingHoursSchema : undefined,
  sameAs: site.instagramUrl ? [site.instagramUrl] : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="pb-[calc(64px+env(safe-area-inset-bottom))] lg:pb-0">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
