
import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  ClipboardList,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";

import CTA from "@/components/CTA";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How Samay Care Works | Book a Hospital Companion in Delhi NCR",
  description:
    "Discover how Samay Care works. Book a trained CareBuddy for OPD assistance, hospital visits and practical healthcare support across Delhi NCR.",
  keywords: [
    "how Samay Care works",
    "book a CareBuddy Delhi NCR",
    "hospital companion booking",
    "patient assistance Delhi",
    "OPD assistance booking",
    "hospital assistance for elderly",
  ],
};

const bookingUrl = "https://care.samaycare.com";

const steps = [
  {
    number: "01",
    title: "Tell us what you need.",
    subtitle: "THE FIRST STEP",
    description:
      "Start by sharing your requirements through the Samay Care booking platform. Tell us about the hospital visit, the assistance required and your preferred time.",
    detail: "Choose the assistance that feels right",
    icon: CalendarCheck,
  },
  {
    number: "02",
    title: "We arrange your CareBuddy.",
    subtitle: "THOUGHTFUL COORDINATION",
    description:
      "Our team coordinates your request and assigns a suitable trained and verified CareBuddy based on availability and your assistance requirements.",
    detail: "A dedicated person for your journey",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Meet your CareBuddy.",
    subtitle: "A HUMAN CONNECTION",
    description:
      "Choose to meet your CareBuddy directly at the hospital or arrange to be accompanied from home, depending on the service available for your booking.",
    detail: "Meet at Hospital or Accompany from Home",
    icon: HeartHandshake,
  },
  {
    number: "04",
    title: "Navigate the hospital journey.",
    subtitle: "PRACTICAL SUPPORT",
    description:
      "Your CareBuddy helps with practical, non-clinical steps such as registration, queues, finding departments, coordinating diagnostics and collecting reports.",
    detail: "Less confusion. More reassurance.",
    icon: MapPin,
  },
  {
    number: "05",
    title: "Stay focused on what matters.",
    subtitle: "FAMILY CONNECTION",
    description:
      "With relevant updates shared with consent, family members can remain connected while their loved one receives practical assistance throughout the visit.",
    detail: "Because being there matters",
    icon: Users,
  },
];

const highlights = [
  {
    number: "01",
    icon: ClipboardList,
    title: "A simple beginning",
    description: "Share your requirements and preferred schedule.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Thoughtful coordination",
    description: "A CareBuddy is assigned based on your request and availability.",
  },
  {
    number: "03",
    icon: HeartHandshake,
    title: "A human presence",
    description: "Practical assistance throughout the hospital journey.",
  },
];

export default function HowItWorksPage() {
  return (
    <main className="overflow-hidden bg-[#f8faf8] text-[#203244]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#061f35] text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[650px] w-[650px] rounded-full bg-[#079f9d]/20 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-60 left-0 h-[500px] w-[500px] rounded-full bg-[#079f9d]/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-[1480px] items-center gap-16 px-6 pb-24 pt-20 md:px-0 md:pb-32 md:pt-28 lg:grid-cols-[1.05fr_.95fr] lg:px-20">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#58c9bb] shadow-[0_0_14px_rgba(88,201,187,0.8)]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-white/80">
                The Samay Care experience
              </span>
            </div>

            <p className="mt-12 text-[10px] font-bold uppercase tracking-[0.34em] text-[#78d1c5]">
              A MORE SUPPORTED HOSPITAL JOURNEY
            </p>

            <h1 className="mt-7 max-w-[760px] text-[clamp(2.6rem,6.3vw,5rem)] font-semibold leading-[1.15] tracking-[-0.030em]">
              Getting care
              <br />
              should feel
              <br />
              <span className="font-medium text-[#78d1c5]">
                less complicated.
              </span>
            </h1>

            <p className="mt-9 max-w-[510px] text-[14px] leading-[2] text-white/65 md:text-[15px]">
              From your first booking to the hospital visit itself,
              Samay Care brings practical coordination and a trained
              CareBuddy by your loved one&apos;s side.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[58px] items-center gap-6 rounded-full bg-[#079f9d] px-7 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#078b89]"
              >
                Start your booking
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </a>

              <a
                href="#journey"
                className="inline-flex min-h-[58px] items-center gap-3 rounded-full border border-white/20 px-6 text-[10px] font-bold uppercase tracking-[0.15em] text-white/85 transition hover:border-[#78d1c5] hover:bg-white/[0.06]"
              >
                Explore the journey
                <ArrowDown size={15} />
              </a>
            </div>

            <div className="mt-14 grid max-w-[510px] grid-cols-3 border-t border-white/15 pt-7">
              <div className="pr-3">
                <ShieldCheck size={19} className="text-[#78d1c5]" />
                <p className="mt-3 text-[10px] font-semibold leading-5 text-white/85">
                  Trained & verified
                </p>
              </div>
              <div className="border-l border-white/15 px-4">
                <HeartHandshake size={19} className="text-[#78d1c5]" />
                <p className="mt-3 text-[10px] font-semibold leading-5 text-white/85">
                  Human assistance
                </p>
              </div>
              <div className="border-l border-white/15 pl-4">
                <MapPin size={19} className="text-[#78d1c5]" />
                <p className="mt-3 text-[10px] font-semibold leading-5 text-white/85">
                  Delhi NCR
                </p>
              </div>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="absolute -inset-4 rounded-[2.5rem] border border-white/15" />
            <div className="absolute -inset-8 rounded-[3rem] border border-white/[0.06]" />

            <div className="relative aspect-[4/4.65] overflow-hidden rounded-[2rem] bg-[#173c50] shadow-2xl shadow-black/30">
              <Image
                src="/images/hero-carebuddy.jpg"
                alt="CareBuddy providing practical assistance during a hospital journey"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover transition-transform duration-[1500ms] hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061f35]/90 via-[#061f35]/10 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8 md:bottom-10 md:left-10">
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#9ce2d8]">
                  THE HUMAN SIDE OF ASSISTANCE
                </p>
                <h2 className="mt-4 max-w-sm text-3xl font-semibold leading-[1.12] tracking-[-0.045em] text-white md:text-4xl">
                  A little more support can change the experience.
                </h2>
              </div>
            </div>

            {/* FLOATING DETAIL */}
            <div className="absolute -bottom-7 -left-3 max-w-[245px] rounded-2xl border border-white/70 bg-white p-5 text-[#203244] shadow-2xl shadow-black/20 md:-left-10 md:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf5f3]">
                  <HeartHandshake size={21} className="text-[#079f9d]" />
                </div>
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#079f9d]">
                    YOUR CAREBUDDY
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#082747]">
                    Here for the journey
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[10px] leading-6 text-slate-500">
                A trained human companion for practical, non-clinical
                hospital assistance.
              </p>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-5 px-6 py-5 md:px-12 lg:px-20">
            <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-white/45">
              A CLEARER WAY THROUGH THE HOSPITAL JOURNEY
            </p>
            <p className="text-[10px] font-semibold text-white/70">
              Five considered steps. One human connection.
            </p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-12 lg:grid-cols-[1fr_.85fr] lg:items-end">
            <div>
              <p className="mb-6 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
                THE EXPERIENCE, SIMPLIFIED
              </p>
              <h2 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-[-0.065em] text-[#082747] md:text-6xl">
                Thoughtfully simple.
                <br />
                <span className="text-[#079f9d]">
                  Human at every step.
                </span>
              </h2>
            </div>

            <p className="max-w-lg text-[13px] leading-[2.1] text-slate-500 lg:ml-auto md:text-sm">
              Hospital visits can involve multiple small but important
              tasks. Our process is designed to make practical assistance
              easier to arrange, with a CareBuddy assigned around your
              requirements and availability.
            </p>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="group relative overflow-hidden rounded-[1.5rem] border border-[#e5ece9] bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#079f9d]/30 hover:shadow-xl hover:shadow-[#082747]/[0.05] md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf5f3] transition-colors duration-300 group-hover:bg-[#079f9d]">
                      <Icon
                        size={21}
                        className="text-[#079f9d] transition-colors group-hover:text-white"
                      />
                    </div>
                    <span className="text-[11px] font-bold tracking-[0.2em] text-slate-300">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold tracking-tight text-[#082747]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-[12px] leading-7 text-slate-500">
                    {item.description}
                  </p>
                  {/* <div className="mt-7 h-px w-full bg-slate-100 transition-colors group-hover:bg-[#079f9d]/30" />
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#079f9d]">
                      SAMAY CARE
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-slate-300 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#079f9d]"
                    />
                  </div> */}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FIVE-STEP JOURNEY */}
      <section
        id="journey"
        className="relative overflow-hidden bg-[#082747] px-6 py-24 text-white md:px-12 md:py-32 lg:px-20"
      >
        <div className="pointer-events-none absolute -right-48 -top-48 h-[650px] w-[650px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-[400px] w-[400px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-[#079f9d]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-[1320px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="mb-6 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#78d1c5]">
                YOUR JOURNEY WITH SAMAY CARE
              </p>
              <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.065em] md:text-6xl">
                Five steps.
                <br />
                <span className="text-[#78d1c5]">
                  A more supported experience.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-[12px] leading-8 text-white/55 md:text-sm">
              A straightforward process that brings together booking,
              coordination and practical assistance when it matters.
            </p>
          </div>

          <div className="relative mt-20">
            <div className="absolute bottom-16 left-[27px] top-10 hidden w-px bg-gradient-to-b from-[#78d1c5]/80 via-white/20 to-transparent md:block" />

            <div className="space-y-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <article
                    key={step.number}
                    className="group relative grid gap-6 rounded-[1.7rem] border border-white/10 bg-white/[0.045] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#78d1c5]/35 hover:bg-white/[0.075] md:grid-cols-[64px_1fr_100px] md:items-center md:gap-9 md:p-9"
                  >
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#78d1c5]/35 bg-[#082747] text-[11px] font-extrabold tracking-widest text-[#78d1c5] transition-all duration-300 group-hover:border-[#78d1c5] group-hover:bg-[#78d1c5] group-hover:text-[#082747]">
                      {step.number}
                    </div>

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
                      <div className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold text-[#a6e4dc]">
                        <CheckCircle2 size={14} />
                        {step.detail}
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] transition-all duration-300 group-hover:border-[#78d1c5]/30 group-hover:bg-[#78d1c5]/10">
                        <Icon
                          size={25}
                          strokeWidth={1.4}
                          className="text-[#78d1c5]"
                        />
                      </div>
                      {index !== steps.length - 1 && (
                        <ArrowDown
                          size={17}
                          className="text-white/25 md:hidden"
                        />
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* WAYS TO BEGIN */}
      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1320px]">
          <div className="max-w-3xl">
            <p className="mb-6 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
              FLEXIBLE WAYS TO BEGIN
            </p>
            <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.065em] text-[#082747] md:text-6xl">
              Support that meets you
              <br />
              <span className="text-[#079f9d]">where you are.</span>
            </h2>
            <p className="mt-7 max-w-xl text-[13px] leading-8 text-slate-500 md:text-sm">
              Depending on your booking and the service available,
              your CareBuddy can meet your loved one at the hospital
              or accompany them from home.
            </p>
          </div>

          <div className="mt-16 grid gap-7 md:grid-cols-2">
            {/* MEET AT HOSPITAL */}
            <Link href = "/contact" className="group overflow-hidden rounded-[1.8rem] border border-[#e5ece9] bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#082747]/[0.07]">
              <div className="relative h-[270px] overflow-hidden bg-[#dce9e5] md:h-[340px]">
                <Image
                  src="/images/hero-carebuddy.jpg"
                  alt="CareBuddy assisting during a hospital visit"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061f35]/70 via-transparent to-transparent" />
                <span className="absolute left-7 top-7 rounded-full border border-white/30 bg-[#061f35]/30 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                  OPTION 01
                </span>
                <p className="absolute bottom-7 left-7 text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">
                  MEET AT HOSPITAL
                </p>
              </div>

              <div className="p-8 md:p-10">
                <div className="flex items-center gap-3 text-[#079f9d]">
                  <MapPin size={18} />
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.2em]">
                    HOSPITAL MEETING
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.04em] text-[#082747] md:text-3xl">
                  Meet at Hospital
                </h3>
                <p className="mt-5 text-[13px] leading-8 text-slate-500">
                  Your CareBuddy meets your loved one at the hospital
                  and helps with practical steps such as registration,
                  navigating departments and coordinating the visit.
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.17em] text-[#082747]">
                    A simpler hospital visit
                  </span>
                  <ArrowUpRight
                    size={19}
                    className="text-[#079f9d] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>

            {/* ACCOMPANY FROM HOME */}
            <Link href= "/contact" className="group overflow-hidden rounded-[1.8rem] border border-[#e5ece9] bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#082747]/[0.07]">
              <div className="relative h-[270px] overflow-hidden bg-[#dce9e5] md:h-[340px]">
                <Image
                  src="/images/carebuddy-on-the-way.jpg"
                  alt="CareBuddy accompanying a person during their journey"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061f35]/70 via-transparent to-transparent" />
                <span className="absolute left-7 top-7 rounded-full border border-white/30 bg-[#061f35]/30 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                  OPTION 02
                </span>
                <p className="absolute bottom-7 left-7 text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">
                  ACCOMPANY FROM HOME
                </p>
              </div>

              <div className="p-8 md:p-10">
                <div className="flex items-center gap-3 text-[#079f9d]">
                  <HeartHandshake size={18} />
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.2em]">
                    ACCOMPANIED JOURNEY
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.04em] text-[#082747] md:text-3xl">
                  Accompany from Home
                </h3>
                <p className="mt-5 text-[13px] leading-8 text-slate-500">
                  Your CareBuddy meets your loved one at home and
                  accompanies them to the hospital, helping with
                  practical coordination throughout the journey.
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.17em] text-[#082747]">
                    Support from the start
                  </span>
                  <ArrowUpRight
                    size={19}
                    className="text-[#079f9d] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FAMILY CONNECTION */}
      <section className="relative overflow-hidden bg-[#eaf5f3] px-6 py-24 md:px-12 md:py-28 lg:px-20">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full border border-[#079f9d]/10" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-[240px] w-[240px] rounded-full border border-[#079f9d]/10" />

        <div className="relative mx-auto grid max-w-[1320px] items-center gap-14 lg:grid-cols-[1fr_.8fr]">
          <div>
            <p className="mb-6 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
              BECAUSE FAMILIES MATTER
            </p>
            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-[-0.065em] text-[#082747] md:text-6xl">
              Even when you
              <br />
              can&apos;t be there,
              <br />
              <span className="text-[#079f9d]">
                you can stay connected.
              </span>
            </h2>
            <p className="mt-8 max-w-xl text-[13px] leading-8 text-slate-600 md:text-sm">
              When you cannot accompany a parent or loved one,
              knowing that someone is there to provide practical
              support can make a meaningful difference.
            </p>
          </div>

          <div className="relative rounded-[1.8rem] border border-white bg-white p-8 shadow-xl shadow-[#082747]/[0.05] md:p-11">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf5f3]">
              <Users size={25} className="text-[#079f9d]" />
            </div>

            <p className="mt-8 text-[9px] font-extrabold uppercase tracking-[0.23em] text-[#079f9d]">
              THE FAMILY CONNECTION
            </p>
            <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.04em] text-[#082747] md:text-3xl">
              A little more presence.
              <br />
              A little more peace of mind.
            </h3>
            <p className="mt-5 text-[13px] leading-8 text-slate-500">
              With relevant updates shared with consent, family
              members can stay informed about important non-clinical
              milestones during the hospital visit.
            </p>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <div className="flex items-center gap-3">
                <Check size={16} className="text-[#079f9d]" />
                <span className="text-[11px] font-semibold text-[#203244]">
                  Updates shared with consent
                </span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <Check size={16} className="text-[#079f9d]" />
                <span className="text-[11px] font-semibold text-[#203244]">
                  Practical, non-clinical assistance
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROLE CLARITY */}
      <section className="px-6 py-20 md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-8 rounded-[1.8rem] border border-[#e5ece9] bg-white p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="flex max-w-3xl gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eaf5f3]">
              <ShieldCheck size={22} className="text-[#079f9d]" />
            </div>
            <div>
              <p className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-[#079f9d]">
                CLEAR ROLES. THOUGHTFUL SUPPORT.
              </p>
              <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#082747] md:text-2xl">
                Human assistance, not clinical care.
              </h2>
              <p className="mt-3 text-[12px] leading-7 text-slate-500 md:text-[13px]">
                CareBuddies provide practical, non-clinical assistance.
                Medical advice, diagnosis, treatment and clinical
                decisions remain the responsibility of qualified
                healthcare professionals.
              </p>
            </div>
          </div>

          <a
            href="/carebuddy"
            className="inline-flex shrink-0 items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#082747] transition-colors hover:text-[#079f9d]"
          >
            Meet your CareBuddy
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="pb-8">
        <CTA title="A more supported hospital journey starts with one simple step." />
      </section>
    </main>
  );
}
