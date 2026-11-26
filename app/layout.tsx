import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { produse, site, zone } from "@/content/site";
import { og, SITE_URL } from "@/lib";
import { CallBar, DemoBand, Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/Reveal";

// next/font descarcă fonturile la build și le servește de pe același domeniu.
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap", preload: false });
const manrope = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-manrope", display: "swap", preload: false });

const titlu = "Termopane Tecuci și Galați – ferestre și uși PVC, aluminiu | ClarView";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: { default: titlu, template: "%s | ClarView Termopane" },
  description: site.descriere,
  alternates: { canonical: "./" },
  openGraph: og(titlu, site.descriere, "./"),
  twitter: { card: "summary_large_image", title: titlu, description: site.descriere, images: ["og.jpg"] },
  formatDetection: { telephone: false },
  keywords: ["termopane Tecuci", "termopane Galați", "uși PVC Galați", "ferestre PVC Tecuci", "tâmplărie aluminiu Galați", "uși glisante", "rulouri exterioare"],
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const a = site.adresa;
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: `${site.nume} (firmă fictivă, site demonstrativ)`,
  description: site.descriere,
  url: SITE_URL + "/",
  image: SITE_URL + "/og.jpg",
  logo: SITE_URL + "/icon.svg",
  telephone: site.telefon.tel,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: a.strada, addressLocality: a.localitate, addressRegion: a.judet, postalCode: a.cod, addressCountry: a.tara },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "13:00" },
  ],
  areaServed: zone.map((z) => ({ "@type": "City", name: z.nume })),
  hasOfferCatalog: {
    "@type": "OfferCatalog", name: "Tâmplărie PVC și aluminiu",
    itemListElement: produse.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p.nume, url: `${SITE_URL}/produse/${p.slug}/` } })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <DemoBand />
        <Header />
        <main id="continut">{children}</main>
        <Footer />
        <CallBar />
        <RevealObserver />
      </body>
    </html>
  );
}
