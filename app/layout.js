import { headers } from "next/headers";
import "./globals.css";
import { PropertyPreferences } from "../components/PropertyPreferences";
import UtmCapture from "../components/UtmCapture";
import { getRequestLocale } from "../lib/server-locale";

const siteUrl = "https://www.alitaghavi.ae";

const baseMetadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ali Taghavi | Dubai Luxury Real Estate Advisor",
    template: "%s | Ali Taghavi"
  },
  description:
    "Advisor-led access to ready properties and off-plan opportunities across Dubai's prime luxury locations.",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      fa: "/fa"
    }
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Ali Taghavi Dubai Real Estate",
    title: "Ali Taghavi | Dubai Luxury Real Estate Advisor",
    description:
      "Advisor-led access to ready properties and off-plan opportunities across Dubai's prime luxury locations.",
    images: [
      {
        url: "/dubai-hero.png",
        width: 1600,
        height: 900,
        alt: "Dubai skyline luxury real estate advisory"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Ali Taghavi | Dubai Luxury Real Estate Advisor",
    description:
      "Advisor-led access to ready properties and off-plan opportunities across Dubai's prime luxury locations.",
    images: ["/dubai-hero.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export async function generateMetadata() {
  const requestHeaders = await headers();
  const visible = requestHeaders.get("x-visible-pathname") || "/";
  const english = visible.replace(/^\/fa(?=\/|$)/, "") || "/";
  const persian = english === "/" ? "/fa" : `/fa${english}`;
  const isFa = visible.startsWith("/fa");
  const faTitle = "علی تقوی | مشاور املاک لوکس دبی";
  const faDescription = "مشاوره‌ی مبتنی بر داده برای خرید ملک آماده و آف‌پلن در پالم جمیرا، داون‌تاون و دیگر مناطق لوکس دبی.";
  const localized = isFa
    ? {
        title: { default: faTitle, template: "%s | علی تقوی" },
        description: faDescription,
        twitter: { ...baseMetadata.twitter, title: faTitle, description: faDescription }
      }
    : {};
  return { ...baseMetadata, ...localized, alternates: { canonical: visible, languages: { en: english, fa: persian } },
    openGraph: { ...baseMetadata.openGraph, url: visible, locale: isFa ? "fa_IR" : "en_US",
      ...(isFa ? { title: faTitle, description: faDescription, images: [{ ...baseMetadata.openGraph.images[0], alt: "خط آسمان دبی، مشاوره املاک لوکس" }] } : {}) } };
}

export default async function RootLayout({ children }) {
  const locale = await getRequestLocale();
  const schema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Ali Taghavi",
    url: siteUrl,
    areaServed: "Dubai",
    telephone: "+971522950316",
    email: "info@alitaghavi.ae",
    sameAs: ["https://www.linkedin.com/in/ali-taghavi-135a1b178/", "https://www.instagram.com/alitaghavi_realestate/"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE"
    },
    knowsAbout: ["Dubai luxury real estate", "Ready properties", "Off-plan projects", "Palm Jumeirah", "Downtown Dubai"]
  };

  return (
    <html lang={locale} dir={locale === "fa" ? "rtl" : "ltr"}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Manrope:wght@400;500;600;700&family=Vazirmatn:wght@400;500;700&display=swap" />
      </head>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <UtmCapture />
        <PropertyPreferences>{children}</PropertyPreferences>
      </body>
    </html>
  );
}

