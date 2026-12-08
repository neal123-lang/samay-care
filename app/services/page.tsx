
import type { Metadata } from "next";
import Link from "next/link";
import CTA from "@/components/CTA";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  HeartPulse,
  Hospital,
  ShieldCheck,
  Users,
  Clock3,
  Check,
  MoveUpRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services | Surgery, OPD & IPD Assistance | Samay Care",
  description:
    "Explore Samay Care's Surgery Care, OPD Assistance and IPD Assistance. Thoughtful, non-clinical CareBuddy support for hospital journeys across Delhi NCR.",
  keywords: [
    "Hospital Assistance Services Delhi NCR",
    "Surgery Care Assistance",
    "OPD Assistance",
    "IPD Assistance",
    "CareBuddy Services",
    "Patient Assistance Services",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Our Services | Samay Care",
    description:
      "Thoughtful non-clinical assistance for surgery, outpatient visits and hospital stays.",
    url: "https://samaycare.com/services",
    type: "website",
  },
};

const services = [
  {
    number: "01",
    category: "SURGICAL JOURNEY",
    title: "Surgery Care",
    subtitle: "Support through every stage of the journey.",
    description:
      "A surgery journey involves more than the procedure itself. A CareBuddy helps with the practical, non-clinical arrangements surrounding your hospital visit, so you and your family can navigate the process with greater clarity.",
    href: "/services/surgery-care",
    icon: HeartPulse,
    features: [
      "Pre-surgery visit coordination",
      "Hospital arrival and formalities",
      "Practical assistance around the journey",
    ],
    theme: "navy",
  },
  {
    number: "02",
    category: "OUTPATIENT JOURNEY",
    title: "OPD Assistance",
    subtitle: "Your hospital visit, made simpler.",
    description:
      "From appointment coordination and registration to navigating departments, diagnostics and reports, a CareBuddy helps you manage the practical steps of an outpatient visit.",
    href: "/services/opd-assistance",
    icon: CalendarCheck,
    features: [
      "Appointment and arrival coordination",
      "Registration and hospital navigation",
      "Diagnostics and report collection assistance",
    ],
    theme: "white",
  },
  {
    number: "03",
    category: "INPATIENT JOURNEY",
    title: "IPD Assistance",
    subtitle: "A more supported hospital stay.",
    description:
      "A hospital stay can involve many practical details for patients and families. A CareBuddy can help navigate non-clinical coordination during the stay and assist with relevant journey updates.",
    href: "/services/ipd-assistance",
    icon: Hospital,
    features: [
      "Admission and hospital formalities",
      "Room and department navigation",
      "Discharge and follow-up coordination",
    ],
    theme: "mint",
  },
];

const benefits = [
  {
    icon: Clock3,
    title: "Time and convenience",
    description:
      "Help navigating the practical steps that can otherwise take time and attention.",
  },
  {
    icon: HeartPulse,
    title: "Human assistance",
    description:
      "A real CareBuddy who can be physically present when practical support matters.",
  },
  {
    icon: Users,
    title: "Family connection",
    description:
      "Relevant journey updates can help families stay involved, subject to patient consent and available features.",
  },
  {
    icon: ShieldCheck,
    title: "Clear responsibilities",
    description:
      "Trained, verified CareBuddies provide non-clinical assistance within a clearly defined role.",
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-samay-ivory text-samay-ink">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-samay-navy text-white">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-48 h-[620px] w-[620px] rounded-full border border-white/[0.07]" />
          <div className="absolute -right-12 -top-20 h-[400px] w-[400px] rounded-full border border-white/[0.07]" />
          <div className="absolute -bottom-56 -left-40 h-[520px] w-[520px] rounded-full bg-samay-teal/15 blur-[110px]" />
        </div>

        <div className="mx-auto max-w-[1400px] px-6 pb-24 pt-24 text-center md:px-12 md:pb-32 md:pt-32">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-samay-teal" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-[#72d0c6]">
              THOUGHTFUL HEALTHCARE ASSISTANCE
            </span>
            <span className="h-px w-9 bg-samay-teal" />
          </div>

          <h1 className="mx-auto mt-9 max-w-5xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] md:text-6xl lg:text-[76px]">
            Every healthcare journey
            <span className="mt-3 block text-[#72d0c6]">
              deserves thoughtful support.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-[680px] text-base leading-8 text-white/65 md:text-lg md:leading-9">
            From an outpatient consultation to a planned surgery or
            hospital stay, Samay Care helps patients and families
            navigate the practical details around healthcare.
          </p>

          <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/how-it-works"
              className="inline-flex min-h-[56px] items-center justify-center gap-3 bg-samay-teal px-8 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-samay-navy"
            >
              Discover How It Works
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/carebuddy"
              className="inline-flex min-h-[56px] items-center justify-center gap-3 border border-white/25 px-8 text-xs font-bold text-white transition-all duration-300 hover:border-[#72d0c6] hover:text-[#72d0c6]"
            >
              Meet Your CareBuddy
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mx-auto mt-20 grid max-w-[760px] grid-cols-3 border-t border-white/15 pt-8">
            {[
              ["01", "Surgery Care"],
              ["02", "OPD Assistance"],
              ["03", "IPD Assistance"],
            ].map(([number, title]) => (
              <div key={number} className="px-2">
                <p className="text-[11px] font-bold tracking-widest text-[#72d0c6]">
                  {number}
                </p>
                <p className="mt-3 text-xs font-medium text-white/75 md:text-sm">
                  {title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-16">
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] text-samay-teal">
              OUR SERVICES
            </p>

            <h2 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.15] tracking-[-0.05em] text-samay-navy md:text-5xl">
              More than a hospital visit.
              <span className="mt-2 block text-samay-teal">
                Support for the journey around it.
              </span>
            </h2>
          </div>

          <div className="md:pb-1">
            <p className="text-sm leading-8 text-slate-500 md:text-base">
              Healthcare journeys involve appointments, registrations,
              queues, departments, diagnostics and many other practical
              details. Our services are designed to help make these
              non-clinical steps easier to navigate.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section className="bg-samay-ivory px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1400px]">

          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[0.25em] text-samay-teal">
                FIND YOUR SUPPORT
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-samay-navy md:text-4xl">
                Three services. One thoughtful approach.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-slate-500">
              Choose the assistance that fits your stage of the
              healthcare journey.
            </p>
          </div>

          <div className="grid items-stretch gap-5 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              const isNavy = service.theme === "navy";
              const isMint = service.theme === "mint";

              return (
                <article
                  key={service.number}
                  className={`group relative flex h-full flex-col overflow-hidden border transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(8,39,71,0.10)] ${
                    isNavy
                      ? "border-samay-navy bg-samay-navy text-white"
                      : isMint
                        ? "border-[#dcebe6] bg-[#eaf5f3] text-samay-navy"
                        : "border-slate-200 bg-white text-samay-navy"
                  }`}
                >
                  {/* Card top */}
                  <div className="flex items-center justify-between px-7 pt-7 md:px-8 md:pt-8">
                    <span
                      className={`text-[11px] font-bold tracking-[0.2em] ${
                        isNavy ? "text-[#72d0c6]" : "text-samay-teal"
                      }`}
                    >
                      {service.number}
                    </span>

                    <span
                      className={`text-[9px] font-bold tracking-[0.16em] ${
                        isNavy ? "text-white/45" : "text-slate-400"
                      }`}
                    >
                      {service.category}
                    </span>
                  </div>

                  {/* Card content */}
                  <div className="flex flex-1 flex-col px-7 pb-8 pt-9 md:px-8">
                    <div
                      className={`flex h-[58px] w-[58px] items-center justify-center ${
                        isNavy
                          ? "bg-white/10 text-[#72d0c6]"
                          : "bg-samay-teal/10 text-samay-teal"
                      }`}
                    >
                      <Icon size={27} strokeWidth={1.6} />
                    </div>

                    <h3 className="mt-8 text-[27px] font-semibold tracking-[-0.045em] md:text-[30px]">
                      {service.title}
                    </h3>

                    <p
                      className={`mt-2 min-h-[44px] text-sm font-semibold ${
                        isNavy ? "text-[#72d0c6]" : "text-samay-teal"
                      }`}
                    >
                      {service.subtitle}
                    </p>

                    <p
                      className={`mt-5 min-h-[144px] text-[13px] leading-[1.9] ${
                        isNavy ? "text-white/65" : "text-slate-500"
                      }`}
                    >
                      {service.description}
                    </p>

                    <div
                      className={`mt-7 border-t pt-6 ${
                        isNavy ? "border-white/15" : "border-slate-200"
                      }`}
                    >
                      <p
                        className={`mb-5 text-[9px] font-bold tracking-[0.2em] ${
                          isNavy ? "text-white/50" : "text-slate-400"
                        }`}
                      >
                        HOW WE CAN HELP
                      </p>

                      <ul className="space-y-4">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-3"
                          >
                            <Check
                              size={15}
                              className={`mt-0.5 shrink-0 ${
                                isNavy ? "text-[#72d0c6]" : "text-samay-teal"
                              }`}
                            />
                            <span
                              className={`text-xs leading-5 ${
                                isNavy ? "text-white/80" : "text-slate-600"
                              }`}
                            >
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-9">
                      <Link
                        href={service.href}
                        className={`flex min-h-[52px] w-full items-center justify-between px-5 text-xs font-bold transition-all duration-300 ${
                          isNavy
                            ? "bg-samay-teal text-white hover:bg-white hover:text-samay-navy"
                            : "bg-samay-navy text-white hover:bg-samay-teal"
                        }`}
                      >
                        Explore {service.title}
                        <ArrowUpRight
                          size={17}
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAREBUDDY EXPERIENCE */}
      <section className="bg-white px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">

          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] text-samay-teal">
              THE CAREBUDDY EXPERIENCE
            </p>

            <h2 className="mt-6 text-4xl font-semibold leading-[1.15] tracking-[-0.05em] text-samay-navy md:text-5xl">
              A real person.
              <span className="mt-2 block text-samay-teal">
                A more supported journey.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-slate-500 md:text-base">
              Behind every service is a trained, verified CareBuddy
              who can help with practical, non-clinical aspects of the
              hospital journey. Depending on the booking, your
              CareBuddy may meet you at the hospital or accompany
              you from home.
            </p>

            <Link
              href="/carebuddy"
              className="group mt-9 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.13em] text-samay-teal transition-colors hover:text-samay-navy"
            >
              Get to Know Your CareBuddy
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="min-h-[205px] bg-[#f5f9f7] p-7 md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={24}
                      strokeWidth={1.6}
                      className="text-samay-teal"
                    />
                    <span className="text-[10px] font-bold tracking-widest text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-7 text-base font-semibold text-samay-navy">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-slate-500">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="bg-[#eaf5f3] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] text-samay-teal">
              CURRENT SERVICE AVAILABILITY
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-samay-navy md:text-4xl">
              Currently serving Delhi NCR.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
              Samay Care services are currently available across
              Delhi, Gurugram, Noida and Faridabad.
            </p>
          </div>

          <Link
            href="/service-areas"
            className="inline-flex min-h-[54px] shrink-0 items-center justify-center gap-4 border border-samay-teal px-7 text-xs font-bold text-samay-navy transition-all duration-300 hover:bg-samay-teal hover:text-white"
          >
            View Service Areas
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* SERVICE BOUNDARIES */}
      <section className="bg-white px-6 py-12 md:px-12 md:py-16">
        <div className="mx-auto flex max-w-[1100px] items-start gap-5 border border-slate-200 p-6 md:p-8">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#eaf5f3] text-samay-teal">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h2 className="text-sm font-bold text-samay-navy">
              Understanding our role
            </h2>
            <p className="mt-2 text-xs leading-7 text-slate-500 md:text-sm">
              Samay Care is a healthcare convenience and coordination
              platform. CareBuddies provide non-clinical assistance
              with practical aspects of the hospital journey. Samay
              Care is not a hospital, clinic, doctor marketplace,
              pharmacy, diagnostic laboratory or nursing agency.
              Medical advice, diagnosis, treatment and clinical care
              remain with qualified healthcare professionals.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CTA />

    </main>
  );
}
