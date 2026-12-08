
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Users,
  CheckCircle2,
  Clock3,
  Sparkles,
  MoveUpRight,
  CalendarCheck,
} from "lucide-react";

import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import { site } from "@/lib/site";
import Image from "next/image";

const stages = [
  "Appointment",
  "Registration",
  "Token & queue",
  "Navigation",
  "Consultation",
  "Diagnostics",
  "Pharmacy",
  "Reports",
  "Follow-up",
];

const services = [
  {
    number: "01",
    title: "OPD Assistance",
    description:
      "Thoughtful support throughout outpatient visits, from registration and queues to diagnostics and reports.",
    href: "/services/opd-assistance",
    tag: "Outpatient care",
  },
  {
    number: "02",
    title: "IPD Assistance",
    description:
      "Reliable assistance with the many non-clinical arrangements surrounding a hospital stay.",
    href: "/services/ipd-assistance",
    tag: "Inpatient care",
  },
  {
    number: "03",
    title: "Hospital Companion",
    description:
      "A familiar, reassuring presence to accompany your loved one through their hospital journey.",
    href: "/services/hospital-companion",
    tag: "Personal assistance",
  },
  {
    number: "04",
    title: "Patient Companion",
    description:
      "Considerate, practical support for patients and families when having someone beside them matters.",
    href: "/services/patient-companion",
    tag: "Dedicated support",
  },
];

const journeyUpdates = [
  "CareBuddy arrives",
  "Registration completed",
  "Consultation completed",
  "Diagnostics coordinated",
  "Reports collected",
];

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Trained & verified CareBuddies",
    description: "A person you can feel confident meeting",
  },
  {
    icon: HeartHandshake,
    title: "Human-centred assistance",
    description: "Thoughtful, non-clinical practical support",
  },
  {
    icon: Users,
    title: "Families stay connected",
    description: "Relevant journey updates, with consent",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-samay-ivory">

      {/* ================= HERO ================= */}

      <section className="relative isolate overflow-hidden bg-[#edf5f2]">

        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-52 -top-52 h-[750px] w-[750px] rounded-full border border-samay-teal/[0.10]" />
        <div className="pointer-events-none absolute -right-32 -top-32 h-[550px] w-[550px] rounded-full border border-samay-teal/[0.10]" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-white/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1480px] items-center gap-16 px-6 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28 lg:grid-cols-[1.05fr_.95fr] lg:gap-12 lg:px-15">

          {/* Hero content */}

          <div className="relative z-10">

            <div className="inline-flex items-center gap-3 rounded-full border border-samay-teal/20 bg-white/70 px-5 py-3 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-samay-teal opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-samay-teal" />
              </span>
              <span className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-samay-navy">
                Now serving Delhi NCR
              </span>
            </div>

            <p className="mt-12 text-[10px] font-bold uppercase tracking-[0.35em] text-samay-teal">
              A MORE THOUGHTFUL WAY TO CARE
            </p>

            <h1 className="mt-7 max-w-[760px] text-[clamp(3.4rem,6.3vw,6.4rem)] font-semibold leading-[1.02] tracking-[-0.075em] text-samay-navy">
              Your loved one
              <br />
              is not alone.
              <br />
              <span className="text-samay-teal">
                Neither are you.
              </span>
            </h1>

            <p className="mt-9 max-w-[540px] text-[15px] leading-[2] text-slate-600 md:text-base">
              Healthcare journeys deserve more than coordination.
              They deserve a human presence. A dedicated CareBuddy
              accompanies your loved one, simplifies hospital visits
              and helps your family stay connected.
            </p>

            <div className="mt-11 flex flex-col gap-4 sm:flex-row">

              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[60px] items-center justify-center gap-5 rounded-full bg-samay-navy px-8 text-[10px] font-extrabold uppercase tracking-[0.17em] text-white shadow-xl shadow-samay-navy/15 transition-all duration-500 hover:-translate-y-1 hover:bg-samay-teal"
              >
                Book a CareBuddy

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </a>

              <Link
                href="/how-it-works"
                className="group inline-flex min-h-[60px] items-center justify-center gap-4 rounded-full border border-samay-navy/15 bg-white/60 px-8 text-[10px] font-extrabold uppercase tracking-[0.15em] text-samay-navy backdrop-blur-sm transition-all duration-300 hover:border-samay-teal hover:bg-white"
              >
                Discover our approach
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>

            </div>

            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-samay-navy/10 pt-8">

              <div className="flex items-center gap-3">
                <ShieldCheck size={19} strokeWidth={1.5} className="text-samay-teal" />
                <span className="text-[10px] font-bold tracking-wide text-samay-navy">
                  Trained & verified
                </span>
              </div>

              <div className="flex items-center gap-3">
                <HeartHandshake size={19} strokeWidth={1.5} className="text-samay-teal" />
                <span className="text-[10px] font-bold tracking-wide text-samay-navy">
                  Human assistance
                </span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={19} strokeWidth={1.5} className="text-samay-teal" />
                <span className="text-[10px] font-bold tracking-wide text-samay-navy">
                  Delhi NCR
                </span>
              </div>

            </div>
          </div>

          {/* Hero image */}

          <div className="relative mx-auto w-full max-w-[650px] lg:ml-auto">

            <div className="absolute -inset-5 rounded-[2.5rem] border border-samay-teal/10" />

            <div className="relative aspect-[4/4.7] overflow-hidden rounded-[2rem] bg-[#dce9e5] shadow-2xl shadow-samay-navy/15">

              <Image
                            src="/images/hero-carebuddy.jpg"
                            alt="hero-carebuddy"
                            width={220}
                            height={54}
                            priority
                            className="h-auto w-[500px] transition-opacity duration-300 group-hover:opacity-80 md:w-[185px] lg:w-full"
                          />

            
            </div>

            {/* Floating care card */}

            <div className="absolute -bottom-8 -left-5 max-w-[255px] rounded-2xl border border-white/80 bg-white p-5 shadow-2xl shadow-samay-navy/10 md:-left-12 md:p-6">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-samay-mint">
                  <HeartHandshake size={20} className="text-samay-teal" />
                </div>
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.17em] text-samay-teal">
                    YOUR CAREBUDDY
                  </p>
                  <p className="mt-1 text-xs font-bold text-samay-navy">
                    By your loved one&apos;s side
                  </p>
                </div>
              </div>

              <div className="mt-4 h-px bg-slate-100" />

              <p className="mt-4 text-[11px] leading-6 text-slate-500">
                One dedicated person on the ground. A family that stays connected.
              </p>
            </div>

            {/* Floating promise */}

            {/* <div className="absolute -right-3 top-10 hidden rounded-2xl border border-white/20 bg-samay-navy px-6 py-5 text-white shadow-xl sm:block md:-right-7">

              <Sparkles size={17} className="text-[#8edbd0]" />

              <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.22em] text-white/50">
                OUR PHILOSOPHY
              </p>

              <p className="mt-2 text-xl font-semibold tracking-tight">
                Time. Care. Always.
              </p>
            </div> */}

          </div>
        </div>
      </section>

      {/* ================= TRUST BAR ================= */}

      <section className="relative border-b border-slate-200/70 bg-white">

        <div className="mx-auto grid max-w-[1400px] divide-y divide-slate-100 px-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-12 lg:px-20">

          {trustPoints.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-5 py-8 md:px-8 md:py-10 first:md:pl-0 last:md:pr-0"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-samay-mint">
                  <Icon size={21} strokeWidth={1.5} className="text-samay-teal" />
                </div>

                <div>
                  <p className="text-xs font-bold tracking-tight text-samay-navy md:text-sm">
                    {item.title}
                  </p>
                  <p className="mt-2 text-[11px] leading-5 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* ================= THE HOSPITAL JOURNEY ================= */}

      <section className="relative px-6 py-24 md:px-12 md:py-32 lg:px-20">

        <div className="mx-auto max-w-[1350px]">

          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-end">

            <div>
              <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.3em] text-samay-teal">
                01 — THE REALITY OF CARE
              </p>

              <h2 className="max-w-2xl text-4xl font-semibold leading-[1.15] tracking-[-0.055em] text-samay-navy md:text-5xl lg:text-[3.6rem]">
                Healthcare is complicated.
                <span className="text-samay-teal">
                  {" "}Being away makes it harder.
                </span>
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-8 text-slate-500 lg:ml-auto">
              A hospital visit involves much more than meeting a doctor.
              There are appointments, registration counters, queues,
              departments, diagnostics, reports and countless small
              details that need attention.
            </p>

          </div>

          {/* Journey timeline */}

          <div className="relative mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">

            {stages.map((stage, i) => (
              <div
                key={stage}
                className="group relative min-h-[145px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-samay-teal/40 hover:shadow-xl hover:shadow-samay-navy/[0.04]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold tracking-[0.2em] text-samay-teal">
                    0{i + 1}
                  </span>

                  <MoveUpRight
                    size={15}
                    className="text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-samay-teal"
                  />
                </div>

                <div className="mt-9">
                  <p className="text-sm font-bold tracking-tight text-samay-navy">
                    {stage}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-samay-teal transition-all duration-500 group-hover:w-full" />
              </div>
            ))}

          </div>

          <div className="mt-12 flex flex-col gap-6 border-t border-slate-200 pt-8 md:flex-row md:items-center md:justify-between">

            <p className="max-w-2xl text-sm leading-8 text-slate-500">
              For patients and families, navigating every step can be
              stressful — especially when you cannot be there. A CareBuddy
              helps make the non-clinical hospital journey easier to manage.
            </p>

            <Link
              href="/how-it-works"
              className="inline-flex shrink-0 items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-samay-teal transition hover:gap-5"
            >
              Understand our approach
              <ArrowUpRight size={16} />
            </Link>

          </div>

        </div>
      </section>

      {/* ================= HOW WE HELP ================= */}

      <section className="relative overflow-hidden bg-[#082747] px-6 py-24 md:px-12 md:py-32 lg:px-20">

        <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full border border-white/[0.07]" />

        <div className="relative mx-auto max-w-[1350px]">

          <div className="max-w-3xl">

            <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#80d5ca]">
              02 — A MORE PERSONAL APPROACH
            </p>

            <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.055em] text-white md:text-5xl lg:text-[3.7rem]">
              A real person.
              <br />
              <span className="text-[#72cfc3]">
                Right where the journey happens.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-8 text-white/55">
              Whether your loved one needs assistance at the hospital
              or someone to accompany them from home, we are here to
              make the experience more manageable.
            </p>

          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2">

            {[
              {
                number: "01",
                title: "Meet at Hospital",
                subtitle: "Support begins at the hospital",
                description:
                  "Your CareBuddy meets your loved one at the hospital and helps navigate registration, appointments, queues and other practical steps.",
                image:
                  "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=85",
              },
              {
                number: "02",
                title: "Accompany from Home",
                subtitle: "A more supported journey",
                description:
                  "Your CareBuddy meets your loved one at home and accompanies them through the hospital journey, helping with practical coordination along the way.",
                image:
                  "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1200&q=85",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="group relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.05] transition-all duration-500 hover:border-white/25 hover:bg-white/[0.08]"
              >

                <div className="relative h-[260px] overflow-hidden md:h-[320px]">
                  <img
                    src={item.image}
                    alt={item.title + " healthcare companion assistance"}
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-samay-navy/70 to-transparent" />

                  <div className="absolute left-7 top-7 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/10 text-xs font-bold text-white backdrop-blur-md">
                    {item.number}
                  </div>

                  <p className="absolute bottom-7 left-8 text-[9px] font-bold uppercase tracking-[0.25em] text-white/70">
                    {item.subtitle}
                  </p>
                </div>

                <div className="p-8 md:p-10">

                  <h3 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-5 max-w-lg text-sm leading-8 text-white/55">
                    {item.description}
                  </p>

                  <Link
                    href="/how-it-works"
                    className="mt-8 inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#80d5ca] transition-all hover:gap-5"
                  >
                    Explore the experience
                    <ArrowUpRight size={16} />
                  </Link>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}

      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">

        <div className="mx-auto max-w-[1350px]">

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <div className="max-w-3xl">
              <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.3em] text-samay-teal">
                03 — THOUGHTFUL ASSISTANCE
              </p>

              <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.055em] text-samay-navy md:text-5xl lg:text-[3.6rem]">
                Every step deserves
                <span className="text-samay-teal"> a little more care.</span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-slate-500">
                From outpatient appointments to more involved hospital
                stays, find practical patient assistance designed around
                the needs of your family.
              </p>
            </div>

            <Link
              href="/services/opd-assistance"
              className="inline-flex shrink-0 items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.17em] text-samay-teal transition-all hover:gap-5"
            >
              Explore all services
              <ArrowUpRight size={16} />
            </Link>

          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {services.map((service) => (
              <Link
                href={service.href}
                key={service.number}
                className="group relative flex min-h-[320px] flex-col overflow-hidden rounded-[1.6rem] border border-slate-200/80 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-samay-teal/40 hover:shadow-2xl hover:shadow-samay-navy/[0.07] md:p-8"
              >

                <div className="flex items-center justify-between">

                  <span className="text-[11px] font-extrabold tracking-[0.2em] text-samay-teal">
                    {service.number}
                  </span>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-samay-mint transition-all duration-500 group-hover:bg-samay-teal">
                    <ArrowUpRight
                      size={17}
                      className="text-samay-teal transition-colors group-hover:text-white"
                    />
                  </div>

                </div>

                <div className="mt-12">

                  <p className="text-[9px] font-extrabold uppercase tracking-[0.19em] text-slate-400">
                    {service.tag}
                  </p>

                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-samay-navy md:text-[22px]">
                    {service.title}
                  </h3>

                  <p className="mt-5 text-[12px] leading-[2] text-slate-500">
                    {service.description}
                  </p>

                </div>

                <div className="mt-auto flex items-center justify-between pt-9">

                  <span className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-samay-teal">
                    Discover more
                  </span>

                  <ArrowRight
                    size={15}
                    className="text-samay-teal transition-transform duration-300 group-hover:translate-x-2"
                  />

                </div>

                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-samay-teal transition-all duration-500 group-hover:w-full" />

              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* ================= FAMILY CONNECTION ================= */}

      <section className="relative overflow-hidden bg-[#eaf4f1] px-6 py-24 md:px-12 md:py-32 lg:px-20">

        <div className="pointer-events-none absolute -left-40 bottom-0 h-[500px] w-[500px] rounded-full bg-white/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1350px] items-center gap-16 lg:grid-cols-[1fr_0.9fr]">

          <div>

            <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.3em] text-samay-teal">
              04 — FOR FAMILIES LIVING AWAY
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.15] tracking-[-0.055em] text-samay-navy md:text-5xl lg:text-[3.6rem]">
              You may not be there.
              <span className="text-samay-teal">
                {" "}You can still stay involved.
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-sm leading-8 text-slate-600">
              Your loved one may be in Delhi while you are in another
              city or another country. Distance should not mean losing
              visibility into their healthcare journey.
            </p>

            <p className="mt-5 max-w-xl text-sm leading-8 text-slate-600">
              With relevant updates shared with consent, families can
              remain connected to important non-clinical milestones
              throughout the visit.
            </p>

            <Link
              href="/carebuddy"
              className="group mt-9 inline-flex min-h-[55px] items-center gap-5 rounded-full bg-samay-navy px-7 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-samay-teal"
            >
              Meet your CareBuddy
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

          </div>

          {/* Journey update card */}

          <div className="relative">

            <div className="absolute -inset-5 rounded-[2rem] border border-samay-teal/15" />

            <div className="relative rounded-[1.8rem] border border-white bg-white p-7 shadow-2xl shadow-samay-navy/[0.07] md:p-10">

              <div className="flex items-center justify-between border-b border-slate-100 pb-7">

                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-samay-teal">
                    THE CARE EXPERIENCE
                  </p>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-samay-navy">
                    A journey, kept in view.
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-samay-mint">
                  <CalendarCheck size={21} className="text-samay-teal" />
                </div>

              </div>

              <div className="mt-8">

                {journeyUpdates.map((item, i) => (
                  <div
                    key={item}
                    className="relative flex items-center gap-4 border-b border-slate-100 py-5 last:border-0"
                  >

                    {i !== journeyUpdates.length - 1 && (
                      <div className="absolute bottom-[-12px] left-[19px] z-10 h-6 w-px bg-samay-teal/20" />
                    )}

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-samay-mint">
                      <span className="text-[10px] font-extrabold text-samay-teal">
                        0{i + 1}
                      </span>
                    </div>

                    <div className="flex-1">
                      <p className="text-[12px] font-bold text-samay-navy">
                        {item}
                      </p>

                      <p className="mt-1 text-[10px] text-slate-400">
                        Illustrative journey update
                      </p>
                    </div>

                    <CheckCircle2
                      size={18}
                      strokeWidth={1.5}
                      className="text-samay-teal"
                    />

                  </div>
                ))}

              </div>

              <div className="mt-6 flex items-center gap-3 rounded-xl bg-samay-mint/70 p-4">
                <HeartHandshake size={19} className="shrink-0 text-samay-teal" />
                <p className="text-[10px] leading-5 text-slate-600">
                  Because staying connected matters, wherever you are.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ================= LOCATIONS ================= */}

      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">

        <div className="mx-auto max-w-[1350px]">

          <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center">

            <div>

              <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.3em] text-samay-teal">
                05 — OUR PRESENCE
              </p>

              <h2 className="max-w-2xl text-4xl font-semibold leading-[1.15] tracking-[-0.055em] text-samay-navy md:text-5xl lg:text-[3.5rem]">
                Care that starts with the journey.
              </h2>

              <p className="mt-7 max-w-xl text-sm leading-8 text-slate-500">
                Samay Care is currently serving families across Delhi NCR.
                If you need support elsewhere in India, tell us where
                you are and help us understand where to expand next.
              </p>

              <Link
                href="/cities"
                className="mt-9 inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-samay-teal transition-all hover:gap-5"
              >
                Request another city
                <ArrowUpRight size={16} />
              </Link>

            </div>

            <div className="rounded-[1.8rem] border border-slate-200 bg-white p-8 shadow-xl shadow-samay-navy/[0.04] md:p-10">

              <div className="flex items-center gap-4 border-b border-slate-100 pb-7">

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-samay-mint">
                  <MapPin size={22} className="text-samay-teal" />
                </div>

                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-samay-teal">
                    CURRENT SERVICE REGION
                  </p>

                  <h3 className="mt-2 text-xl font-semibold text-samay-navy">
                    Delhi NCR, India
                  </h3>
                </div>

              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">

                {["Delhi", "Gurugram", "Noida", "Faridabad"].map((city) => (
                  <div
                    key={city}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-samay-ivory px-4 py-5 transition-colors hover:border-samay-teal/30"
                  >
                    <span className="h-2 w-2 rounded-full bg-samay-teal" />

                    <span className="text-xs font-bold text-samay-navy">
                      {city}
                    </span>
                  </div>
                ))}

              </div>

              <div className="mt-8 rounded-xl bg-samay-mint/60 p-5">
                <div className="flex items-center gap-3">
                  <Clock3 size={18} className="text-samay-teal" />
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-samay-navy">
                    Expanding with purpose
                  </p>
                </div>

                <p className="mt-3 text-[11px] leading-6 text-slate-500">
                  Let us know which city should be next on our journey.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <CTA
        title="You may not be able to be there. Your loved one doesn't have to be alone."
      />

    </main>
  );
}
