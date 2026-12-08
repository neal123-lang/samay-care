
import type { Metadata } from "next";
import Image from "next/image";
import CTA from "@/components/CTA";
import {
  ArrowRight,
  MapPin,
  Navigation,
  Sparkles,
  CheckCircle2,
  Clock3,
  Globe2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Hospital Companion Across Delhi NCR | Samay Care",
  description:
    "Samay Care is currently live across Delhi, Gurugram, Noida and Faridabad. Book a CareBuddy for non-clinical hospital companion and patient assistance.",
  keywords: [
    "hospital companion Delhi NCR",
    "hospital assistance Delhi",
    "hospital companion Gurugram",
    "hospital assistance Noida",
    "hospital companion Faridabad",
    "CareBuddy service Delhi NCR",
    "patient assistance Delhi NCR",
  ],
};

const liveCities = [
  {
    number: "01",
    name: "Delhi",
    description:
      "Thoughtful, on-ground assistance for hospital visits across our Delhi service area.",
    tag: "Capital city",
  },
  {
    number: "02",
    name: "Gurugram",
    alternate: "Gurgaon",
    description:
      "A little extra support to help make hospital journeys more manageable.",
    tag: "Haryana",
  },
  {
    number: "03",
    name: "Noida",
    description:
      "Practical assistance for patients and families navigating hospital visits.",
    tag: "Uttar Pradesh",
  },
  {
    number: "04",
    name: "Faridabad",
    description:
      "A dependable companion for the practical side of your hospital journey.",
    tag: "Haryana",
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

export default function Page() {
  return (
    <main className="overflow-hidden bg-[#f8faf8]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#edf5f3]">
        <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full border border-samay-teal/10" />
        <div className="absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full border border-samay-teal/10" />

        <div className="relative mx-auto grid max-w-[1480px] items-center gap-14 px-6 py-20 md:px-14 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="relative z-10">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-samay-teal">
                Where We Are
              </p>
              <span className="rounded-full border border-samay-teal/20 bg-white/70 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-samay-teal">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-samay-teal" />
                Now Live
              </span>
            </div>

            <h1 className="max-w-[750px] text-[44px] font-medium leading-[1.12] tracking-[-0.045em] text-samay-navy sm:text-5xl md:text-6xl lg:text-[72px]">
              Care that&apos;s
              <span className="block font-semibold text-samay-teal">
                closer to you.
              </span>
            </h1>

            <p className="mt-8 max-w-[560px] text-base leading-[2] text-slate-600 md:text-lg">
              Wherever a hospital visit takes you, having someone by your side
              can make a difference. Samay Care is currently live across Delhi
              NCR, bringing practical, non-clinical hospital companion
              assistance closer to patients and families.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="https://care.samaycare.com"
                className="group inline-flex min-h-[58px] items-center gap-5 bg-samay-navy px-7 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-500 hover:bg-samay-teal"
              >
                Book a CareBuddy
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#live-locations"
                className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-samay-navy transition-colors hover:text-samay-teal"
              >
                Explore locations
                <MapPin size={15} />
              </a>
            </div>

            <div className="mt-16 flex items-center gap-5 border-t border-samay-navy/10 pt-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-samay-gold/50 text-samay-gold">
                <Navigation size={19} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-samay-navy">
                  Currently serving Delhi NCR
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Delhi · Gurugram · Noida · Faridabad
                </p>
              </div>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-[590px]">
            <div className="absolute -right-5 -top-5 h-full w-full border border-samay-gold/50 md:-right-7 md:-top-7" />

            <div className="relative aspect-[5/4] overflow-hidden bg-[#dce9e5] md:aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85"
                alt="Healthcare support and patient assistance"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-samay-navy/55 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9">
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/70">
                  Samay Care · Delhi NCR
                </p>
                <p className="mt-3 max-w-[350px] text-2xl font-medium leading-snug text-white md:text-3xl">
                  Bringing a helping hand closer to home.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-5 hidden bg-white p-5 shadow-[0_15px_50px_rgba(8,39,71,0.10)] sm:block md:-left-12 md:p-7">
              <div className="flex items-center gap-2 text-samay-teal">
                <CheckCircle2 size={17} />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em]">
                  Service live
                </span>
              </div>
              <p className="mt-3 text-3xl font-medium text-samay-navy">
                04
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-slate-500">
                Delhi NCR locations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE LOCATIONS */}
      <section
        id="live-locations"
        className="px-6 py-24 md:px-14 md:py-32"
      >
        <div className="mx-auto max-w-[1350px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-[700px]">
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-samay-gold" />
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-samay-teal">
                  Our Current Reach
                </p>
              </div>

              <h2 className="mt-7 text-4xl font-medium leading-tight tracking-[-0.04em] text-samay-navy md:text-5xl">
                Now welcoming bookings across Delhi NCR.
              </h2>

              <p className="mt-5 max-w-[600px] text-sm leading-8 text-slate-500">
                Our CareBuddy service is currently available across four
                locations in the Delhi NCR region. Choose your location and
                explore hospital visit assistance.
              </p>
            </div>

            <div className="flex items-center gap-3 border-b border-samay-gold/50 pb-4">
              <span className="h-2 w-2 rounded-full bg-samay-teal" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-samay-navy">
                Delhi NCR · Live
              </span>
            </div>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {liveCities.map((city) => (
              <article
                key={city.number}
                className="group relative flex min-h-[290px] flex-col overflow-hidden border border-slate-200/80 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-samay-teal/30 hover:shadow-[0_20px_55px_rgba(8,39,71,0.08)] md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] text-samay-gold">
                    {city.number}
                  </span>

                  <span className="flex items-center gap-2 rounded-full bg-samay-mint px-3 py-2 text-[8px] font-bold uppercase tracking-[0.12em] text-samay-teal">
                    <span className="h-1.5 w-1.5 rounded-full bg-samay-teal" />
                    Live
                  </span>
                </div>

                <div className="mt-10">
                  <MapPin
                    size={21}
                    strokeWidth={1.4}
                    className="text-samay-teal transition-transform duration-500 group-hover:-translate-y-1"
                  />

                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-samay-navy">
                    {city.name}
                  </h3>

                  {city.alternate && (
                    <p className="mt-1 text-[10px] text-slate-400">
                      Also known as {city.alternate}
                    </p>
                  )}

                  <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.18em] text-samay-gold">
                    {city.tag}
                  </p>

                  <p className="mt-4 text-xs leading-7 text-slate-500">
                    {city.description}
                  </p>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
                    Service available
                  </span>
                  <CheckCircle2
                    size={17}
                    className="text-samay-teal"
                    strokeWidth={1.5}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* UPCOMING EXPANSION */}
      <section className="relative overflow-hidden bg-samay-navy px-6 py-24 text-white md:px-14 md:py-32">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />
        <div className="absolute -left-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/[0.06]" />
        <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-samay-teal/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-[1350px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-samay-gold">
                The Journey Continues
              </p>
            </div>

            <h2 className="mt-7 text-4xl font-medium leading-[1.2] tracking-[-0.04em] md:text-5xl lg:text-6xl">
              More cities.
              <span className="block text-[#83d4c9]">
                More care ahead.
              </span>
            </h2>

            <p className="mt-7 max-w-[480px] text-sm leading-8 text-white/55">
              Delhi NCR is just the beginning. We&apos;re looking forward to
              bringing the Samay Care experience to more cities across India.
              Our expansion journey is underway, and new locations will be
              announced as services become available.
            </p>

            <div className="mt-10 inline-flex items-center gap-3 border border-white/15 px-5 py-4">
              <Clock3 size={17} className="text-samay-gold" />
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/80">
                Other cities · Coming soon
              </span>
            </div>
          </div>

          <div className="relative border border-white/15 bg-white/[0.035] p-7 md:p-10">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div className="flex items-center gap-3">
                <Globe2 size={20} className="text-samay-gold" />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                  Expanding Across India
                </p>
              </div>
              <Sparkles size={17} className="text-samay-gold" />
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {upcomingRegions.map((city) => (
                <div
                  key={city}
                  className="group flex min-h-[92px] flex-col justify-between border border-white/10 bg-white/[0.035] p-4 transition-all duration-300 hover:border-samay-gold/50 hover:bg-white/[0.07]"
                >
                  <span className="text-sm font-medium text-white/85">
                    {city}
                  </span>
                  <span className="text-[8px] font-bold uppercase tracking-[0.15em] text-samay-gold/80">
                    Coming soon
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-7 text-[10px] leading-6 text-white/35">
              These are illustrative upcoming expansion destinations, not
              currently available service locations. Availability will be
              announced city by city.
            </p>
          </div>
        </div>
      </section>

      {/* CLOSING MESSAGE */}
      <section className="bg-[#edf5f3] px-6 py-20 md:px-14 md:py-24">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-samay-teal">
            Wherever You Are
          </p>

          <h2 className="mt-6 max-w-[800px] text-4xl font-medium leading-tight tracking-[-0.04em] text-samay-navy md:text-5xl">
            Start with care, right here in Delhi NCR.
          </h2>

          <p className="mt-6 max-w-[580px] text-sm leading-8 text-slate-500">
            If you&apos;re in Delhi, Gurugram, Noida or Faridabad, explore how a
            CareBuddy can support your next hospital visit.
          </p>

          <a
            href="https://care.samaycare.com"
            className="group mt-9 inline-flex min-h-[58px] items-center gap-5 bg-samay-navy px-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-500 hover:bg-samay-teal"
          >
            Explore CareBuddy Services
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </section>

      <CTA />
    </main>
  );
}
