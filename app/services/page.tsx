
import type { Metadata } from "next";
import Image from "next/image";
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
  MapPin,
  MoveUpRight,
  ClipboardList,
  HeartHandshake,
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
    image: "/images/hero-carebuddy.jpg",
    imageAlt: "CareBuddy offering practical assistance during a hospital journey",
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
    image: "/images/carebuddy-on-the-way.jpg",
    imageAlt: "Practical support during a hospital visit",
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
    image: null,
    imageAlt: "",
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
    icon: HeartHandshake,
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
    <main className="overflow-hidden bg-[#f8faf8] text-[#203244]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#061f35] text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:76px_76px]" />

        <div className="pointer-events-none absolute -right-40 -top-48 h-[650px] w-[650px] rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute -right-10 -top-20 h-[420px] w-[420px] rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[550px] w-[550px] rounded-full bg-[#079f9d]/15 blur-[120px]" />

        <div className="relative mx-auto grid max-w-[1480px] items-center gap-16 px-6 pb-24 pt-20 md:px-12 md:pb-32 md:pt-28 lg:grid-cols-[1.05fr_.95fr] lg:px-20">

          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#78d1c5] shadow-[0_0_14px_rgba(120,209,197,0.8)]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-white/80">
                THOUGHTFUL HEALTHCARE ASSISTANCE
              </span>
            </div>

            <p className="mt-12 text-[10px] font-extrabold uppercase tracking-[0.34em] text-[#78d1c5]">
              THE SAMAY CARE COLLECTION
            </p>

            <h1 className="mt-7 max-w-[760px] text-[clamp(2.5rem,6.3vw,5rem)] font-semibold leading-[1.15] tracking-[-0.030em]">
              Every healthcare
              <br />
              journey deserves
              <br />
              <span className="font-medium text-[#78d1c5]">
                thoughtful support.
              </span>
            </h1>

            <p className="mt-9 max-w-[520px] text-[14px] leading-[2] text-white/65 md:text-[15px]">
              From an outpatient consultation to a planned surgery
              or hospital stay, Samay Care helps patients and families
              navigate the practical details around healthcare.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/how-it-works"
                className="group inline-flex min-h-[58px] items-center gap-6 rounded-full bg-[#079f9d] px-7 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#082747]"
              >
                Discover how it works
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </Link>

              <Link
                href="/carebuddy"
                className="inline-flex min-h-[58px] items-center gap-3 rounded-full border border-white/20 px-7 text-[10px] font-bold uppercase tracking-[0.15em] text-white/85 transition hover:border-[#78d1c5] hover:bg-white/[0.06]"
              >
                Meet your CareBuddy
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-14 grid max-w-[510px] grid-cols-3 border-t border-white/15 pt-7">
              <div className="pr-3">
                <HeartPulse size={19} className="text-[#78d1c5]" />
                <p className="mt-3 text-[10px] font-semibold leading-5 text-white/80">
                  Surgery Care
                </p>
              </div>
              <div className="border-l border-white/15 px-4">
                <CalendarCheck size={19} className="text-[#78d1c5]" />
                <p className="mt-3 text-[10px] font-semibold leading-5 text-white/80">
                  OPD Assistance
                </p>
              </div>
              <div className="border-l border-white/15 pl-4">
                <Hospital size={19} className="text-[#78d1c5]" />
                <p className="mt-3 text-[10px] font-semibold leading-5 text-white/80">
                  IPD Assistance
                </p>
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="absolute -inset-4 rounded-[2.5rem] border border-white/15" />
            <div className="absolute -inset-8 rounded-[3rem] border border-white/[0.06]" />

            <div className="relative aspect-[4/4.7] overflow-hidden rounded-[2rem] bg-[#173c50] shadow-2xl shadow-black/30">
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
                  SUPPORT BEYOND THE APPOINTMENT
                </p>
                <h2 className="mt-4 max-w-sm text-3xl font-semibold leading-[1.12] tracking-[-0.045em] text-white md:text-4xl">
                  Because the journey around care matters too.
                </h2>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-3 max-w-[245px] rounded-2xl border border-white/70 bg-white p-5 text-[#203244] shadow-2xl shadow-black/20 md:-left-10 md:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf5f3]">
                  <HeartHandshake size={21} className="text-[#079f9d]" />
                </div>
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#079f9d]">
                    THE CAREBUDDY EXPERIENCE
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#082747]">
                    Human support, in person
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[10px] leading-6 text-slate-500">
                Practical, non-clinical assistance for hospital journeys.
              </p>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-5 px-6 py-5 md:px-12 lg:px-20">
            <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-white/45">
              THREE DISTINCT JOURNEYS. ONE THOUGHTFUL APPROACH.
            </p>
            <p className="text-[10px] font-semibold text-white/70">
              Currently serving Delhi NCR
            </p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[1fr_.85fr] lg:items-end">
          <div>
            <p className="mb-6 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
              OUR APPROACH
            </p>

            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-[-0.065em] text-[#082747] md:text-6xl">
              More than a hospital visit.
              <br />
              <span className="text-[#079f9d]">
                Support for the journey around it.
              </span>
            </h2>
          </div>

          <p className="max-w-lg text-[13px] leading-[2.1] text-slate-500 lg:ml-auto md:text-sm">
            Healthcare journeys involve appointments, registrations,
            queues, departments, diagnostics and many other practical
            details. Our services are designed to help make these
            non-clinical steps easier to navigate.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-[1320px] grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            ["01", "Surgery Care", "Support around a planned surgical journey."],
            ["02", "OPD Assistance", "Practical help with outpatient visits."],
            ["03", "IPD Assistance", "Coordination through a hospital stay."],
          ].map(([number, title, description]) => (
            <div
              key={number}
              className="group border-t border-[#dce7e3] pt-6 transition-colors hover:border-[#079f9d]"
            >
              <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#079f9d]">
                {number}
              </p>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#082747]">
                {title}
              </h3>
              <p className="mt-2 text-xs leading-7 text-slate-500">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICE COLLECTION */}
      <section className="bg-[#f1f6f3] px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1320px]">

          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
                FIND YOUR SUPPORT
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.06em] text-[#082747] md:text-5xl">
                Thoughtful support,
                <br />
                <span className="text-[#079f9d]">at every stage.</span>
              </h2>
            </div>

            <p className="max-w-sm text-[13px] leading-8 text-slate-500">
              Explore the assistance that best fits your stage
              of the healthcare journey.
            </p>
          </div>

          <div className="space-y-7">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isNavy = service.theme === "navy";
              const isMint = service.theme === "mint";

              return (
                <article
                  key={service.number}
                  className={`group relative grid overflow-hidden rounded-[1.8rem] border transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#082747]/[0.08] lg:grid-cols-[.88fr_1.12fr] ${
                    isNavy
                      ? "border-[#082747] bg-[#082747] text-white"
                      : isMint
                        ? "border-[#dcebe6] bg-[#eaf5f3] text-[#082747]"
                        : "border-[#e5ece9] bg-white text-[#082747]"
                  }`}
                >
                  {/* IMAGE / VISUAL PANEL */}
                  <div className="relative min-h-[280px] overflow-hidden lg:min-h-[480px]">
                    {service.image ? (
                      <>
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 45vw"
                          className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#061f35]/75 via-transparent to-transparent" />
                      </>
                    ) : (
                      <div className="absolute inset-0 overflow-hidden bg-[#dcebe6]">
                        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-[#079f9d]/20" />
                        <div className="absolute -right-4 -top-4 h-48 w-48 rounded-full border border-[#079f9d]/20" />
                        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-white/60 blur-3xl" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#079f9d]/20 bg-white/70 shadow-xl shadow-[#082747]/[0.05]">
                            <Hospital
                              size={58}
                              strokeWidth={1}
                              className="text-[#079f9d]"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="absolute left-7 top-7 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-[10px] font-bold text-white backdrop-blur-md">
                        {service.number}
                      </span>
                      <span className="rounded-full border border-white/30 bg-[#061f35]/25 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                        {service.category}
                      </span>
                    </div>

                    <div className="absolute bottom-7 left-7 right-7">
                      <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-white/70">
                        SAMAY CARE SERVICES
                      </p>
                      <p className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                        {service.title}
                      </p>
                    </div>
                  </div>

                  {/* SERVICE CONTENT */}
                  <div className="flex flex-col p-7 md:p-10 lg:p-12">
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full ${
                          isNavy ? "bg-white/10" : "bg-[#079f9d]/10"
                        }`}
                      >
                        <Icon
                          size={22}
                          strokeWidth={1.5}
                          className={isNavy ? "text-[#78d1c5]" : "text-[#079f9d]"}
                        />
                      </div>
                      <span
                        className={`text-[9px] font-bold uppercase tracking-[0.2em] ${
                          isNavy ? "text-white/40" : "text-slate-400"
                        }`}
                      >
                        SERVICE {service.number}
                      </span>
                    </div>

                    <h3 className="mt-8 text-3xl font-semibold tracking-[-0.055em] md:text-4xl">
                      {service.title}
                    </h3>

                    <p
                      className={`mt-3 text-sm font-semibold ${
                        isNavy ? "text-[#78d1c5]" : "text-[#079f9d]"
                      }`}
                    >
                      {service.subtitle}
                    </p>

                    <p
                      className={`mt-5 max-w-xl text-[13px] leading-[2] ${
                        isNavy ? "text-white/65" : "text-slate-500"
                      }`}
                    >
                      {service.description}
                    </p>

                    <div
                      className={`mt-8 border-t pt-7 ${
                        isNavy ? "border-white/15" : "border-slate-200"
                      }`}
                    >
                      <p
                        className={`mb-5 text-[9px] font-extrabold uppercase tracking-[0.22em] ${
                          isNavy ? "text-white/45" : "text-slate-400"
                        }`}
                      >
                        HOW WE CAN HELP
                      </p>

                      <ul className="grid gap-4 sm:grid-cols-1">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                isNavy
                                  ? "bg-[#78d1c5]/15 text-[#78d1c5]"
                                  : "bg-[#079f9d]/10 text-[#079f9d]"
                              }`}
                            >
                              <Check size={12} />
                            </span>
                            <span
                              className={`text-xs leading-6 ${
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
                        className={`group/link inline-flex min-h-[56px] w-full items-center justify-between rounded-full px-6 text-[10px] font-extrabold uppercase tracking-[0.14em] transition-all duration-300 ${
                          isNavy
                            ? "bg-[#079f9d] text-white hover:bg-white hover:text-[#082747]"
                            : "bg-[#082747] text-white hover:bg-[#079f9d]"
                        }`}
                      >
                        Explore {service.title}
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform group-hover/link:rotate-45">
                          <ArrowUpRight size={16} />
                        </span>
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
      <section className="bg-white px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1320px] items-center gap-16 lg:grid-cols-[.9fr_1.1fr]">

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
              THE CAREBUDDY EXPERIENCE
            </p>

            <h2 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-[-0.06em] text-[#082747] md:text-6xl">
              A real person.
              <br />
              <span className="text-[#079f9d]">
                A more supported journey.
              </span>
            </h2>

            <p className="mt-8 text-[13px] leading-[2.1] text-slate-500 md:text-sm">
              Behind every service is a trained, verified CareBuddy
              who can help with practical, non-clinical aspects of the
              hospital journey. Depending on the booking, your
              CareBuddy may meet you at the hospital or accompany
              you from home.
            </p>

            <Link
              href="/carebuddy"
              className="group mt-9 inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#079f9d] transition-colors hover:text-[#082747]"
            >
              Get to know your CareBuddy
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid gap-px overflow-hidden rounded-[1.5rem] border border-[#e5ece9] bg-[#e5ece9] sm:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="group min-h-[220px] bg-[#f7faf8] p-7 transition-colors duration-300 hover:bg-white md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf5f3] transition-colors group-hover:bg-[#079f9d]">
                      <Icon
                        size={21}
                        strokeWidth={1.5}
                        className="text-[#079f9d] transition-colors group-hover:text-white"
                      />
                    </div>
                    <span className="text-[10px] font-bold tracking-widest text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-8 text-base font-semibold text-[#082747]">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-xs leading-7 text-slate-500">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS STRIP */}
      <section className="bg-[#061f35] px-6 py-20 text-white md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#78d1c5]">
              A SIMPLE PROCESS
            </p>
            <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-[1.15] tracking-[-0.05em] md:text-5xl">
              The right assistance begins with understanding your needs.
            </h2>
            <p className="mt-5 max-w-xl text-[13px] leading-8 text-white/55">
              Discover how booking, coordination and CareBuddy
              assistance come together in five clear steps.
            </p>
          </div>

          <Link
            href="/how-it-works"
            className="group inline-flex min-h-[58px] items-center justify-between gap-7 rounded-full bg-[#079f9d] px-7 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition-all hover:-translate-y-1 hover:bg-white hover:text-[#082747]"
          >
            Explore the process
            <ArrowUpRight size={17} className="transition-transform group-hover:rotate-45" />
          </Link>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="bg-[#eaf5f3] px-6 py-20 md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
              CURRENT SERVICE AVAILABILITY
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-[#082747] md:text-5xl">
              Currently serving Delhi NCR.
            </h2>

            <p className="mt-5 max-w-xl text-[13px] leading-8 text-slate-500">
              Samay Care services are currently available across
              Delhi, Gurugram, Noida and Faridabad.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {["Delhi", "Gurugram", "Noida", "Faridabad"].map((city) => (
                <span
                  key={city}
                  className="inline-flex items-center gap-2 rounded-full border border-[#079f9d]/20 bg-white/70 px-4 py-2 text-[10px] font-semibold text-[#082747]"
                >
                  <MapPin size={12} className="text-[#079f9d]" />
                  {city}
                </span>
              ))}
            </div>
          </div>

          <Link
            href="/service-areas"
            className="inline-flex min-h-[56px] shrink-0 items-center justify-between gap-6 rounded-full border border-[#082747]/20 px-7 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#082747] transition-all hover:border-[#079f9d] hover:bg-[#079f9d] hover:text-white"
          >
            View service areas
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* SERVICE BOUNDARIES */}
      <section className="bg-white px-6 py-16 md:px-12 md:py-20 lg:px-20">
        <div className="mx-auto flex max-w-[1100px] items-start gap-5 rounded-[1.5rem] border border-[#e5ece9] bg-[#f8faf8] p-7 md:p-10">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eaf5f3] text-[#079f9d]">
            <ShieldCheck size={22} />
          </div>

          <div>
            <p className="text-[9px] font-extrabold uppercase tracking-[0.23em] text-[#079f9d]">
              CLEAR ROLES. THOUGHTFUL SUPPORT.
            </p>
            <h2 className="mt-3 text-lg font-semibold text-[#082747] md:text-xl">
              Understanding our role
            </h2>
            <p className="mt-3 text-[12px] leading-7 text-slate-500 md:text-[13px]">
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
