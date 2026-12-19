import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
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
  title: "Yash3Events | Event Management, Exhibitions & Live Shows",
  description:
    "Yash3Events plans and produces conferences, exhibitions, product launches, concerts, naval base events, weddings and private celebrations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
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
