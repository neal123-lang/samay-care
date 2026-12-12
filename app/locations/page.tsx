
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock3,
  Globe2,
  MapPin,
  Navigation,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Locations | Hospital Assistance Across Delhi NCR | Samay Care",
  description:
    "Samay Care is currently live across Delhi, Gurugram, Noida and Faridabad. Explore our service locations and book a CareBuddy for non-clinical hospital assistance.",
  keywords: [
    "hospital companion Delhi NCR",
    "hospital assistance Delhi",
    "hospital companion Gurugram",
    "hospital assistance Noida",
    "hospital companion Faridabad",
    "CareBuddy service Delhi NCR",
    "patient assistance Delhi NCR",
  ],
  alternates: {
    canonical: "/service-areas",
  },
};

const bookingUrl = "https://care.samaycare.com";

const liveCities = [
  {
    number: "01",
    name: "Delhi",
    region: "NATIONAL CAPITAL TERRITORY",
    description:
      "Thoughtful, on-ground assistance for hospital visits across our Delhi service area.",
    monogram: "D",
  },
  {
    number: "02",
    name: "Gurugram",
    alternate: "Gurgaon",
    region: "HARYANA",
    description:
      "A little extra support to help make hospital journeys more manageable.",
    monogram: "G",
  },
  {
    number: "03",
    name: "Noida",
    region: "UTTAR PRADESH",
    description:
      "Practical assistance for patients and families navigating hospital visits.",
    monogram: "N",
  },
  {
    number: "04",
    name: "Faridabad",
    region: "HARYANA",
    description:
      "A dependable companion for the practical side of your hospital journey.",
    monogram: "F",
  },
];

const upcomingRegions = [
  "Mumbai",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Kolkata",
];

const locationBenefits = [
  {
    number: "01",
    title: "On-ground assistance",
    description:
      "A CareBuddy can provide practical, non-clinical assistance in person, subject to booking availability.",
  },
  {
    number: "02",
    title: "Thoughtful coordination",
    description:
      "Our team coordinates your request and assigns a suitable CareBuddy based on requirements and availability.",
  },
  {
    number: "03",
    title: "Human connection",
    description:
      "Practical support that helps patients and families navigate the hospital journey with greater clarity.",
  },
];

export default function ServiceAreasPage() {
  return (
    <main className="overflow-hidden bg-[#f8faf8] text-[#203244]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#061f35] text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:76px_76px]" />

        <div className="pointer-events-none absolute -right-40 -top-48 h-[650px] w-[650px] rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute -right-12 -top-16 h-[420px] w-[420px] rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute -bottom-52 -left-40 h-[550px] w-[550px] rounded-full bg-[#079f9d]/15 blur-[120px]" />

        <div className="relative mx-auto grid max-w-[1480px] items-center gap-16 px-6 pb-24 pt-20 md:px-12 md:pb-32 md:pt-28 lg:grid-cols-[1.05fr_.95fr] lg:px-20">

          {/* HERO COPY */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#78d1c5] shadow-[0_0_14px_rgba(120,209,197,0.8)]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-white/80">
                OUR SERVICE LOCATIONS
              </span>
            </div>

            <p className="mt-12 text-[10px] font-extrabold uppercase tracking-[0.34em] text-[#78d1c5]">
              CLOSER TO THE PEOPLE WHO MATTER
            </p>

            <h1 className="mt-7 max-w-[760px] text-[clamp(3.4rem,6.5vw,6.5rem)] font-semibold leading-[1.01] tracking-[-0.075em]">
              Care that feels
              <br />
              <span className="font-medium text-[#78d1c5]">
                closer to you.
              </span>
            </h1>

            <p className="mt-9 max-w-[520px] text-[14px] leading-[2] text-white/65 md:text-[15px]">
              Wherever a hospital visit takes you, having someone by
              your side can make a difference. Samay Care is currently
              live across Delhi NCR, bringing practical, non-clinical
              hospital assistance closer to patients and families.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[58px] items-center gap-6 rounded-full bg-[#079f9d] px-7 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#082747]"
              >
                Book a CareBuddy
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </a>

              <a
                href="#live-locations"
                className="inline-flex min-h-[58px] items-center gap-3 rounded-full border border-white/20 px-7 text-[10px] font-bold uppercase tracking-[0.15em] text-white/85 transition hover:border-[#78d1c5] hover:bg-white/[0.06]"
              >
                Explore locations
                <ArrowDown size={15} />
              </a>
            </div>

            <div className="mt-14 flex items-center gap-5 border-t border-white/15 pt-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#78d1c5]/30 bg-white/[0.04] text-[#78d1c5]">
                <Navigation size={20} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-white">
                  Currently serving Delhi NCR
                </p>
                <p className="mt-2 text-xs text-white/50">
                  Delhi · Gurugram · Noida · Faridabad
                </p>
              </div>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
            <div className="absolute -inset-4 rounded-[2.5rem] border border-white/15" />
            <div className="absolute -inset-8 rounded-[3rem] border border-white/[0.06]" />

            <div className="relative aspect-[4/4.65] overflow-hidden rounded-[2rem] bg-[#173c50] shadow-2xl shadow-black/30">
              <Image
                src="/images/hero-carebuddy.jpg"
                alt="CareBuddy providing practical assistance during a hospital journey"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover transition-transform duration-[1500ms] hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#061f35]/90 via-[#061f35]/10 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8 md:bottom-10 md:left-10">
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#9ce2d8]">
                  SAMAY CARE · DELHI NCR
                </p>
                <h2 className="mt-4 max-w-sm text-3xl font-semibold leading-[1.12] tracking-[-0.045em] text-white md:text-4xl">
                  Bringing a helping hand closer to home.
                </h2>
              </div>
            </div>

            {/* FLOATING LIVE CARD */}
            <div className="absolute -bottom-7 -left-3 max-w-[240px] rounded-2xl border border-white/70 bg-white p-5 text-[#203244] shadow-2xl shadow-black/20 md:-left-10 md:p-6">
              <div className="flex items-center gap-2 text-[#079f9d]">
                <CheckCircle2 size={17} />
                <span className="text-[9px] font-extrabold uppercase tracking-[0.2em]">
                  SERVICE LIVE
                </span>
              </div>

              <p className="mt-4 text-4xl font-semibold tracking-[-0.06em] text-[#082747]">
                04
              </p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.17em] text-slate-500">
                Current service cities
              </p>
              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[#eaf5f3]">
                <div className="h-full w-full rounded-full bg-[#079f9d]" />
              </div>
            </div>
          </div>
        </div>

        {/* HERO FOOTER */}
        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-5 px-6 py-5 md:px-12 lg:px-20">
            <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-white/45">
              OUR CURRENT SERVICE FOOTPRINT
            </p>
            <p className="text-[10px] font-semibold text-white/70">
              Delhi · Gurugram · Noida · Faridabad
            </p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-12 lg:grid-cols-[1fr_.85fr] lg:items-end">
            <div>
              <p className="mb-6 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
                WHERE WE ARE
              </p>

              <h2 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-[-0.065em] text-[#082747] md:text-6xl">
                A growing presence.
                <br />
                <span className="text-[#079f9d]">
                  A more personal experience.
                </span>
              </h2>
            </div>

            <p className="max-w-lg text-[13px] leading-[2.1] text-slate-500 lg:ml-auto md:text-sm">
              Our CareBuddy service is currently available across
              four locations in the Delhi NCR region. Explore the
              locations where you can request practical, non-clinical
              hospital assistance.
            </p>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            <div className="border-t border-[#dce7e3] pt-6">
              <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#079f9d]">
                01
              </p>
              <h3 className="mt-4 text-lg font-semibold text-[#082747]">
                Human assistance
              </h3>
              <p className="mt-2 text-xs leading-7 text-slate-500">
                Practical support from a trained CareBuddy.
              </p>
            </div>

            <div className="border-t border-[#dce7e3] pt-6">
              <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#079f9d]">
                02
              </p>
              <h3 className="mt-4 text-lg font-semibold text-[#082747]">
                Thoughtful coordination
              </h3>
              <p className="mt-2 text-xs leading-7 text-slate-500">
                Assignment based on your requirements and availability.
              </p>
            </div>

            <div className="border-t border-[#dce7e3] pt-6">
              <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#079f9d]">
                03
              </p>
              <h3 className="mt-4 text-lg font-semibold text-[#082747]">
                Clear availability
              </h3>
              <p className="mt-2 text-xs leading-7 text-slate-500">
                Current service locations, clearly identified.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE LOCATIONS */}
      <section
        id="live-locations"
        className="relative overflow-hidden bg-[#f1f6f3] px-6 py-24 md:px-12 md:py-32 lg:px-20"
      >
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-[#079f9d]/10" />

        <div className="relative mx-auto max-w-[1320px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-[720px]">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
                OUR CURRENT REACH
              </p>

              <h2 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-[-0.06em] text-[#082747] md:text-6xl">
                Now welcoming bookings
                <br />
                <span className="text-[#079f9d]">across Delhi NCR.</span>
              </h2>

              <p className="mt-7 max-w-xl text-[13px] leading-8 text-slate-500 md:text-sm">
                Our CareBuddy service is currently available across
                four locations in the Delhi NCR region. Choose your
                location and explore hospital visit assistance.
              </p>
            </div>

            <div className="inline-flex items-center gap-3 self-start rounded-full border border-[#079f9d]/20 bg-white px-5 py-3 lg:self-auto">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#079f9d] opacity-30" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#079f9d]" />
              </span>
              <span className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#082747]">
                Delhi NCR · Live
              </span>
            </div>
          </div>

          {/* CITY CARDS */}
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {liveCities.map((city) => (
              <article
                key={city.number}
                className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-[1.5rem] border border-[#e3ebe7] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#079f9d]/30 hover:shadow-2xl hover:shadow-[#082747]/[0.07] md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold tracking-[0.2em] text-[#079f9d]">
                    {city.number}
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full bg-[#eaf5f3] px-3 py-2 text-[8px] font-extrabold uppercase tracking-[0.12em] text-[#078b89]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#079f9d]" />
                    Live
                  </span>
                </div>

                <div className="relative mt-9 flex h-16 w-16 items-center justify-center rounded-full border border-[#079f9d]/15 bg-[#eaf5f3] transition-all duration-500 group-hover:scale-105 group-hover:bg-[#079f9d]">
                  <span className="text-3xl font-semibold tracking-[-0.06em] text-[#079f9d] transition-colors group-hover:text-white">
                    {city.monogram}
                  </span>
                </div>

                <div className="mt-7">
                  <h3 className="text-2xl font-semibold tracking-[-0.045em] text-[#082747]">
                    {city.name}
                  </h3>

                  {city.alternate && (
                    <p className="mt-1 text-[10px] text-slate-400">
                      Also known as {city.alternate}
                    </p>
                  )}

                  <p className="mt-3 text-[8px] font-extrabold uppercase tracking-[0.2em] text-[#079f9d]">
                    {city.region}
                  </p>

                  <p className="mt-4 text-[11px] leading-7 text-slate-500">
                    {city.description}
                  </p>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="text-[8px] font-extrabold uppercase tracking-[0.15em] text-slate-400">
                    Service available
                  </span>
                  <CheckCircle2
                    size={17}
                    strokeWidth={1.6}
                    className="text-[#079f9d]"
                  />
                </div>
              </article>
            ))}
          </div>

          <p className="mt-7 text-[10px] leading-6 text-slate-400">
            Service availability for a particular booking is subject
            to location, requirements and CareBuddy availability.
          </p>
        </div>
      </section>

      {/* INDIA EXPANSION */}
      <section className="relative isolate overflow-hidden bg-[#061f35] px-6 py-24 text-white md:px-12 md:py-32 lg:px-20">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[550px] w-[550px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -left-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#079f9d]/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-[1320px] gap-16 lg:grid-cols-[.9fr_1.1fr] lg:items-center">

          <div>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5">
              <Globe2 size={15} className="text-[#78d1c5]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/75">
                THE JOURNEY CONTINUES
              </span>
            </div>

            <h2 className="mt-9 text-4xl font-semibold leading-[1.12] tracking-[-0.065em] md:text-6xl">
              More cities.
              <br />
              <span className="text-[#78d1c5]">
                More care ahead.
              </span>
            </h2>

            <p className="mt-8 max-w-[470px] text-[13px] leading-[2] text-white/55 md:text-sm">
              Delhi NCR is just the beginning. We&apos;re looking forward
              to bringing the Samay Care experience to more cities across
              India. New locations will be announced as services become
              available.
            </p>

            <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3">
              <Clock3 size={16} className="text-[#78d1c5]" />
              <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-white/80">
                Other cities · Coming soon
              </span>
            </div>
          </div>

          {/* UPCOMING CITY GRID */}
          <div className="rounded-[1.8rem] border border-white/15 bg-white/[0.035] p-7 backdrop-blur-sm md:p-10">
            <div className="flex items-center justify-between border-b border-white/10 pb-7">
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-[#78d1c5]">
                  LOOKING AHEAD
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-white md:text-2xl">
                  Across India
                </h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.05]">
                <Globe2 size={21} className="text-[#78d1c5]" />
              </div>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {upcomingRegions.map((city, index) => (
                <div
                  key={city}
                  className="group flex min-h-[110px] flex-col justify-between rounded-xl border border-white/10 bg-white/[0.035] p-4 transition-all duration-300 hover:border-[#78d1c5]/40 hover:bg-white/[0.075]"
                >
                  <span className="text-[9px] font-bold tracking-[0.2em] text-[#78d1c5]">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white/90">
                      {city}
                    </p>
                    <p className="mt-2 text-[8px] font-bold uppercase tracking-[0.15em] text-white/40">
                      Coming soon
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-7 text-[10px] leading-6 text-white/40">
              These are illustrative upcoming expansion destinations,
              not currently available service locations. Availability
              will be announced city by city.
            </p>
          </div>
        </div>
      </section>

      {/* LOCATION BENEFITS */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1320px]">
          <div className="max-w-3xl">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
              THE SAMAY CARE APPROACH
            </p>

            <h2 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-[-0.06em] text-[#082747] md:text-6xl">
              Wherever we serve,
              <br />
              <span className="text-[#079f9d]">
                the human touch remains.
              </span>
            </h2>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {locationBenefits.map((item) => (
              <div
                key={item.number}
                className="group rounded-[1.5rem] border border-[#e5ece9] bg-[#f8faf8] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#079f9d]/30 hover:bg-white hover:shadow-xl hover:shadow-[#082747]/[0.05] md:p-9"
              >
                <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#079f9d]">
                  {item.number}
                </p>

                <div className="mt-7 flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf5f3] transition-colors group-hover:bg-[#079f9d]">
                  <Check
                    size={20}
                    className="text-[#079f9d] transition-colors group-hover:text-white"
                  />
                </div>

                <h3 className="mt-7 text-lg font-semibold tracking-tight text-[#082747]">
                  {item.title}
                </h3>

                <p className="mt-3 text-xs leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative overflow-hidden bg-[#eaf5f3] px-6 py-24 md:px-12 md:py-28 lg:px-20">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[440px] w-[440px] rounded-full border border-[#079f9d]/10" />

        <div className="relative mx-auto flex max-w-[1100px] flex-col items-center text-center">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
            WHEREVER YOU ARE
          </p>

          <h2 className="mt-7 max-w-[850px] text-4xl font-semibold leading-[1.12] tracking-[-0.065em] text-[#082747] md:text-6xl">
            Start with care,
            <br />
            <span className="text-[#079f9d]">
              right here in Delhi NCR.
            </span>
          </h2>

          <p className="mt-7 max-w-[570px] text-[13px] leading-8 text-slate-500 md:text-sm">
            If you&apos;re in Delhi, Gurugram, Noida or Faridabad,
            explore how a CareBuddy can support your next hospital visit.
          </p>

          <a
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="group mt-10 inline-flex min-h-[58px] items-center gap-6 rounded-full bg-[#082747] px-8 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white shadow-xl shadow-[#082747]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#079f9d]"
          >
            Explore CareBuddy services
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </span>
          </a>
        </div>
      </section>

      <CTA />
    </main>
  );
}
