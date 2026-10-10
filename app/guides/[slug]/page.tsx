import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CityAwareCta } from "@/components/site/CityAwareCta";
import { GuideBlocks, renderInline } from "@/components/guides/GuideContent";
import { getGuide, guides, readingTimeMinutes } from "@/data/guides";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://samaycare.com";

const socialImage = {
  url: "/images/samay-care-social-share.jpg",
  alt: "Samay Care — Your loved one is not alone. Neither are you.",
};

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  const path = `/guides/${guide.slug}`;
  return {
    title: { absolute: guide.seoTitle },
    description: guide.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: guide.seoTitle,
      description: guide.metaDescription,
      publishedTime: guide.published,
      modifiedTime: guide.modified,
      images: [{ ...socialImage, width: 1536, height: 1024 }],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.seoTitle,
      description: guide.metaDescription,
      images: [socialImage],
    },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = guide.related.map((s) => getGuide(s)).filter((g) => g !== undefined);
  const minutes = readingTimeMinutes(guide);
  const toc = guide.body.filter((b) => b.type === "h2");

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.metaDescription,
    inLanguage: "en-IN",
    datePublished: guide.published,
    dateModified: guide.modified,
    mainEntityOfPage: `${siteUrl}/guides/${guide.slug}`,
    image: `${siteUrl}${socialImage.url}`,
    author: { "@type": "Organization", name: "Samay Care", url: siteUrl },
    publisher: {
      "@type": "Organization",
      name: "Samay Care",
      logo: { "@type": "ImageObject", url: `${siteUrl}/brand/samaycare_logo.png` },
    },
  };

  const formatted = new Date(guide.modified).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

  return (
    <div className="py-12 lg:py-16">
      <Container>
        <div className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Guides", href: "/guides" },
            { label: guide.h1 },
          ]}
        />

        <p className="text-sm font-semibold uppercase tracking-wide text-teal">{guide.cluster}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">{guide.h1}</h1>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-muted">
          <span>By the Samay Care team</span>
          <span>Updated {formatted}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {minutes} min read
          </span>
        </p>

        <p className="mt-6 text-lg leading-8 text-text">{guide.intro}</p>

        <div className="mt-8 rounded-2xl border border-border bg-white p-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal">Key takeaways</p>
          <ul className="mt-3 space-y-2">
            {guide.takeaways.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-6 text-text">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          {toc.length > 2 ? (
            <nav aria-label="In this guide" className="mt-5 border-t border-border pt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">In this guide</p>
              <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
                {toc.map((b) =>
                  b.type === "h2" ? (
                    <li key={b.id}>
                      <a href={`#${b.id}`} className="text-teal hover:text-teal-dark">
                        {b.text}
                      </a>
                    </li>
                  ) : null
                )}
              </ul>
            </nav>
          ) : null}
        </div>

        <article className="mt-8 space-y-4 text-base leading-7 text-text">
          <GuideBlocks blocks={guide.body} />
        </article>

        <div className="mt-12 rounded-3xl bg-teal-soft p-6 text-center">
          <h2 className="text-xl font-semibold text-navy">Need someone at the hospital with you?</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-text-muted">
            A Samay Care CareBuddy is a trained, verified, non-clinical companion who helps with
            registration, queues, navigation and paperwork — and keeps your family informed. Now live
            in Delhi NCR.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <CityAwareCta location="guide_cta" />
            <Link
              href="/services/hospital-companion"
              className="text-sm font-medium text-teal hover:text-teal-dark"
            >
              Learn about the hospital companion service
            </Link>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-12">
            <h2 className="text-lg font-semibold text-navy">More guides</h2>
            <ul className="mt-3 space-y-2">
              {related.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="font-medium text-teal hover:text-teal-dark">
                    {g.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <p className="mt-10 text-xs leading-5 text-text-muted">
          {renderInline(
            "This guide is general information, not medical, legal or insurance advice. Hospital processes differ; confirm details with your hospital. CareBuddy is a non-clinical assistance service."
          )}
        </p>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
        </div>
      </Container>
    </div>
  );
}
