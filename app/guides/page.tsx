import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { guides, readingTimeMinutes } from "@/data/guides";

const socialImage = {
  url: "/images/samay-care-social-share.jpg",
  alt: "Samay Care — Your loved one is not alone. Neither are you.",
};

const title = "Hospital Visit Guides for Patients & Families";
const description =
  "Practical, plain-language guides to hospital and OPD visits in India — checklists, how the process works, and how families can support a patient even when they cannot be there.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides" },
  openGraph: {
    type: "website",
    url: "/guides",
    title,
    description,
    images: [{ ...socialImage, width: 1536, height: 1024 }],
  },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export default function GuidesPage() {
  const clusters = Array.from(new Set(guides.map((g) => g.cluster)));

  return (
    <div className="py-12 lg:py-16">
      <Container>
        <div className="mx-auto max-w-4xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />
        <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          Hospital Visit Guides for Patients &amp; Families
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-text-muted">{description}</p>

        {clusters.map((cluster) => (
          <section key={cluster} className="mt-10">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-teal">{cluster}</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {guides
                .filter((g) => g.cluster === cluster)
                .map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="flex h-full flex-col rounded-2xl border border-border bg-white p-5 hover:border-teal/40 hover:bg-teal-light/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                    >
                      <span className="text-lg font-semibold leading-snug text-navy">{guide.h1}</span>
                      <span className="mt-2 text-sm leading-6 text-text-muted">{guide.metaDescription}</span>
                      <span className="mt-4 flex items-center justify-between text-sm">
                        <span className="inline-flex items-center gap-1 text-text-muted">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {readingTimeMinutes(guide)} min read
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-teal">
                          Read <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
        </div>
      </Container>
    </div>
  );
}
