import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

/**
 * Homepage entry point to /surgery-care. Deliberately shows no prices: the
 * homepage is static, and package prices live on /surgery-care, where they
 * are read from the live catalogue.
 */
export function SurgeryCareHighlight() {
  return (
    <section id="surgery-care" className="bg-teal-soft py-10 lg:py-14" aria-labelledby="surgery-care-heading">
      <Container className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal">Premium Surgery Care</p>
          <h2
            id="surgery-care-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
          >
            Surgery Care: support when you need it most
          </h2>
          <p className="mt-3 text-base leading-7 text-text-muted">
            Supporting a loved one through a planned hospital stay? A CareBuddy stays with the patient
            for 8 or 12 hours a day, on 3 or 5 days, handling the admission desk, paperwork and
            hospital follow-ups. Non-clinical assistance only.
          </p>
        </div>
        <Link
          href="/surgery-care"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-teal px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
        >
          Explore Surgery Care <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Container>
    </section>
  );
}
