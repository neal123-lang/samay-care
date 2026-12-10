import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { LegalDocument, legalLinkClass, type LegalSection } from "@/components/legal/LegalDocument";
import { describeTier, fetchPublicServices, formatGstPercent } from "@/lib/refundPolicy";

const socialImage = {
  url: "/images/samay-care-social-share.jpg",
  alt: "Samay Care — Your loved one is not alone. Neither are you.",
};

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: "See Samay Care's current cancellation tiers and refund terms for CareBuddy bookings, including Premium Surgery Care packages.",
  alternates: { canonical: "/refund-policy" },
  openGraph: {
    type: "website",
    url: "/refund-policy",
    title: "Refund & Cancellation Policy",
    description: "See Samay Care's current cancellation tiers and refund terms for CareBuddy bookings, including Premium Surgery Care packages.",
    images: [{ ...socialImage, width: 1536, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Refund & Cancellation Policy",
    description: "See Samay Care's current cancellation tiers and refund terms for CareBuddy bookings, including Premium Surgery Care packages.",
    images: [socialImage],
  },
};

// Cancellation tiers are live data an admin can change at any time — this
// route must re-check the API on every request, never serve a build-time
// snapshot. See lib/refundPolicy.ts.
export const dynamic = "force-dynamic";

const strong = "text-navy";

export default async function RefundPolicyPage() {
  const result = await fetchPublicServices();
  const services = result?.services.filter((s) => s.cancellationTiers?.length > 0) ?? [];

  const sections: LegalSection[] = [
    {
      id: "what-can-be-refunded",
      title: "What can be refunded",
      body: (
        <p>
          Only the <strong className={strong}>Samay Care assistance fee</strong> &mdash; the amount you
          pay us. Doctor fees, tests, medicines and any other hospital charges are paid directly to
          the hospital and are refunded &mdash; or not &mdash; under the hospital&rsquo;s own rules.
          We never hold that money and cannot return it.
        </p>
      ),
    },
    {
      id: "cancellation-tiers",
      title: "Cancellation tiers",
      body: (
        <>
          <p>
            A refund is a percentage of what you actually paid,{" "}
            <strong className={strong}>including the GST</strong> on it &mdash; tax on a service that
            was not delivered goes back with it. The notice is measured against the start time of the
            booking, and a cancellation exactly on a boundary is treated as the more generous side.
          </p>

          {result && services.length > 0 ? (
            <div className="space-y-5 pt-2">
              {services.map((service) => {
                const tiers = [...service.cancellationTiers].sort(
                  (a, b) => b.minMinutesBefore - a.minMinutesBefore
                );
                return (
                  <div key={service.key} className="rounded-2xl border border-border bg-white p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold text-navy">{service.name}</h3>
                      <p className="text-sm text-text-muted">
                        Assistance fee {service.currency === "INR" ? "₹" : `${service.currency} `}
                        {service.basePrice} + {formatGstPercent(result.gstBasisPoints)} GST
                      </p>
                    </div>
                    {service.summary ? (
                      <p className="mt-1 text-sm leading-6 text-text-muted">{service.summary}</p>
                    ) : null}

                    <ul className="mt-4 divide-y divide-border rounded-xl border border-border">
                      {tiers.map((tier, index) => (
                        <li
                          key={`${tier.minMinutesBefore}-${index}`}
                          className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                        >
                          <span className="flex items-center gap-2 text-text">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                            {describeTier(tiers, index)}
                          </span>
                          <span className="shrink-0 font-semibold text-navy">
                            {tier.percent === 100 ? "Full refund" : `${tier.percent}% refunded`}
                          </span>
                        </li>
                      ))}
                      <li className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                        <span className="flex items-center gap-2 text-text">
                          <AlertCircle className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
                          Once the start time has passed
                        </span>
                        <span className="shrink-0 font-semibold text-navy">Nothing refunded</span>
                      </li>
                    </ul>
                  </div>
                );
              })}
              <p className="text-sm text-text-muted">
                GST is currently charged at {formatGstPercent(result.gstBasisPoints)}.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-teal-soft p-5 text-sm leading-6 text-text">
              <p className="font-semibold text-navy">Current cancellation tiers are shown at booking.</p>
              <p className="mt-2">
                We weren&rsquo;t able to load the live cancellation ladder here right now. The exact
                terms for your booking are always shown on{" "}
                <a href="https://care.samaycare.com" className={legalLinkClass}>
                  care.samaycare.com
                </a>{" "}
                before you confirm. The policy principles on this page always apply.
              </p>
            </div>
          )}
        </>
      ),
    },
    {
      id: "surgery-care-packages",
      title: "Surgery Care packages",
      body: (
        <p>
          For a multi-day{" "}
          <Link href="/surgery-care" className={legalLinkClass}>
            Premium Surgery Care
          </Link>{" "}
          package, the notice is measured against the start of the{" "}
          <strong className={strong}>first day</strong>. Once that day has started, nothing is
          refunded, and days you do not use after that are not refunded either. The tiers for each
          package are listed above.
        </p>
      ),
    },
    {
      id: "when-it-is-not-your-fault",
      title: "When it is not your fault",
      body: (
        <p>
          If the hospital cannot see your family member, or a CareBuddy does not arrive, you get the{" "}
          <strong className={strong}>whole fee back</strong> whatever the notice period says. The
          cancellation tiers exist to cover a slot you booked and released; they do not apply when
          the failure is ours.
        </p>
      ),
    },
    {
      id: "when-the-service-ends-early",
      title: "When the service ends early",
      body: (
        <p>
          If a CareBuddy stops because of a dispute with hospital staff or a doctor, abusive or
          aggressive conduct, a safety concern, or a request outside the service described in our{" "}
          <Link href="/terms" className={legalLinkClass}>
            Terms &amp; Conditions
          </Link>
          , the assignment is treated as complete at that point. That is not a failure on our side,
          so the assistance fee is not refunded. This does not affect the refund described above
          when the hospital cannot see the patient or a CareBuddy does not arrive.
        </p>
      ),
    },
    {
      id: "exceptional-circumstances",
      title: "Exceptional circumstances",
      body: (
        <p>
          Where something outside anyone&rsquo;s control prevents the visit, or where we have simply
          not done a good job, a Samay Care administrator can approve a refund that the tiers above do
          not provide for &mdash; including after the appointment time has passed. Ask us; a person
          reads it.
        </p>
      ),
    },
    {
      id: "how-a-refund-is-handled",
      title: "How a refund is handled",
      body: (
        <>
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              You cancel, or we cancel on your behalf. The amount due is worked out immediately from
              the terms your booking was made under &mdash; not from whatever the policy says later.
            </li>
            <li>
              <strong className={strong}>A person at Samay Care reviews it.</strong> Every refund is
              approved by somebody in our finance team, and whoever asked for it cannot be the one who
              approves it.
            </li>
            <li>
              Once approved we send it back to the account you paid from. Banks usually take{" "}
              <strong className={strong}>5 to 7 working days</strong> to show it.
            </li>
            <li>You can see which of those stages your refund is at on the booking itself, at any time.</li>
          </ol>
          <p>
            We will not tell you a refund has arrived until the bank confirms it has &mdash; a payment
            provider marking it &ldquo;processed&rdquo; is not the same as the money reaching your
            account. Where a refund cannot be returned to the original account, we contact you to
            arrange it another way &mdash; there is nothing for you to chase.
          </p>
        </>
      ),
    },
    {
      id: "asking-about-a-refund",
      title: "Asking about a refund",
      body: (
        <p>
          Email{" "}
          <a href="mailto:hello@samaycare.com" className={legalLinkClass}>
            hello@samaycare.com
          </a>{" "}
          with your booking reference, or use our{" "}
          <Link href="/contact" className={legalLinkClass}>
            Contact Us
          </Link>{" "}
          page. See also our{" "}
          <Link href="/terms" className={legalLinkClass}>
            Terms &amp; Conditions
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className={legalLinkClass}>
            Privacy Policy
          </Link>
          .
        </p>
      ),
    },
  ];

  
  return (
    <main className="min-h-screen bg-[#f7faf9]">
      {/* Premium hero */}
      <section className="relative isolate overflow-hidden bg-[#082747]">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-24 -top-32 h-[430px] w-[430px] rounded-full bg-[#079f9d]/15 blur-[110px]" />
          <div className="absolute -bottom-48 -left-20 h-[380px] w-[380px] rounded-full bg-white/[0.06] blur-[100px]" />
          <div className="absolute inset-0 opacity-[0.055] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:64px_64px]" />
        </div>

        <div className="mx-auto max-w-[1380px] px-6 pb-20 pt-12 sm:px-8 lg:px-12 lg:pb-28 lg:pt-16">
          {/* <div className="mb-12">
            <Breadcrumbs />
          </div> */}

          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#72d3ca]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/75">
                Clear terms. Fair decisions.
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
              Clarity when
              <span className="block text-[#72d3ca]">plans change.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              Understand how cancellations and refunds work at Samay Care,
              what your booking covers, and what happens if a service
              cannot go ahead.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Policy
                </p>
                <p className="mt-1.5 text-sm font-medium text-white/90">
                  Refund & Cancellation
                </p>
              </div>

              <div className="hidden h-9 w-px bg-white/15 sm:block" />

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Applies to
                </p>
                <p className="mt-1.5 text-sm font-medium text-white/90">
                  Samay Care assistance fee
                </p>
              </div>

              <div className="hidden h-9 w-px bg-white/15 sm:block" />

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Refund support
                </p>
                <p className="mt-1.5 text-sm font-medium text-white/90">
                  Human-reviewed
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#079f9d] to-transparent opacity-80" />
      </section>

      {/* Main policy content */}
      <section className="mx-auto max-w-[1380px] px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
          {/* Sidebar */}
          <aside className="h-fit lg:sticky lg:top-28">
            <div className="rounded-2xl border border-[#e2ebe9] bg-white p-6 shadow-[0_12px_40px_rgba(8,39,71,0.04)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#079f9d]">
                Policy overview
              </p>

              <p className="mt-2 text-lg font-semibold tracking-tight text-[#082747]">
                Refund guide
              </p>

              <nav className="mt-6 space-y-1">
                {sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="group flex items-start gap-3 rounded-lg px-2.5 py-2.5 text-sm text-[#637482] transition hover:bg-[#eaf5f3] hover:text-[#082747]"
                  >
                    <span className="mt-0.5 w-5 shrink-0 text-[10px] font-semibold tabular-nums text-[#079f9d]/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-5">{section.title}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-6 border-t border-[#e8efed] pt-5">
                <p className="text-xs leading-6 text-[#74838d]">
                  Need help with a cancellation or refund?
                </p>

                <Link
                  href="/contact"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#078f8d] transition hover:gap-3"
                >
                  Contact our team
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </aside>

          {/* Main document */}
          <div className="min-w-0">
            {/* Refund principles */}
            <div className="mb-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#dcece8] bg-[#eaf5f3] p-6 sm:p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#079f9d] shadow-sm">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-lg font-semibold tracking-tight text-[#082747]">
                  What you pay us
                </h2>
                <p className="mt-2 text-sm leading-7 text-[#526a77]">
                  Refund terms apply to the Samay Care assistance fee,
                  including applicable GST.
                </p>
              </div>

              <div className="rounded-2xl border border-[#e5ecea] bg-white p-6 shadow-[0_8px_30px_rgba(8,39,71,0.025)] sm:p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf5f3] text-[#079f9d]">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-lg font-semibold tracking-tight text-[#082747]">
                  Hospital charges
                </h2>
                <p className="mt-2 text-sm leading-7 text-[#637482]">
                  Hospital fees, tests and medicines are paid directly
                  to the hospital and follow its own refund rules.
                </p>
              </div>
            </div>

            {/* Dynamic cancellation tiers and policy sections */}
            <div className="space-y-5">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 rounded-2xl border border-[#e5ecea] bg-white p-6 shadow-[0_8px_30px_rgba(8,39,71,0.025)] transition-shadow duration-300 hover:shadow-[0_14px_40px_rgba(8,39,71,0.055)] sm:p-9"
                >
                  <div className="mb-6 flex items-center gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf5f3] text-xs font-bold tabular-nums text-[#079f9d]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h2 className="text-xl font-semibold tracking-tight text-[#082747] sm:text-2xl">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-5 text-[14px] leading-[1.95] text-[#536675] sm:text-[15px] [&_a]:font-semibold [&_a]:text-[#078f8d] [&_a]:underline [&_a]:decoration-[#079f9d]/30 [&_a]:underline-offset-4 [&_a:hover]:decoration-[#079f8d] [&_p+p]:mt-4 [&_strong]:font-semibold [&_strong]:text-[#203244] [&_ul]:my-4 [&_ul]:space-y-3 [&_ul]:pl-5 [&_ol]:my-4 [&_ol]:space-y-3 [&_ol]:pl-5 [&_li]:pl-1 [&_li::marker]:text-[#079f8d]">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>

            {/* Support CTA */}
            <div className="relative mt-8 overflow-hidden rounded-2xl bg-[#082747] p-7 sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#079f9d]/15 blur-[70px]" />

              <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-xl">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#72d3ca]">
                    Personal assistance
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Need help with your booking?
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-white/60">
                    Our team can help you understand your cancellation,
                    refund status or booking-related questions.
                  </p>

                  <a
                    href="mailto:hello@samaycare.com"
                    className="mt-4 inline-block text-sm font-medium text-[#72d3ca] transition hover:text-white"
                  >
                    hello@samaycare.com
                  </a>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#079f9d] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#078b89]"
                >
                  Contact Samay Care
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Related policies */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e5ecea] bg-white px-6 py-5">
              <p className="text-sm text-[#637482]">
                For more information about your data and bookings:
              </p>

              <div className="flex flex-wrap gap-5 text-sm font-semibold">
                <Link
                  href="/terms"
                  className="text-[#078f8d] transition hover:text-[#082747]"
                >
                  Terms & Conditions
                </Link>

                <Link
                  href="/privacy"
                  className="text-[#078f8d] transition hover:text-[#082747]"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );

}
