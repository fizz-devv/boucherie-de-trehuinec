import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { BUSINESS, SITE_URL } from "@/lib/site-data";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Boucherie de Tréhuinec — Boucherie-charcuterie & traiteur à Plescop",
    template: "%s | Boucherie de Tréhuinec",
  },
  description:
    "Boucherie artisanale fondée en 2006 à Plescop (Centre commercial Les Trois Soleils). Viande bovine limousine Label Rouge, charcuterie et traiteur maison dès 10 personnes.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: "Boucherie de Tréhuinec — Boucherie-charcuterie & traiteur à Plescop",
    description:
      "Viande bovine limousine Label Rouge, charcuterie et traiteur maison dès 10 personnes à Plescop.",
    images: [
      {
        url: "/images/limousin-beef.jpg",
        width: 1200,
        height: 900,
        alt: "Côte de bœuf limousine Label Rouge sur billot en chêne",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Butcher", "FoodEstablishment", "LocalBusiness"],
  name: BUSINESS.name,
  legalName: BUSINESS.legalName,
  url: SITE_URL,
  image: [
    `${SITE_URL}/images/limousin-beef.jpg`,
    `${SITE_URL}/images/etal-boutique.jpg`,
    `${SITE_URL}/images/freres-nio.jpg`,
  ],
  telephone: BUSINESS.phoneSchema,
  foundingDate: BUSINESS.foundedYear,
  servesCuisine: "Boucherie-charcuterie artisanale et traiteur maison",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.ratingValue,
    reviewCount: BUSINESS.reviewCount,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: `${BUSINESS.addressLine1}, ${BUSINESS.addressLine2}`,
    postalCode: BUSINESS.postalCode,
    addressLocality: BUSINESS.city,
    addressCountry: "FR",
  },
  hasMap: BUSINESS.googleMapsUrl,
  sameAs: [BUSINESS.facebookUrl, BUSINESS.bouchBreizhUrl],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:30",
      closes: "13:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "15:00",
      closes: "19:30",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
