import type { MetadataRoute } from "next";
import { servicePages } from "@/data/servicePages";
import { locationPages } from "@/data/locationPages";
import { guides } from "@/data/guides";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://samaycare.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/privacy",
    "/terms",
    "/contact",
    "/refund-policy",
    "/poll",
    "/about",
    "/carebuddy",
    "/how-it-works",
    "/faq",
    "/cities",
    "/guides",
    "/surgery-care",
    ...servicePages.map((s) => `/services/${s.slug}`),
    ...locationPages.map((l) => `/locations/${l.slug}`),
  ];

  // No <lastmod>: it must reflect when a page's content really changed.
  // Stamping every URL with the build time on each deploy teaches search
  // engines to ignore lastmod for this site.
  const pages: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${siteUrl}${route}`,
  }));

  // Guides have real publish/modified dates, so lastmod is meaningful here.
  const guidePages: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${siteUrl}/guides/${g.slug}`,
    lastModified: g.modified,
  }));

  return [...pages, ...guidePages];
}
