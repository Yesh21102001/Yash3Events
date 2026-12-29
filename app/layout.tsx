import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import JsonLd from "./_components/JsonLd";
import { absoluteUrl, SITE_URL } from "./_lib/seo";
import { servicePages } from "./_lib/servicePages";
import { ADDRESS, EMAIL, INSTAGRAM_URL, PHONE_NUMBERS, SITE_NAME } from "./_lib/site";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import WhatsAppFloat from "./_components/WhatsAppFloat";
import ScrollReveal from "./_components/ScrollReveal";
import SmoothScroll from "./_components/SmoothScroll";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--nf-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--nf-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: "Yash3Events | Event Management in Visakhapatnam",
  description: "Event management and exhibitions company in Visakhapatnam.",
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = { themeColor: "#8e3a78" };

const businessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: "Yash3 Events & Exhibitions",
      alternateName: SITE_NAME,
      url: SITE_URL,
      logo: absoluteUrl("/images/logo.jpeg"),
      image: absoluteUrl("/og.jpg"),
      email: EMAIL,
      telephone: PHONE_NUMBERS.map((phone) => phone.href.replace("tel:", "")),
      address: {
        "@type": "PostalAddress",
        streetAddress: ADDRESS.street,
        addressLocality: ADDRESS.city,
        addressRegion: ADDRESS.region,
        postalCode: ADDRESS.postalCode,
        addressCountry: ADDRESS.country,
      },
      areaServed: { "@type": "City", name: ADDRESS.city },
      sameAs: [INSTAGRAM_URL],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Event services",
        itemListElement: servicePages.map((page) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: page.name, url: absoluteUrl(`/services/${page.slug}`) },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>
        <JsonLd data={businessSchema} />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <ScrollReveal />
        <SmoothScroll />
      </body>
    </html>
  );
}
