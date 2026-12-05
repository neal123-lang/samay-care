import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { GoogleAnalytics } from "@/components/site/GoogleAnalytics";
import { GoogleAnalyticsPageview } from "@/components/site/GoogleAnalyticsPageview";
import { WhatsAppWidget } from "@/components/site/WhatsAppWidget";
import { CityProvider } from "@/components/site/CityContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://samaycare.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Samay Care | Hospital Companion & Patient Assistance in Delhi NCR",
    template: "%s | Samay Care",
  },
  description:
    "Samay Care makes healthcare convenient with CareBuddies who help patients and families navigate hospital visits, OPD appointments, queues, paperwork and follow-ups across Delhi NCR.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Samay Care",
    locale: "en_IN",
    title: "Samay Care — Making Healthcare Convenient",
    description: "Your loved one is not alone. Neither are you — meet CareBuddy, now live in Delhi NCR.",
    images: [
      {
        url: "/images/samay-care-social-share.jpg",
        width: 1536,
        height: 1024,
        alt: "Samay Care — Your loved one is not alone. Neither are you.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Samay Care — Making Healthcare Convenient",
    description: "Your loved one is not alone. Neither are you — meet CareBuddy, now live in Delhi NCR.",
    images: [
      {
        url: "/images/samay-care-social-share.jpg",
        alt: "Samay Care — Your loved one is not alone. Neither are you.",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  // Geo hints (used by Bing and some directories; Google relies on content
  // and structured data instead).
  other: {
    "geo.region": "IN-DL",
    "geo.placename": "Delhi NCR",
    "geo.position": "28.6139;77.2090",
    ICBM: "28.6139, 77.2090",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Samay Care",
  legalName: "Samay Invotech Private Limited",
  url: siteUrl,
  logo: `${siteUrl}/brand/samaycare_logo.png`,
  image: `${siteUrl}/images/samay-care-social-share.jpg`,
  email: "hello@samaycare.com",
  telephone: "+91-7065000703",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: "+91-7065000703",
      email: "hello@samaycare.com",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  ],
  areaServed: ["Delhi", "Gurugram", "Noida", "Faridabad"].map((name) => ({
    "@type": "City",
    name,
  })),
  knowsAbout: [
    "Hospital companion service",
    "Patient companion service",
    "OPD assistance",
    "Hospital navigation",
    "Healthcare convenience",
  ],
  slogan: "Making Healthcare Convenient.",
  description:
    "Samay Care is a healthcare convenience platform. CareBuddy is the human assistance service provided through Samay Care — CareBuddies accompany patients and help navigate the non-clinical OPD/IPD journey, and Samay Care helps families stay informed when they cannot be physically present.",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Samay Care",
  url: siteUrl,
  inLanguage: "en-IN",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <GoogleAnalytics />
        <GoogleAnalyticsPageview />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <CityProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-teal focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppWidget />
        </CityProvider>
      </body>
    </html>
  );
}
