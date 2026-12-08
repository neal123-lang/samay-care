import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Samay Care | Hospital Companion & Patient Assistance in Delhi NCR",
    template: "%s | Samay Care",
  },
  description:
    "Book a trained, verified CareBuddy for hospital companion services, OPD assistance and IPD journey coordination in Delhi NCR. Time. Care. Always.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "Samay Care | Making Healthcare Convenient",
    description:
      "A real person on the ground when you can't be there. Thoughtful, non-clinical hospital journey assistance.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Samay Care",
    legalName: "Samay Invotech Private Limited",
    url: site.url,
    logo: `${site.url}/samaycare-logo.webp`,
    email: site.email,
    telephone: site.phone,
    description:
      "A healthcare convenience platform connecting patients and families with trained, verified, non-clinical CareBuddies.",
    areaServed: { "@type": "AdministrativeArea", name: "Delhi NCR, India" },
  };
  return (
    <html lang="en">
     <body className={`${manrope.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
