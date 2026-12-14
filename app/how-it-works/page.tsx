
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
<section className="relative isolate overflow-hidden bg-[#f8faf8] text-[#082747]">
  {/* Background accents */}
  <div className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-[#eaf5f3] blur-[120px]" />
  <div className="pointer-events-none absolute -bottom-48 -left-40 h-[480px] w-[480px] rounded-full bg-[#dff1ed]/70 blur-[110px]" />
  <div className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(#dceae6_1px,transparent_1px),linear-gradient(90deg,#dceae6_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />

  <div className="relative mx-auto grid max-w-[1480px] items-center gap-16 px-6 pb-24 pt-16 sm:px-10 md:pb-28 md:pt-24 lg:grid-cols-[1.05fr_.95fr] lg:px-20">
    {/* LEFT CONTENT */}
    <div className="relative z-10">
      <div className="inline-flex items-center gap-3 rounded-full border border-[#dcece8] bg-white/80 px-4 py-2.5 shadow-sm">
        <span className="h-2 w-2 rounded-full bg-[#079f9d] shadow-[0_0_12px_rgba(7,159,157,0.4)]" />
        <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#526b78]">
          The Samay Care experience
        </span>
      </div>

      <p className="mt-10 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
        A MORE SUPPORTED HOSPITAL JOURNEY
      </p>

      <h1 className="mt-6 max-w-[720px] text-[clamp(2.7rem,6vw,5rem)] font-semibold leading-[1.1] tracking-[-0.045em] text-[#082747]">
        Getting care
        <br />
        should feel
        <br />
        <span className="font-medium text-[#079f9d]">
          less complicated.
        </span>
      </h1>

      <p className="mt-8 max-w-[510px] text-sm leading-[2] text-[#647582] md:text-[15px]">
        From your first booking to the hospital visit itself,
        Samay Care brings practical coordination and a trained
        CareBuddy by your loved one&apos;s side.
      </p>

      {/* CTA BUTTONS */}
      <div className="mt-9 flex flex-wrap items-center gap-4">
        <a
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex min-h-[56px] items-center gap-5 rounded-full bg-[#079f9d] px-7 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white shadow-[0_10px_25px_rgba(7,159,157,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#078b89] hover:shadow-[0_14px_30px_rgba(7,159,157,0.25)]"
        >
          Start your booking
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight size={16} />
          </span>
        </a>

        <a
          href="#journey"
          className="inline-flex min-h-[56px] items-center gap-3 rounded-full border border-[#d5e4e0] bg-white/70 px-6 text-[10px] font-bold uppercase tracking-[0.13em] text-[#082747] transition-all duration-300 hover:border-[#079f9d] hover:bg-[#eaf5f3]"
        >
          Explore the journey
          <ArrowDown size={15} className="text-[#079f9d]" />
        </a>
      </div>

      {/* TRUST POINTS */}
      <div className="mt-14 grid max-w-[510px] grid-cols-3 border-t border-[#dce8e4] pt-7">
        <div className="pr-3">
          <ShieldCheck size={20} className="text-[#079f9d]" />
          <p className="mt-3 text-[10px] font-bold leading-5 text-[#405563]">
            Trained & verified
          </p>
        </div>

        <div className="border-l border-[#dce8e4] px-4">
          <HeartHandshake size={20} className="text-[#079f9d]" />
          <p className="mt-3 text-[10px] font-bold leading-5 text-[#405563]">
            Human assistance
          </p>
        </div>

        <div className="border-l border-[#dce8e4] pl-4">
          <MapPin size={20} className="text-[#079f9d]" />
          <p className="mt-3 text-[10px] font-bold leading-5 text-[#405563]">
            Delhi NCR
          </p>
        </div>
      </div>
    </div>

    {/* HERO IMAGE */}
    <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
      {/* Decorative frame */}
      <div className="absolute -inset-4 rounded-[2.5rem] border border-[#cfe5df]" />
      <div className="absolute -inset-8 rounded-[3rem] border border-[#e3efeb]" />

      <div className="relative aspect-[4/4.65] overflow-hidden rounded-[2rem] bg-[#eaf5f3] shadow-[0_25px_70px_rgba(8,39,71,0.14)]">
        <Image
          src="/images/hero-carebuddy.jpg"
          alt="CareBuddy providing practical assistance during a hospital journey"
          fill
          priority
          sizes="(max-width: 1024px) 90vw, 45vw"
          className="object-cover transition-transform duration-[1500ms] hover:scale-[1.04]"
        />

        {/* Image overlay for readable caption */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#061f35]/85 via-[#061f35]/5 to-transparent" />

        <div className="absolute bottom-8 left-8 right-8 md:bottom-10 md:left-10">
          <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#a6e6dc]">
            THE HUMAN SIDE OF ASSISTANCE
          </p>
          <h2 className="mt-4 max-w-sm text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-white md:text-4xl">
            A little more support can change the experience.
          </h2>
        </div>
      </div>

     
    </div>
  </div>

  {/* BOTTOM STRIP */}
  <div className="relative border-t border-[#e1ebe7] bg-white/65">
    <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-10 lg:px-20">
      <p className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-[#84939b]">
        A CLEARER WAY THROUGH THE HOSPITAL JOURNEY
      </p>

      <p className="text-[10px] font-bold text-[#526b78]">
        Five considered steps. One human connection.
      </p>
    </div>
  </div>
</section>


      {/* INTRODUCTION */}
      <section className="px-6 py-16 md:px-12 md:py-16 lg:px-20">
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
  className="relative overflow-hidden bg-[#f8faf8] px-6 py-20 md:px-12 md:py-28 lg:px-20"
>
  {/* Background accents */}
  <div className="pointer-events-none absolute -right-48 -top-48 h-[650px] w-[650px] rounded-full bg-[#eaf5f3]/80 blur-[100px]" />
  <div className="pointer-events-none absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#e3f2ee]/70 blur-[100px]" />

  <div className="relative mx-auto max-w-[1320px]">
    {/* SECTION HEADING */}
    <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
      <div className="max-w-3xl">
        <p className="mb-6 text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#079f9d]">
          YOUR JOURNEY WITH SAMAY CARE
        </p>

        <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.055em] text-[#082747] md:text-6xl">
          Five steps.
          <br />
          <span className="text-[#079f9d]">
            A more supported experience.
          </span>
        </h2>
      </div>

      <p className="max-w-sm text-[12px] leading-8 text-[#71808d] md:text-sm">
        A straightforward process that brings together booking,
        coordination and practical assistance when it matters.
      </p>
    </div>

    {/* JOURNEY STEPS */}
    <div className="relative mt-16 md:mt-20">
      {/* Desktop timeline connector */}
      <div className="absolute bottom-20 left-[27px] top-10 hidden w-px bg-gradient-to-b from-[#079f9d]/60 via-[#c9e4df] to-transparent md:block" />

      <div className="space-y-4">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <article
              key={step.number}
              className="group relative grid gap-6 rounded-[1.7rem] border border-[#e5eeea] bg-white p-6 shadow-[0_5px_25px_rgba(8,39,71,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b9dfd7] hover:shadow-[0_16px_38px_rgba(8,39,71,0.075)] md:grid-cols-[64px_1fr_100px] md:items-center md:gap-9 md:p-9"
            >
              {/* STEP NUMBER */}
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#cce7e1] bg-[#eaf5f3] text-[11px] font-extrabold tracking-widest text-[#078b89] transition-all duration-300 group-hover:border-[#079f9d] group-hover:bg-[#079f9d] group-hover:text-white">
                {step.number}
              </div>

              {/* STEP CONTENT */}
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-[#079f9d]">
                  {step.subtitle}
                </p>

                <h3 className="mt-3 text-xl font-bold tracking-tight text-[#082747] md:text-2xl">
                  {step.title}
                </h3>

                <p className="mt-4 max-w-2xl text-[12px] leading-8 text-[#71808d] md:text-[13px]">
                  {step.description}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#eaf5f3] px-3 py-2 text-[10px] font-semibold text-[#078b89]">
                  <CheckCircle2 size={14} strokeWidth={2.2} />
                  {step.detail}
                </div>
              </div>

              {/* STEP ICON */}
              <div className="flex items-center justify-between md:justify-end">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#e1efeb] bg-[#f2f8f6] transition-all duration-300 group-hover:border-[#b9dfd7] group-hover:bg-[#eaf5f3]">
                  <Icon
                    size={26}
                    strokeWidth={1.5}
                    className="text-[#079f9d] transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                {index !== steps.length - 1 && (
                  <ArrowDown
                    size={17}
                    className="text-[#a8c9c2] md:hidden"
                  />
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>

    {/* BOTTOM NOTE */}
    <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#dceee9] bg-[#eaf5f3] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div>
        <p className="text-sm font-bold text-[#082747]">
          Practical assistance, thoughtfully coordinated.
        </p>
        <p className="mt-2 text-xs leading-6 text-[#647582]">
          Your CareBuddy helps with the practical parts of the journey,
          while medical decisions remain with qualified healthcare professionals.
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#078b89]">
        <ShieldCheck size={17} />
        Non-clinical assistance
      </div>
    </div>
  </div>
</section>


      {/* WAYS TO BEGIN */}
      <section className="px-6 py-16 md:px-12 md:py-16 lg:px-20">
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
      <section className="relative overflow-hidden bg-[#eaf5f3] px-6 py-16 md:px-12 md:py-28 lg:px-20">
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
      <section className="px-6 py-20 md:px-12 md:py-16 lg:px-20">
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
