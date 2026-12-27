import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { catalogProductsData } from "./products-data";

const SITE_URL = "https://supplysetu.pages.dev";
const TITLE = "SupplySetu | পাইকারি পণ্য Wholesale Product Bangladesh — Gadget, Kitchen, Beauty Tools & Winter Fashion";
const DESCRIPTION =
  "SupplySetu বাংলাদেশের B2B wholesale marketplace: paikari bazar থেকে gadget wholesale, kitchen product wholesale ও beauty tools ও winter fashion wholesale পণ্য সরাসরি manufacturer ও China-direct importer-এর কাছ থেকে online seller-দের জন্য। MOQ ও demo price সহ ৬৩টি পণ্য, quotation-এ আসল দাম। Wholesale products in Bangladesh with no middleman.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "wholesale Bangladesh",
    "wholesale product Bangladesh",
    "paikari bazar",
    "পাইকারি",
    "পাইকারি পণ্য",
    "পাইকারি বাজার",
    "gadget wholesale Bangladesh",
    "kitchen product wholesale",
    "beauty tools wholesale",
    "winter fashion wholesale Bangladesh",
    "winter mask wholesale",
    "heating pad wholesale Bangladesh",
    "foldable kettle wholesale",
    "online seller product sourcing Bangladesh",
    "China product import Bangladesh",
    "supplier Bangladesh",
    "B2B marketplace Bangladesh",
    "MOQ wholesale",
  ],
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg", apple: "/apple-touch-icon.svg" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "SupplySetu",
    title: TITLE,
    description: DESCRIPTION,
    locale: "bn_BD",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "SupplySetu — Bangladesh B2B Marketplace" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.svg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "SupplySetu",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.svg`,
      image: `${SITE_URL}/og-image.svg`,
      description:
        "Bangladesh B2B wholesale marketplace connecting manufacturers and China-direct importers with online sellers, no middleman.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "SupplySetu",
      url: SITE_URL,
      inLanguage: ["bn", "en"],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "ItemList",
      name: "Wholesale product catalog Bangladesh — পাইকারি পণ্য",
      description:
        "Demo wholesale catalog: gadget, home & kitchen, beauty tools and winter fashion products with MOQ and indicative price ranges. Real price by quotation.",
      numberOfItems: catalogProductsData.length,
      itemListElement: catalogProductsData.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: `${p.en} — ${p.name}`,
          category: p.category,
          description: p.description,
        },
      })),
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn">
      <body>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-Z1KQ0T7J7E" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-Z1KQ0T7J7E');`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
