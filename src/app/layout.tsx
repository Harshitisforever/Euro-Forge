import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionLayer } from "@/components/ui/MotionLayer";
import { assets } from "@/data/assets";
import { company } from "@/data/company";
import { publicAssetIfAvailable } from "@/lib/public-asset";
import "./globals.css";

const bodyFace = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-figtree", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.euroforge.co.in";

export const viewport: Viewport = { themeColor: "#0a0a0b", colorScheme: "dark" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Euro Forge | Automotive Hand Tools Manufacturer & Exporter",
    template: "%s | Euro Forge",
  },
  description: "Euro Forge manufactures and exports automotive hand tools from Jalandhar, India. Explore wheel wrenches, socket and drive tools, workshop products, and the EF 100–138 range.",
  icons: {
    icon: "/assets/hero/logo.png",
  },
  openGraph: {
    type: "website",
    siteName: "Euro Forge",
    title: "Euro Forge | Automotive Hand Tools Manufacturer & Exporter",
    description: "Automotive hand tools manufactured and exported from Jalandhar, India.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Euro Forge | Automotive Hand Tools Manufacturer & Exporter",
    description: "Explore Euro Forge's wheel, socket, drive and workshop hand tools.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const logoAvailable = Boolean(publicAssetIfAvailable(assets.logo));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Euro Forge",
    url: siteUrl,
    description: "Automotive hand tools manufacturer and exporter based in Jalandhar, India.",
    foundingDate: "2007",
    telephone: company.phones,
    email: "infoeuroforge@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.streetAddress,
      addressLocality: "Jalandhar",
      postalCode: "144021",
      addressRegion: "Punjab",
      addressCountry: "IN",
    },
  };
  return <html className={`${bodyFace.variable}`} data-scroll-behavior="smooth" lang="en"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <Header logoAvailable={logoAvailable} />
    <main>{children}</main>
    <Footer logoAvailable={logoAvailable} />
    <MotionLayer />
  </body></html>;
}
