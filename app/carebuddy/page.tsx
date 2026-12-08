
import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Check,
  HeartHandshake,
  Navigation,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import SectionHeading from "@/components/SectionHeading";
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
    <main className="overflow-hidden bg-[#f8faf8]">

      {/* HERO */}
      <section className="relative bg-[#edf5f3]">
        <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full border border-[#079f9d]/10" />
        <div className="absolute -left-24 top-24 h-[300px] w-[300px] rounded-full border border-[#079f9d]/10" />

        <div className="relative mx-auto grid max-w-[1480px] items-center gap-14 px-6 py-20 md:px-14 md:py-28 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div className="relative z-10 max-w-[650px]">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-samay-teal">
                Meet Your CareBuddy
              </p>
            </div>

            <h1 className="text-[44px] font-medium leading-[1.12] tracking-[-0.045em] text-samay-navy sm:text-5xl md:text-6xl lg:text-[72px]">
              A little more
              <span className="block font-semibold text-samay-teal">
                care, right
              </span>
              when it matters.
            </h1>

            <p className="mt-8 max-w-[510px] text-[15px] leading-[2] text-slate-600 md:text-base">
              A trusted person on the ground when you can&apos;t be there. Your
              CareBuddy helps patients and families navigate the practical side
              of a hospital visit with thoughtful, non-clinical assistance.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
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
                href="#carebuddy-role"
                className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-samay-navy transition-colors hover:text-samay-teal"
              >
                Discover the difference
                <ArrowDown size={15} />
              </a>
            </div>

            <div className="mt-16 flex items-center gap-5 border-t border-samay-navy/10 pt-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-samay-gold/50 text-samay-gold">
                <ShieldCheck size={20} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-samay-navy">
                  Thoughtful, non-clinical support
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Assistance designed around the hospital journey.
                </p>
              </div>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-[590px]">
            <div className="absolute -right-5 -top-5 h-full w-full border border-samay-gold/50 md:-right-7 md:-top-7" />

            <div className="relative aspect-[4/5] overflow-hidden bg-[#dce9e5]">
              <Image
                src="/images/carebuddy-on-the-way.jpg"
                alt="Healthcare professional offering support"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-1000 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-samay-navy/45 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9">
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/70">
                  The Samay Care experience
                </p>
                <p className="mt-3 max-w-[350px] text-2xl font-medium leading-snug text-white md:text-3xl">
                  Because no one should have to navigate it all alone.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-5 hidden bg-white p-5 shadow-[0_15px_50px_rgba(8,39,71,0.10)] sm:block md:-left-12 md:p-7">
              <Sparkles className="mb-3 text-samay-gold" size={21} />
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-samay-navy">
                Human support
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Every step feels easier.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="carebuddy-role" className="px-6 py-24 md:px-14 md:py-32">
        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-samay-teal">
                More than assistance
              </p>
            </div>

            <h2 className="mt-7 text-4xl font-medium leading-[1.2] tracking-[-0.04em] text-samay-navy md:text-5xl">
              A familiar face in an unfamiliar place.
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-[1.9] text-slate-600 md:text-xl">
              Hospitals can feel overwhelming. Multiple counters, long queues,
              unfamiliar departments and a series of small tasks can make an
              already difficult day more stressful.
            </p>

            <p className="mt-6 text-sm leading-8 text-slate-500">
              A Samay Care CareBuddy is a trained, verified, non-clinical human
              assistant who helps patients and families with the practical
              aspects of a hospital visit. The role is simple: offer
              on-ground assistance, help with navigation and make the journey
              feel more manageable.
            </p>

            <div className="mt-9 h-px w-full bg-slate-200" />

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-samay-mint text-samay-teal">
                    <Check size={12} strokeWidth={2.5} />
                  </span>
                  <p className="text-xs leading-6 text-slate-600">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THREE PILLARS */}
      <section className="relative overflow-hidden bg-samay-navy px-6 py-24 text-white md:px-14 md:py-32">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />
        <div className="absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/[0.06]" />

        <div className="relative mx-auto max-w-[1350px]">
          <div className="max-w-[650px]">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-samay-gold">
                Accompany. Navigate. Update.
              </p>
            </div>

            <h2 className="mt-7 text-4xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">
              Three thoughtful ways
              <span className="block text-[#83d4c9]">we make a difference.</span>
            </h2>

            <p className="mt-6 max-w-[530px] text-sm leading-8 text-white/55">
              Practical support that helps bring a little more clarity,
              comfort and coordination to the hospital experience.
            </p>
          </div>

          <div className="mt-16 grid border-t border-white/15 md:grid-cols-3">
            {supportServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.number}
                  className={`group py-10 md:px-9 md:py-12 ${
                    index !== 0 ? "md:border-l md:border-white/15" : ""
                  } ${index !== 2 ? "border-b border-white/15 md:border-b-0" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.2em] text-samay-gold">
                      {service.number}
                    </span>
                    <Icon
                      size={25}
                      strokeWidth={1.3}
                      className="text-[#83d4c9] transition-transform duration-500 group-hover:-translate-y-1"
                    />
                  </div>

                  <p className="mt-12 text-[9px] font-bold uppercase tracking-[0.23em] text-white/40">
                    {service.subtitle}
                  </p>

                  <h3 className="mt-3 text-3xl font-medium tracking-tight text-white">
                    {service.title}
                  </h3>

                  <p className="mt-5 max-w-[310px] text-sm leading-8 text-white/55">
                    {service.description}
                  </p>

                  <div className="mt-9 h-px w-12 bg-samay-gold transition-all duration-500 group-hover:w-24" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REASSURANCE */}
      <section className="px-6 py-24 md:px-14 md:py-32">
        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[5/4] overflow-hidden bg-samay-mint">
              <Image
                src="/images/carebuddy-on-the-way.jpg"
                alt="Supportive healthcare environment"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-7 -right-5 hidden h-28 w-28 border-b border-r border-samay-gold md:block" />
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-samay-teal">
                Care with clarity
              </p>
            </div>

            <h2 className="mt-7 text-4xl font-medium leading-[1.2] tracking-[-0.04em] text-samay-navy md:text-5xl">
              Support that knows its role.
            </h2>

            <p className="mt-7 text-sm leading-8 text-slate-500">
              Trust begins with clarity. A CareBuddy provides practical,
              non-clinical assistance while qualified healthcare professionals
              remain responsible for all medical decisions and care.
            </p>

            <div className="mt-9 border-l-2 border-samay-gold py-2 pl-6">
              <p className="text-lg font-medium leading-8 text-samay-navy">
                Your health decisions belong with your healthcare team.
                Your CareBuddy is there to help with the journey around them.
              </p>
            </div>

            <div className="mt-9 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-samay-mint text-samay-teal">
                <ShieldCheck size={22} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-samay-navy">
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

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#edf5f3] px-6 py-20 md:px-14 md:py-28">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full border border-samay-teal/10" />
        <div className="relative mx-auto max-w-[950px] text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-samay-gold/60 text-samay-gold">
            <HeartHandshake size={25} strokeWidth={1.4} />
          </div>

          <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.3em] text-samay-teal">
            A little support goes a long way
          </p>

          <h2 className="mx-auto mt-6 max-w-[760px] text-4xl font-medium leading-tight tracking-[-0.04em] text-samay-navy md:text-6xl">
            Let&apos;s make the hospital journey feel a little easier.
          </h2>

          <p className="mx-auto mt-6 max-w-[570px] text-sm leading-8 text-slate-500">
            When you need an extra pair of hands and a reassuring presence,
            Samay Care is here to help you explore practical hospital visit
            assistance.
          </p>

          <a
            href="https://care.samaycare.com"
            className="group mt-10 inline-flex min-h-[60px] items-center gap-5 bg-samay-navy px-9 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-500 hover:bg-samay-teal"
          >
            Find Your CareBuddy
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
