import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/why-samay-care", "/carebuddy", "/how-it-works", "/services/opd-assistance", "/services/ipd-assistance", "/services/hospital-companion", "/services/patient-companion", "/services/premium-surgery-care", "/locations/delhi-ncr", "/cities", "/partners", "/about", "/faq", "/contact"];
  return routes.map((route) => ({ url: `${site.url}${route}`, lastModified: new Date(), changeFrequency: route === "" ? "weekly" : "monthly", priority: route === "" ? 1 : 0.75 }));
}
