import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  HeartHandshake,
  ListChecks,
  MapPin,
  Users,
  XCircle,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { GoodieIllustration } from "@/components/surgery/GoodieIllustration";
import { SurgeryCta } from "@/components/surgery/SurgeryCta";
import {
  CAREBUDDY_DEFINITION,
  buildSurgeryFaqs,
  surgeryGiftNotes,
  surgeryHero,
  surgeryHowItWorks,
  surgeryIncluded,
  surgeryJourney,
  surgeryNotIncluded,
  surgeryProblems,
  surgeryWhy,
} from "@/data/surgeryCare";
import { formatGstPercent } from "@/lib/refundPolicy";
import {
  SURGERY_PORTAL_URL,
  cheapestPackage,
  fetchSurgeryCatalogue,
  formatPrice,
  noticeHours,
  surgeryPackageUrl,
  type SurgeryCatalogue,
  type SurgeryPackage,
} from "@/lib/surgeryCare";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://samaycare.com";
const PATH = "/surgery-care";

// Prices come from the live catalogue; re-check it hourly (ISR) rather than
// freezing a build-time snapshot or hitting the API on every request.
// Must be a literal for Next to read it; keep in step with lib/surgeryCare.ts.
export const revalidate = 3600;

const socialImage = {
  url: "/images/samay-care-social-share.jpg",
  alt: "Samay Care — Premium Surgery Care: hospital support for patients and families",
};

const TITLE = "Surgery Care & Hospital Patient Assistance in Delhi NCR | Samay Care";

function metaDescription(catalogue: SurgeryCatalogue | null): string {
  const base =
    "Non-clinical hospital assistance for a planned surgery: a Samay Care CareBuddy stays with the patient 8 or 12 hours a day for 3 or 5 days across Delhi NCR.";
  if (!catalogue) return base;
  const from = formatPrice(
    cheapestPackage(catalogue.packages).basePrice,
    catalogue.packages[0].currency
  );
  return `${base} Starting at ${from} + GST.`;
}

export async function generateMetadata(): Promise<Metadata> {
  const catalogue = await fetchSurgeryCatalogue();
  const description = metaDescription(catalogue);
  return {
    title: { absolute: TITLE },
    description,
    alternates: { canonical: PATH },
    openGraph: {
      type: "website",
      url: PATH,
      title: TITLE,
      description,
      images: [{ ...socialImage, width: 1536, height: 1024 }],
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description,
      images: [socialImage],
    },
  };
}

const gstLabel = (c: SurgeryCatalogue | null) =>
  c ? `plus ${formatGstPercent(c.gstBasisPoints)} GST` : "plus GST";

function jsonLdScript(data: unknown) {
  return (
    <script
      type="application/ld+json"
      // `<` is escaped so no string in the payload can close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function StructuredData({
  catalogue,
  faqs,
}: {
  catalogue: SurgeryCatalogue | null;
  faqs: { question: string; answer: string }[];
}) {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Premium Surgery Care",
    serviceType: "Non-clinical hospital assistance for planned surgery",
    description:
      "A CareBuddy stays with the patient at the hospital for 8 or 12 hours a day on 3 or 5 consecutive days, helping with the admission desk, paperwork, follow-ups with billing, insurance/TPA and discharge desks, errands, company and family updates. Non-clinical only.",
    url: `${siteUrl}${PATH}`,
    provider: { "@type": "Organization", name: "Samay Care", url: siteUrl },
    areaServed: { "@type": "Place", name: "Delhi NCR" },
    ...(catalogue
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Premium Surgery Care packages",
            itemListElement: catalogue.packages.map((p) => ({
              "@type": "Offer",
              name: p.name,
              url: surgeryPackageUrl(p.key),
              priceCurrency: p.currency,
              price: p.basePrice,
              description: `${p.days} days, ${p.hoursPerDay} hours a day (${p.totalHours} hours in total). Price is before GST; ${catalogue.gstBasisPoints / 100}% GST is added at checkout.`,
              itemOffered: { "@type": "Service", name: p.name },
            })),
          },
        }
      : {}),
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      {jsonLdScript(service)}
      {jsonLdScript(faqPage)}
    </>
  );
}

function PackageCard({ pkg, gst }: { pkg: SurgeryPackage; gst: string }) {
  return (
    <Card as="article" className="flex flex-col p-6">
      <h3 className="text-xl font-semibold text-navy">{pkg.name}</h3>
      <p className="mt-1 text-sm text-text-muted">
        {pkg.days} days · {pkg.hoursPerDay} hours a day · {pkg.totalHours} hours in total
      </p>
      <p className="mt-4 text-3xl font-semibold text-navy">
        {formatPrice(pkg.basePrice, pkg.currency)}{" "}
        <span className="text-sm font-medium text-text-muted">+ GST</span>
      </p>
      <p className="mt-1 text-xs text-text-muted">
        Samay Care assistance fee, before GST ({gst} added at checkout).
      </p>

      <div className="mt-auto pt-6">
        <SurgeryCta
          href={surgeryPackageUrl(pkg.key)}
          event="surgery_package_select"
          location="package_card"
          packageKey={pkg.key}
          size="md"
          className="w-full"
        >
          Book Now <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </SurgeryCta>
      </div>
    </Card>
  );
}

function Checklist({
  items,
  tone,
}: {
  items: readonly string[];
  tone: "yes" | "no";
}) {
  const Icon = tone === "yes" ? CheckCircle2 : XCircle;
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-text">
          <Icon
            className={`mt-0.5 h-5 w-5 shrink-0 ${tone === "yes" ? "text-teal" : "text-text-muted"}`}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function SurgeryCarePage() {
  const catalogue = await fetchSurgeryCatalogue();
  const faqs = buildSurgeryFaqs(catalogue);
  const packages = catalogue?.packages ?? [];
  const gst = gstLabel(catalogue);
  // One Goodie Kit for every package. The catalogue currently lists gifts on
  // the 3-day rows only, so take the union across rows instead of one row.
  const goodies = [...new Map(packages.flatMap((p) => p.gifts).map((g) => [g.code, g])).values()];

  return (
    <>
      <StructuredData catalogue={catalogue} faqs={faqs} />

      {/* Hero */}
      <section className="bg-teal-soft py-10 lg:py-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Premium Surgery Care" }]} />
          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-teal">
                {surgeryHero.eyebrow} · {surgeryHero.positioning}
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
                {surgeryHero.h1}
              </h1>
              <p className="mt-4 text-lg font-medium text-teal-dark">{surgeryHero.tagline}</p>
              <p className="mt-4 max-w-xl text-base leading-7 text-text-muted">
                Premium Surgery Care is hospital assistance for patients and families facing a
                planned surgery in Delhi NCR. A Samay Care CareBuddy stays with the patient at the
                hospital for 8 or 12 hours a day, on 3 or 5 days, handling the admission desk,
                paperwork and follow-ups while you stay with your loved one.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href="#packages" size="lg">
                  View packages
                </Button>
                <SurgeryCta
                  href="/contact"
                  event="surgery_contact_click"
                  location="hero"
                  variant="secondary"
                >
                  Talk to us
                </SurgeryCta>
              </div>
            </div>
            <div className="relative aspect-[1672/941] w-full overflow-hidden rounded-3xl">
              <Image
                src="/images/technology-wheelchair.jpg"
                alt="A Samay Care CareBuddy chatting with a patient seated in a wheelchair in a bright hospital corridor"
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Answer-first definition */}
      <section className="py-12 lg:py-16" aria-labelledby="what-is">
        <Container className="lg:w-4/5">
          <h2 id="what-is" className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            What is Premium Surgery Care?
          </h2>
          <p className="mt-4 text-base leading-7 text-text">
            Premium Surgery Care is a package of non-clinical hospital assistance from Samay Care. A
            CareBuddy, {CAREBUDDY_DEFINITION}, stays with the patient at the hospital for 8 or 12
            hours a day on 3 or 5 consecutive days. The CareBuddy handles the admission desk and
            paperwork, follows up with the hospital’s billing, insurance/TPA and discharge desks,
            helps when the patient is moved between wards, runs errands, keeps the patient company
            and updates the family throughout.
          </p>
          <p className="mt-4 text-base leading-7 text-text">
            <strong className="text-navy">How is a CareBuddy different from a nurse?</strong> A
            CareBuddy does non-clinical tasks only. The hospital’s nurses and doctors do all
            clinical care and make every medical decision.
          </p>
        </Container>
      </section>

      {/* The problem */}
      <section className="bg-surface py-12 lg:py-16" aria-labelledby="problem">
        <Container>
          <SectionHeading
            maxWidthClassName="max-w-none lg:w-4/5"
            id="problem"
            title="A hospital stay involves more than the surgery."
            subtitle="Support for the practical side of the stay, when family members cannot be everywhere at once."
          />
          <ul className="mx-auto mt-8 grid w-full gap-3 sm:grid-cols-2 lg:w-4/5">
            {surgeryProblems.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 rounded-2xl border border-border bg-white p-4 text-sm leading-6 text-text"
              >
                <ListChecks className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Journey */}
      <section className="py-12 lg:py-16" aria-labelledby="journey">
        <Container>
          <SectionHeading
            maxWidthClassName="max-w-none lg:w-4/5"
            id="journey"
            eyebrow={surgeryHero.positioning}
            title="Support across your hospital journey"
          />
          <ol className="mt-10 grid gap-6 lg:grid-cols-4">
            {surgeryJourney.map((stage, i) => (
              <li key={stage.title} className="relative rounded-2xl border border-border bg-white p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-navy">{stage.title}</h3>
                <p className="mt-2 text-sm leading-6 text-text-muted">{stage.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 text-center">
            <SurgeryCta
              href="/contact"
              event="surgery_contact_click"
              location="journey"
              variant="secondary"
            >
              Talk to us
            </SurgeryCta>
          </div>
        </Container>
      </section>

      {/* Included / not included */}
      <section className="bg-surface py-12 lg:py-16" aria-labelledby="scope">
        <Container>
          <SectionHeading maxWidthClassName="max-w-none lg:w-4/5" id="scope" title="What is included, and what is not" />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-navy">Included</h3>
              <Checklist items={surgeryIncluded} tone="yes" />
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-navy">Not included</h3>
              <Checklist items={surgeryNotIncluded} tone="no" />
            </Card>
          </div>
        </Container>
      </section>

      {/* Packages */}
      <section id="packages" className="py-12 lg:py-16" aria-labelledby="packages-heading">
        <Container>
          <SectionHeading
            maxWidthClassName="max-w-none lg:w-4/5"
            id="packages-heading"
            title="Choose the support that fits your needs"
            subtitle={
              <span className="block text-balance">
                {catalogue
                  ? `Prices are before GST (${gst}, added at checkout). The price is the Samay Care assistance fee only; hospital charges are paid to the hospital directly.`
                  : "The current packages and prices are shown on the booking page. Prices are before GST."}
              </span>
            }
          />
          {packages.length > 0 ? (
            <>
              <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {packages.map((p) => (
                  <PackageCard key={p.key} pkg={p} gst={gst} />
                ))}
              </div>
              <p className="mt-4 text-sm text-text-muted">
                {noticeHours(cheapestPackage(packages).minLeadMinutes)} hours’ notice is needed to
                book. Available at hospitals across Delhi NCR.
              </p>
            </>
          ) : (
            <div className="mt-10 text-center">
              <SurgeryCta
                href={SURGERY_PORTAL_URL}
                event="surgery_booking_start"
                location="packages_fallback"
              >
                Book Now
              </SurgeryCta>
            </div>
          )}
        </Container>
      </section>

      {/* Goodie Kit: shared by every package */}
      {goodies.length > 0 ? (
        <section className="bg-teal-soft py-12 lg:py-16" aria-labelledby="gifts">
          <Container className="lg:w-4/5">
            <SectionHeading
              maxWidthClassName="max-w-none lg:w-4/5"
              id="gifts"
              eyebrow={surgeryGiftNotes.heading}
              title="Your Goodie Kit"
              subtitle="Every Surgery Care package, 3-day or 5-day, comes with the same Goodie Kit."
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {goodies.map((g) => (
                <li key={g.code}>
                  <Card className="flex h-full flex-col items-center p-5 text-center">
                    <GoodieIllustration code={g.code} />
                    <p className="mt-3 text-base font-semibold leading-6 text-navy">{g.label}</p>
                  </Card>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-center text-sm text-text-muted">{surgeryGiftNotes.voucher}</p>
          </Container>
        </section>
      ) : null}

      {/* Why */}
      <section className="py-12 lg:py-16" aria-labelledby="why">
        <Container>
          <SectionHeading maxWidthClassName="max-w-none lg:w-4/5" id="why" title="Why Samay Care" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {surgeryWhy.map((w, i) => {
              const Icon = [Users, ListChecks, HeartHandshake, MapPin][i];
              return (
                <li key={w.title} className="rounded-2xl border border-border bg-white p-5">
                  <Icon className="h-6 w-6 text-teal" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-navy">{w.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-text-muted">{w.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* How it works */}
      <section className="bg-surface py-12 lg:py-16" aria-labelledby="how">
        <Container>
          <SectionHeading
            maxWidthClassName="max-w-none lg:w-4/5"
            id="how"
            title="How booking works"
            subtitle="The website tells you about the service; all booking and payment happen on the Samay Care booking portal."
          />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {surgeryHowItWorks.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-border bg-white p-5">
                <span className="text-sm font-semibold text-teal">Step {i + 1}</span>
                <h3 className="mt-1 text-base font-semibold text-navy">{s.title}</h3>
                <p className="mt-1 text-sm leading-6 text-text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-12 lg:py-16" aria-labelledby="faq">
        <Container className="lg:w-4/5">
          <SectionHeading maxWidthClassName="max-w-none lg:w-4/5" id="faq" title="Frequently asked questions" />
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details key={f.question} className="group rounded-2xl border border-border bg-white">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-base font-semibold text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal">
                  {f.question}
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-teal transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-5 pb-5 text-sm leading-6 text-text">{f.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="bg-teal-dark py-14 lg:py-16">
        <Container className="text-center">
          <h2 className="mx-auto max-w-none text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:w-4/5">
            Your Surgery Journey, Supported at Every Step.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/80">
            We coordinate the hospital hassles, so you can focus on your loved one.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <SurgeryCta
              href={SURGERY_PORTAL_URL}
              event="surgery_booking_start"
              location="final_cta"
              variant="inverse"
            >
              Book Now
            </SurgeryCta>
            <SurgeryCta
              href="/contact"
              event="surgery_contact_click"
              location="final_cta"
              variant="ghost-inverse"
            >
              Talk to us
            </SurgeryCta>
          </div>
        </Container>
      </section>
    </>
  );
}
