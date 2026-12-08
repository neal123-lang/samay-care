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
    <LegalDocument
      title="Refund & Cancellation Policy"
      breadcrumb="Refund & Cancellation Policy"
      updated="These terms apply to the Samay Care assistance fee."
      sections={sections}
    />
  );
}
