
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  HeartHandshake,
  Navigation,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Clock3,
  Users,
} from "lucide-react";

import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Meet Your CareBuddy | Hospital Visit Companion | Samay Care",
  description:
    "Meet a trained, verified, non-clinical Samay Care CareBuddy for hospital navigation, OPD and IPD journey assistance in Delhi NCR.",
  keywords: [
    "Samay Care CareBuddy",
    "hospital visit companion",
    "hospital assistance Delhi NCR",
    "OPD assistance",
    "IPD patient support",
    "hospital navigation service",
    "non-clinical patient assistance",
  ],
};

const bookingUrl = "https://care.samaycare.com";

const supportServices = [
  {
    number: "01",
    title: "Accompany",
    subtitle: "A reassuring presence",
    description:
      "Whether meeting at the hospital or accompanying someone from home, a CareBuddy offers practical, on-ground assistance throughout the booked journey.",
    icon: HeartHandshake,
  },
  {
    number: "02",
    title: "Navigate",
    subtitle: "Less confusion, more clarity",
    description:
      "From registration and tokens to departments, diagnostics and pharmacy coordination, a CareBuddy helps make the hospital experience easier to navigate.",
    icon: Navigation,
  },
  {
    number: "03",
    title: "Update",
    subtitle: "Stay connected",
    description:
      "Help keep family members informed about relevant moments in the journey, subject to the patient's consent and available service features.",
    icon: MessageCircle,
  },
];

const values = [
  "Practical, on-ground assistance",
  "A human companion during hospital visits",
  "Support with everyday hospital processes",
  "A non-clinical role with clear boundaries",
];

export default function Page() {
  return (
    <main className="overflow-hidden bg-[#f8faf8] text-[#203244]">

      
{/* =====================================================
    HERO — PREMIUM EDITORIAL INTRODUCTION
===================================================== */}

<section className="relative isolate overflow-hidden bg-[#f8faf8] text-[#082747]">

  {/* BACKGROUND DECORATION */}
  <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <div className="absolute -right-40 -top-40 h-[650px] w-[650px] rounded-full bg-[#079f9d]/[0.07] blur-[130px]" />
    <div className="absolute -bottom-52 left-0 h-[550px] w-[550px] rounded-full bg-[#eaf5f3] blur-[120px]" />
    <div className="absolute right-[35%] top-20 h-64 w-64 rounded-full bg-white blur-[100px]" />
  </div>

  <div className="relative mx-auto grid max-w-[1480px] items-center gap-16 px-6 py-16 sm:px-8 md:px-12 md:py-24 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:px-16 lg:py-28">

    {/* LEFT CONTENT */}
    <div className="relative z-10 max-w-[680px]">

      <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-[#079f9d]/15 bg-white px-4 py-2.5 shadow-sm">
        <span className="h-2 w-2 rounded-full bg-[#079f9d]" />
        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#079f9d]">
          Introducing your CareBuddy
        </span>
      </div>

      <h1 className="text-[clamp(3rem,6.3vw,5rem)] font-semibold leading-[1.1] tracking-[-0.045em] text-[#082747]">
        A familiar
        <span className="block">presence in</span>
        <span className="block text-[#079f9d]">
          unfamiliar places.
        </span>
      </h1>

      <p className="mt-8 max-w-[550px] text-[15px] leading-[2] text-[#71808d] md:text-[17px]">
        Hospitals can be overwhelming. A CareBuddy brings a little
        more clarity to the experience — offering practical,
        non-clinical assistance when you or someone you love needs it.
      </p>

      {/* CTA BUTTONS */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">

        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-[60px] items-center justify-center gap-7 rounded-full bg-[#079f9d] px-8 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_12px_35px_rgba(7,159,157,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#082747]"
        >
          Book a CareBuddy
          <ArrowUpRight
            size={17}
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>

        <a
          href="#carebuddy-role"
          className="group inline-flex min-h-[55px] items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#526474] transition-colors hover:text-[#079f9d]"
        >
          Discover the experience
          <ArrowDown
            size={15}
            className="transition-transform group-hover:translate-y-1"
          />
        </a>

      </div>

      {/* HERO FOOTER DETAIL */}
      <div className="mt-14 border-t border-[#082747]/10 pt-7">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#079f9d]/15 bg-[#eaf5f3]">
            <ShieldCheck size={20} className="text-[#079f9d]" />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#082747]">
              Trained. Verified. Non-clinical.
            </p>
            <p className="mt-1 text-xs text-[#71808d]">
              Practical assistance for the hospital journey.
            </p>
          </div>
        </div>
      </div>

    </div>

    {/* RIGHT IMAGE */}
    <div className="relative mx-auto w-full max-w-[590px] lg:ml-auto">

      <div className="absolute -inset-4 rounded-[2rem] border border-[#079f9d]/15 sm:-inset-5" />

      <div className="relative aspect-[4/5.15] overflow-hidden rounded-[1.6rem] bg-[#eaf5f3] shadow-[0_35px_100px_rgba(8,39,71,0.13)]">

        <Image
          src="/images/carebuddy-on-the-way.jpg"
          alt="A CareBuddy offering practical assistance during a hospital journey"
          fill
          priority
          sizes="(max-width: 1024px) 90vw, 45vw"
          className="object-cover object-center transition-transform duration-[1800ms] hover:scale-[1.04]"
        />

        {/* IMAGE OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#061f3b]/85 via-transparent to-[#061f3b]/10" />

        {/* IMAGE LABEL */}
        <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/30 bg-[#061f3b]/35 px-4 py-2.5 backdrop-blur-xl">
          <Sparkles size={14} className="text-[#72d0c6]" />
          <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-white">
            The Samay Care experience
          </span>
        </div>

        {/* IMAGE CAPTION */}
        <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10">
          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#72d0c6]">
            Here when it matters
          </p>
          <h2 className="mt-4 max-w-[380px] text-3xl font-semibold leading-[1.12] tracking-[-0.045em] text-white md:text-4xl">
            Because no one should navigate it all alone.
          </h2>
        </div>

      </div>

     

    </div>
  </div>

  {/* HERO BOTTOM TRUST BAR */}
  <div className="relative mx-auto max-w-[1480px] px-6 pb-8 sm:px-8 md:px-12 lg:px-16">
    <div className="grid grid-cols-2 border-t border-[#082747]/10 md:grid-cols-4">

      {[
        {
          icon: Users,
          title: "Human presence",
          detail: "On-ground assistance",
        },
        {
          icon: ShieldCheck,
          title: "Verified support",
          detail: "Trained CareBuddies",
        },
        {
          icon: Navigation,
          title: "Hospital guidance",
          detail: "Practical navigation",
        },
        {
          icon: HeartHandshake,
          title: "Family connection",
          detail: "Updates with consent",
        },
      ].map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex items-center gap-3 border-b border-[#082747]/10 px-2 py-6 md:border-b-0 md:border-r md:border-[#082747]/10 md:px-5 md:first:pl-0 md:last:border-r-0"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eaf5f3]">
              <Icon size={19} className="text-[#079f9d]" />
            </div>

            <div>
              <p className="text-[11px] font-semibold text-[#082747]">
                {item.title}
              </p>
              <p className="mt-1 text-[9px] text-[#71808d]">
                {item.detail}
              </p>
            </div>
          </div>
        );
      })}

    </div>
  </div>

</section>


      {/* =====================================================
          INTRODUCTION
      ===================================================== */}

      <section
        id="carebuddy-role"
        className="relative px-6 py-24 md:px-14 md:py-16"
      >
        <div className="mx-auto grid max-w-[1350px] gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-28">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#079f9d]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#079f9d]">
                A different kind of support
              </p>
            </div>

            <h2 className="mt-8 text-4xl font-semibold leading-[1.15] tracking-[-0.055em] text-[#082747] md:text-5xl lg:text-[3.5rem]">
              More than a helping hand.
              <span className="mt-2 block text-[#079f9d]">
                A reassuring presence.
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-[1.9] text-[#344e61] md:text-xl">
              Hospitals can feel overwhelming. Multiple counters, long
              queues, unfamiliar departments and a series of small tasks
              can make an already difficult day more stressful.
            </p>

            <p className="mt-6 text-sm leading-8 text-slate-500">
              A Samay Care CareBuddy is a trained, verified, non-clinical
              human assistant who helps patients and families with the
              practical aspects of a hospital visit. The role is simple:
              offer on-ground assistance, help with navigation and make
              the journey feel more manageable.
            </p>

            <div className="mt-10 grid gap-x-8 gap-y-5 border-t border-slate-200 pt-8 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#eaf5f3] text-[#079f9d]">
                    <Check size={13} strokeWidth={2.5} />
                  </span>
                  <p className="text-xs leading-6 text-[#526779]">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      
{/* =====================================================
    THREE PILLARS
===================================================== */}

<section className="relative isolate overflow-hidden bg-[#f8faf8] px-6 py-16 md:px-12 md:py-16 lg:px-16">

  {/* BACKGROUND DECORATION */}
  <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#eaf5f3] blur-[110px]" />
    <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-white blur-[100px]" />
  </div>

  <div className="relative mx-auto max-w-[1350px]">

    {/* SECTION INTRO */}
    <div className="max-w-[720px]">

      <div className="flex items-center gap-3">
        <span className="h-px w-10 bg-[#079f9d]" />
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#079f9d]">
          Accompany. Navigate. Update.
        </p>
      </div>

      <h2 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-[-0.055em] text-[#082747] md:text-5xl lg:text-6xl">
        Thoughtful assistance.
        <span className="block text-[#079f9d]">
          Every step of the way.
        </span>
      </h2>

      <p className="mt-6 max-w-[550px] text-sm leading-8 text-[#71808d] md:text-base">
        Practical support that helps bring a little more clarity,
        comfort and coordination to the hospital experience.
      </p>
    </div>

    {/* THREE PILLARS */}
    <div className="mt-14 grid gap-5 md:mt-16 md:grid-cols-3">

      {supportServices.map((service, index) => {
        const Icon = service.icon;

        return (
          <article
            key={service.number}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#082747]/[0.07] bg-white p-7 shadow-[0_12px_40px_rgba(8,39,71,0.035)] transition-all duration-500 hover:-translate-y-2 hover:border-[#079f9d]/25 hover:shadow-[0_24px_60px_rgba(8,39,71,0.09)] md:p-9"
          >
            {/* TOP DETAIL */}
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#079f9d]">
                {service.number}
              </span>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf5f3] text-[#079f9d] transition-all duration-500 group-hover:bg-[#079f9d] group-hover:text-white">
                <Icon
                  size={25}
                  strokeWidth={1.5}
                  className="transition-transform duration-500 group-hover:-translate-y-1"
                />
              </div>
            </div>

            {/* CONTENT */}
            <div className="mt-12">
              <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#079f9d]">
                {service.subtitle}
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[#082747] md:text-3xl">
                {service.title}
              </h3>

              <p className="mt-5 max-w-[320px] text-sm leading-8 text-[#71808d]">
                {service.description}
              </p>
            </div>

            {/* BOTTOM DETAIL */}
            <div className="mt-auto pt-10">
              <div className="h-px w-12 bg-[#079f9d]/50 transition-all duration-500 group-hover:w-24" />
            </div>

            {/* SUBTLE CARD NUMBER */}
            <span className="pointer-events-none absolute -bottom-8 -right-1 text-[100px] font-semibold leading-none tracking-[-0.08em] text-[#082747]/[0.025]">
              0{index + 1}
            </span>
          </article>
        );
      })}

    </div>

  </div>
</section>


      {/* =====================================================
          ROLE CLARITY
      ===================================================== */}

      <section className="px-6 py-24 md:px-14 md:py-16">
        <div className="mx-auto grid max-w-[1350px] items-center gap-16 lg:grid-cols-2 lg:gap-24">

          {/* IMAGE */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 rounded-[1.8rem] border border-[#079f9d]/15" />

            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.4rem] bg-[#eaf5f3]">
              <Image
                src="/images/carebuddy-on-the-way.jpg"
                alt="CareBuddy support during a hospital journey"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061f3b]/35 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-7 -right-5 hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_15px_45px_rgba(8,39,71,0.09)] sm:block md:p-6">
              <ShieldCheck size={23} className="text-[#079f9d]" />
              <p className="mt-3 text-[11px] font-bold text-[#082747]">
                Clear boundaries.
              </p>
              <p className="mt-1 text-[10px] text-slate-500">
                Thoughtful assistance.
              </p>
            </div>
          </div>

          {/* CONTENT */}
          <div className="order-1 lg:order-2">

            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#079f9d]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#079f9d]">
                Care with clarity
              </p>
            </div>

            <h2 className="mt-8 text-4xl font-semibold leading-[1.15] tracking-[-0.055em] text-[#082747] md:text-5xl">
              Support that knows its role.
            </h2>

            <p className="mt-7 text-sm leading-8 text-slate-500">
              Trust begins with clarity. A CareBuddy provides practical,
              non-clinical assistance while qualified healthcare professionals
              remain responsible for all medical decisions and care.
            </p>

            <div className="mt-9 rounded-r-2xl border-l-[3px] border-[#079f9d] bg-[#eaf5f3]/70 px-7 py-6">
              <p className="text-lg font-semibold leading-8 tracking-tight text-[#082747]">
                Your health decisions belong with your healthcare team.
                Your CareBuddy is there to help with the journey around them.
              </p>
            </div>

            <div className="mt-9 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eaf5f3] text-[#079f9d]">
                <ShieldCheck size={22} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#082747]">
                  Clear boundaries. Thoughtful assistance.
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Non-clinical support throughout the booked journey.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="relative isolate overflow-hidden bg-[#eaf5f3] px-6 py-24 md:px-14 md:py-16">

        <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full border border-[#079f9d]/10" />
        <div className="pointer-events-none absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-white/60 blur-[100px]" />

        <div className="relative mx-auto max-w-[950px] text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#079f9d]/20 bg-white text-[#079f9d] shadow-sm">
            <HeartHandshake size={27} strokeWidth={1.5} />
          </div>

          <p className="mt-9 text-[10px] font-bold uppercase tracking-[0.28em] text-[#079f9d]">
            A little support goes a long way
          </p>

          <h2 className="mx-auto mt-7 max-w-[800px] text-4xl font-semibold leading-[1.1] tracking-[-0.06em] text-[#082747] md:text-6xl lg:text-7xl">
            A more supported hospital journey starts here.
          </h2>

          <p className="mx-auto mt-7 max-w-[570px] text-sm leading-8 text-[#526779]">
            When you need an extra pair of hands and a reassuring presence,
            Samay Care is here to help you explore practical hospital visit
            assistance.
          </p>

          <a
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="group mt-10 inline-flex min-h-[60px] items-center gap-7 rounded-full bg-[#082747] px-9 text-[10px] font-bold uppercase tracking-[0.17em] text-white shadow-xl shadow-[#082747]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#079f9d]"
          >
            Find Your CareBuddy
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          <p className="mt-7 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#66818b]">
            Currently serving Delhi NCR
          </p>

        </div>
      </section>

      <CTA />

    </main>
  );
}
