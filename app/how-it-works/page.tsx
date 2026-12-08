
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import CTA from "@/components/CTA";
import Image from "next/image";

export const metadata: Metadata = {
  title: "How Samay Care Works | Book a Hospital Companion in Delhi NCR",
  description:
    "Discover how Samay Care works. Book a trained CareBuddy for OPD assistance, hospital visits, patient companionship and practical healthcare support across Delhi NCR.",
  keywords: [
    "how Samay Care works",
    "book a CareBuddy Delhi NCR",
    "hospital companion booking",
    "patient assistance Delhi",
    "OPD assistance booking",
    "hospital assistance for elderly",
  ],
};

const steps = [
  {
    number: "01",
    title: "Tell us what you need",
    subtitle: "THE FIRST STEP",
    description:
      "Start by sharing your requirements through the Samay Care booking platform. Tell us about the hospital visit, the assistance required and your preferred time.",
    detail: "Choose the assistance that feels right",
    icon: CalendarCheck,
  },
  {
    number: "02",
    title: "We arrange your CareBuddy",
    subtitle: "THOUGHTFUL COORDINATION",
    description:
      "Our team coordinates your request and assigns a suitable trained and verified CareBuddy based on availability and your assistance requirements.",
    detail: "A dedicated person for your journey",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Meet your CareBuddy",
    subtitle: "A HUMAN CONNECTION",
    description:
      "Choose to meet your CareBuddy directly at the hospital or arrange to be accompanied from home, depending on the service available for your booking.",
    detail: "Meet at Hospital or Accompany from Home",
    icon: HeartHandshake,
  },
  {
    number: "04",
    title: "Navigate the hospital journey",
    subtitle: "PRACTICAL SUPPORT",
    description:
      "Your CareBuddy helps with practical, non-clinical steps such as registration, queues, finding departments, coordinating diagnostics and collecting reports.",
    detail: "Less confusion. More reassurance.",
    icon: MapPin,
  },
  {
    number: "05",
    title: "Stay focused on what matters",
    subtitle: "FAMILY CONNECTION",
    description:
      "With relevant updates shared with consent, family members can remain connected while their loved one receives practical assistance throughout the visit.",
    detail: "Because being there matters",
    icon: Users,
  },
];

const journeyHighlights = [
  {
    icon: ClipboardList,
    title: "Simple booking",
    description: "Share your requirements and preferred schedule.",
  },
  {
    icon: ShieldCheck,
    title: "Verified assistance",
    description: "A CareBuddy is assigned based on your request and availability.",
  },
  {
    icon: HeartHandshake,
    title: "Human support",
    description: "Practical help throughout the hospital journey.",
  },
];

export default function HowItWorksPage() {
  return (
    <main className="overflow-hidden bg-samay-ivory">

      {/* ================= HERO ================= */}

      <section className="relative isolate overflow-hidden bg-[#edf5f2]">

        <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full border border-samay-teal/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full border border-samay-teal/10" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-white/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1480px] items-center gap-14 px-6 py-24 md:px-12 md:py-32 lg:grid-cols-[1.1fr_.9fr] lg:px-20">

          <div>

            <div className="inline-flex items-center gap-3 rounded-full border border-samay-teal/20 bg-white/70 px-5 py-3">
              <Sparkles size={14} className="text-samay-teal" />
              <span className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-samay-navy">
                A simpler way to experience care
              </span>
            </div>

            <p className="mt-12 text-[10px] font-extrabold uppercase tracking-[0.32em] text-samay-teal">
              THE SAMAY CARE EXPERIENCE
            </p>

            <h1 className="mt-7 max-w-3xl text-[clamp(3.3rem,6vw,6rem)] font-semibold leading-[1.04] tracking-[-0.075em] text-samay-navy">
              From the first
              <br />
              step to
              <span className="text-samay-teal"> by your side.</span>
            </h1>

            <p className="mt-8 max-w-xl text-[15px] leading-[2] text-slate-600">
              Getting hospital assistance should feel simple.
              Discover how Samay Care connects your loved one
              with a dedicated CareBuddy, bringing more clarity,
              coordination and human support to every step.
            </p>

            <div className="mt-11 flex flex-wrap gap-4">

              <a
                href="https://care.samaycare.com"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[58px] items-center gap-5 rounded-full bg-samay-navy px-7 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white shadow-xl shadow-samay-navy/10 transition-all duration-500 hover:-translate-y-1 hover:bg-samay-teal"
              >
                Start your booking
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </a>

              <a
                href="#journey"
                className="inline-flex min-h-[58px] items-center gap-3 rounded-full border border-samay-navy/15 bg-white/60 px-7 text-[10px] font-extrabold uppercase tracking-[0.15em] text-samay-navy transition hover:border-samay-teal hover:bg-white"
              >
                Explore the process
                <ArrowDown size={15} />
              </a>

            </div>

            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-samay-navy/10 pt-8">

              <span className="flex items-center gap-2 text-[10px] font-bold text-samay-navy">
                <ShieldCheck size={16} className="text-samay-teal" />
                Trained & verified
              </span>

              <span className="flex items-center gap-2 text-[10px] font-bold text-samay-navy">
                <HeartHandshake size={16} className="text-samay-teal" />
                Human assistance
              </span>

              <span className="flex items-center gap-2 text-[10px] font-bold text-samay-navy">
                <MapPin size={16} className="text-samay-teal" />
                Delhi NCR
              </span>

            </div>
          </div>

          {/* Hero visual */}

          <div className="relative mx-auto w-full max-w-[570px]">

            <div className="absolute -inset-4 rounded-[2.5rem] border border-samay-teal/15" />

            <div className="relative aspect-[4/4.5] overflow-hidden rounded-[2rem] bg-[#dce9e5] shadow-2xl shadow-samay-navy/15">

              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85"
                alt="Healthcare professional offering thoughtful assistance to a patient"
                className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-samay-navy/65 via-transparent to-transparent" />

              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-[9px] font-extrabold uppercase tracking-[0.3em] text-white/70">
                  EVERY STEP, THOUGHTFULLY SUPPORTED
                </p>
                <h2 className="mt-3 max-w-sm text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
                  Care is better when someone is by your side.
                </h2>
              </div>
            </div>

            {/* Floating card */}

            <div className="absolute -bottom-7 -left-4 max-w-[240px] rounded-2xl border border-white bg-white p-5 shadow-2xl shadow-samay-navy/10 md:-left-10 md:p-6">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-samay-mint">
                  <HeartHandshake size={20} className="text-samay-teal" />
                </div>
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.17em] text-samay-teal">
                    YOUR CAREBUDDY
                  </p>
                  <p className="mt-1 text-xs font-bold text-samay-navy">
                    Here for the journey
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[10px] leading-6 text-slate-500">
                A dedicated human presence for practical hospital assistance.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= INTRODUCTION ================= */}

      <section className="px-6 py-24 md:px-12 md:py-28 lg:px-20">

        <div className="mx-auto max-w-[1350px]">

          <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end">

            <div>
              <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.3em] text-samay-teal">
                THE PROCESS
              </p>

              <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.06em] text-samay-navy md:text-5xl">
                Thoughtfully simple.
                <span className="text-samay-teal">
                  {" "}From beginning to end.
                </span>
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-8 text-slate-500 lg:ml-auto">
              We believe the experience of getting hospital assistance
              should be straightforward. That is why the Samay Care
              journey is designed around five clear steps, with a
              human connection at its heart.
            </p>

          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">

            {journeyHighlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-samay-teal/30 hover:shadow-xl hover:shadow-samay-navy/[0.05] md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-samay-mint transition-all duration-500 group-hover:bg-samay-teal">
                      <Icon size={21} className="text-samay-teal transition-colors group-hover:text-white" />
                    </div>
                    <span className="text-[10px] font-extrabold tracking-[0.2em] text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-semibold tracking-tight text-samay-navy">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ================= FIVE STEPS ================= */}

      <section
        id="journey"
        className="relative overflow-hidden bg-[#082747] px-6 py-24 md:px-12 md:py-32 lg:px-20"
      >

        <div className="pointer-events-none absolute -right-52 -top-52 h-[650px] w-[650px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-28 -top-28 h-[400px] w-[400px] rounded-full border border-white/[0.07]" />

        <div className="relative mx-auto max-w-[1350px]">

          <div className="max-w-3xl">
            <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#80d5ca]">
              THE FIVE-STEP JOURNEY
            </p>

            <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.06em] text-white md:text-5xl lg:text-[3.8rem]">
              Five steps.
              <br />
              <span className="text-[#78d1c5]">
                One more reassuring experience.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-8 text-white/55">
              From making the first booking to navigating the hospital,
              every step is designed to make practical assistance
              easier to access.
            </p>
          </div>

          {/* Timeline */}

          <div className="relative mt-20">

            {/* Vertical connecting line */}

            <div className="absolute bottom-12 left-[23px] top-8 hidden w-px bg-gradient-to-b from-[#73d3c7] via-white/20 to-transparent md:block" />

            <div className="space-y-5">

              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className="group relative grid gap-6 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-7 transition-all duration-700 hover:-translate-y-1 hover:border-[#78d1c5]/40 hover:bg-white/[0.085] hover:shadow-2xl hover:shadow-black/10 md:grid-cols-[70px_1fr_70px] md:items-center md:gap-8 md:p-9"
                  >

                    {/* Number */}

                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#78d1c5]/30 bg-samay-navy text-xs font-extrabold tracking-widest text-[#78d1c5] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#78d1c5] group-hover:text-samay-navy">
                      {step.number}
                    </div>

                    {/* Content */}

                    <div>

                      <p className="text-[9px] font-extrabold uppercase tracking-[0.25em] text-[#78d1c5]">
                        {step.subtitle}
                      </p>

                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-white md:text-2xl">
                        {step.title}
                      </h3>

                      <p className="mt-4 max-w-2xl text-[12px] leading-8 text-white/55 md:text-[13px]">
                        {step.description}
                      </p>

                      <div className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold tracking-wide text-[#a6e4dc]">
                        <CheckCircle2 size={14} />
                        {step.detail}
                      </div>

                    </div>

                    {/* Icon and arrow */}

                    <div className="flex items-center justify-between md:justify-end">

                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] transition-all duration-500 group-hover:border-[#78d1c5]/30 group-hover:bg-[#78d1c5]/10">
                        <Icon
                          size={23}
                          strokeWidth={1.4}
                          className="text-[#78d1c5] transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>

                      <ArrowUpRight
                        size={19}
                        className="text-white/25 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#78d1c5] md:hidden"
                      />

                    </div>

                    {/* Animated connector arrow */}

                    {index !== steps.length - 1 && (
                      <div className="absolute -bottom-[22px] left-[45px] z-20 hidden h-5 items-center justify-center md:flex">
                        <ArrowDown
                          size={15}
                          className="animate-bounce text-[#78d1c5]"
                        />
                      </div>
                    )}

                  </div>
                );
              })}

            </div>
          </div>
        </div>
      </section>

      {/* ================= CHOICE OF ASSISTANCE ================= */}

      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">

        <div className="mx-auto max-w-[1350px]">

          <div className="max-w-3xl">
            <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.3em] text-samay-teal">
              FLEXIBLE WAYS TO BEGIN
            </p>

            <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.06em] text-samay-navy md:text-5xl">
              Care that meets you
              <span className="text-samay-teal"> where you are.</span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-8 text-slate-500">
              Choose the meeting arrangement that works for your
              loved one&apos;s hospital visit.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">

            {/* Hospital */}

            <div className="group relative overflow-hidden rounded-[1.8rem] border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-samay-navy/[0.07]">

              <div className="relative h-[260px] overflow-hidden md:h-[320px]">
                <Image
                  src="/images/hero-carebuddy.jpg"
                  width={500}
                  height={500}
                  alt="Modern hospital environment for patient assistance"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-samay-navy/60 to-transparent" />

                <span className="absolute left-7 top-7 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-[9px] font-extrabold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                  OPTION 01
                </span>
              </div>

              <div className="p-8 md:p-10">

                <div className="flex items-center gap-3 text-samay-teal">
                  <MapPin size={17} />
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.2em]">
                    MEET AT HOSPITAL
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-samay-navy md:text-3xl">
                  Meet at Hospital
                </h3>

                <p className="mt-5 text-sm leading-8 text-slate-500">
                  Your CareBuddy meets your loved one at the hospital
                  and helps with practical steps such as registration,
                  navigating departments and coordinating the visit.
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.17em] text-samay-navy">
                    A simpler hospital visit
                  </span>
                  <ArrowUpRight size={19} className="text-samay-teal transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>

              </div>
            </div>

            {/* Home */}

            <div className="group relative overflow-hidden rounded-[1.8rem] border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-samay-navy/[0.07]">

              <div className="relative h-[260px] overflow-hidden md:h-[320px]">
                <img
                  src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=1200&q=85"
                  alt="Family member supporting an elderly loved one"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-samay-navy/60 to-transparent" />

                <span className="absolute left-7 top-7 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-[9px] font-extrabold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                  OPTION 02
                </span>
              </div>

              <div className="p-8 md:p-10">

                <div className="flex items-center gap-3 text-samay-teal">
                  <HeartHandshake size={17} />
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.2em]">
                    ACCOMPANY FROM HOME
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-samay-navy md:text-3xl">
                  Accompany from Home
                </h3>

                <p className="mt-5 text-sm leading-8 text-slate-500">
                  Your CareBuddy meets your loved one at home and
                  accompanies them to the hospital, helping with
                  practical coordination throughout the journey.
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.17em] text-samay-navy">
                    Support from the start
                  </span>
                  <ArrowUpRight size={19} className="text-samay-teal transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= FAMILY REASSURANCE ================= */}

      <section className="bg-[#edf5f2] px-6 py-24 md:px-12 md:py-28 lg:px-20">

        <div className="mx-auto grid max-w-[1350px] items-center gap-12 lg:grid-cols-[1fr_.8fr]">

          <div>
            <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.3em] text-samay-teal">
              BECAUSE FAMILIES MATTER
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.15] tracking-[-0.06em] text-samay-navy md:text-5xl">
              You may be miles away.
              <span className="text-samay-teal">
                {" "}You can still be part of the journey.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-8 text-slate-600">
              When you cannot accompany a parent or loved one,
              knowing that someone is there to provide practical
              support can make a meaningful difference.
            </p>
          </div>

          <div className="rounded-[1.8rem] border border-white bg-white p-8 shadow-xl shadow-samay-navy/[0.05] md:p-10">

            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-samay-mint">
              <Users size={24} className="text-samay-teal" />
            </div>

            <h3 className="mt-7 text-2xl font-semibold tracking-tight text-samay-navy">
              Connected through care.
            </h3>

            <p className="mt-4 text-sm leading-8 text-slate-500">
              With relevant updates shared with consent, family
              members can stay informed about important non-clinical
              milestones during the hospital visit.
            </p>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-samay-teal">
                THE SAMAY CARE PHILOSOPHY
              </p>
              <p className="mt-3 text-lg font-semibold tracking-tight text-samay-navy">
                A little more presence. A little more peace of mind.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <CTA
        title="The first step towards a more supported hospital journey starts here."
      />

    </main>
  );
}
