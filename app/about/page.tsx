
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  HeartHandshake,
  Clock3,
  ShieldCheck,
  Smartphone,
  Users,
  Sparkles,
} from "lucide-react";

import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About Samay Care | Making Healthcare Convenient",
  description:
    "Discover Samay Care, a healthcare convenience platform by Samay Invotech Private Limited, connecting patients and families with trained, verified, non-clinical CareBuddies.",
  keywords: [
    "About Samay Care",
    "Samay Invotech Private Limited",
    "Samay Care CareBuddy",
    "healthcare convenience platform",
    "hospital companion assistance",
    "non-clinical patient assistance",
    "hospital journey support",
  ],
};

const principles = [
  {
    number: "01",
    icon: HeartHandshake,
    title: "Human at heart",
    description:
      "We believe practical human assistance can make a difficult hospital journey feel more manageable.",
  },
  {
    number: "02",
    icon: Clock3,
    title: "Time matters",
    description:
      "We aim to make the practical side of hospital visits more organised and convenient for patients and families.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Clarity & trust",
    description:
      "We believe in a clearly defined, non-clinical role that complements the work of qualified healthcare professionals.",
  },
];

const experience = [
  {
    icon: Smartphone,
    title: "Technology brings things together",
    description:
      "Our platform helps coordinate the journey, organise requests and support communication around the service.",
  },
  {
    icon: Users,
    title: "People make the difference",
    description:
      "A CareBuddy provides practical, on-ground assistance when a patient or family needs an extra helping hand.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#f8faf8]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#edf5f3]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full border border-samay-teal/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full border border-samay-teal/10" />

        <div className="relative mx-auto grid max-w-[1480px] items-center gap-16 px-6 py-20 md:px-14 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="relative z-10 max-w-[690px]">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-samay-teal">
                The Story Behind Samay Care
              </p>
            </div>

            <h1 className="text-[44px] font-medium leading-[1.12] tracking-[-0.045em] text-samay-navy sm:text-5xl md:text-6xl lg:text-[72px]">
              Making the
              <span className="block font-semibold text-samay-teal">
                journey around
              </span>
              healthcare more convenient.
            </h1>

            <p className="mt-8 max-w-[550px] text-base leading-[2] text-slate-600 md:text-lg">
              Healthcare has become more advanced, but the journey around it
              can still feel overwhelming. Samay Care exists to bring more
              convenience, coordination and human assistance to patients and
              families.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link
                href="/how-it-works"
                className="group inline-flex min-h-[58px] items-center gap-5 bg-samay-navy px-7 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-500 hover:bg-samay-teal"
              >
                Discover How It Works
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/meet-your-carebuddy"
                className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-samay-navy transition-colors hover:text-samay-teal"
              >
                Meet Your CareBuddy
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="mt-16 flex items-center gap-5 border-t border-samay-navy/10 pt-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-samay-gold/50 text-samay-gold">
                <Sparkles size={19} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-samay-navy">
                  A more thoughtful hospital journey
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Where technology meets human assistance.
                </p>
              </div>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-[590px]">
            <div className="absolute -right-5 -top-5 h-full w-full border border-samay-gold/50 md:-right-7 md:-top-7" />

            <div className="relative aspect-[4/5] overflow-hidden bg-[#dce9e5]">
              <Image
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1200&q=85"
                alt="Healthcare professionals in a supportive care environment"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-1000 hover:scale-[1.03]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-samay-navy/55 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/70">
                  Our Philosophy
                </p>
                <p className="mt-3 max-w-[350px] text-2xl font-medium leading-snug text-white md:text-3xl">
                  Healthcare journeys deserve thoughtful support.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-5 hidden bg-white p-6 shadow-[0_15px_50px_rgba(8,39,71,0.10)] sm:block md:-left-12 md:p-8">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-samay-gold">
                Our name
              </p>
              <p className="mt-2 text-3xl font-medium tracking-tight text-samay-navy">
                Samay
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Meaning time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND MEANING */}
      <section className="px-6 py-24 md:px-14 md:py-32">
        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-samay-teal">
                Time. Care. Always.
              </p>
            </div>

            <h2 className="mt-7 text-4xl font-medium leading-[1.2] tracking-[-0.04em] text-samay-navy md:text-5xl lg:text-6xl">
              Samay means time.
              <span className="mt-2 block text-samay-teal">
                Care needs no definition.
              </span>
            </h2>

            <div className="mt-10 flex items-center gap-4">
              <span className="h-px w-12 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                The thought behind our name
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-[1.9] text-slate-600 md:text-xl">
              Time becomes especially meaningful when someone we care about
              needs support. Hospital visits often involve more than an
              appointment. They involve navigating unfamiliar spaces,
              coordinating everyday tasks and finding the right assistance
              along the way.
            </p>

            <p className="mt-7 text-sm leading-8 text-slate-500">
              We believe the experience around healthcare deserves just as
              much thought and attention. Samay Care was created around this
              simple idea: make the practical side of a hospital journey more
              convenient through a thoughtful combination of technology and
              human assistance.
            </p>

            <div className="mt-10 border-l-2 border-samay-gold py-2 pl-6">
              <p className="text-xl font-medium leading-9 text-samay-navy">
                Sometimes, the most meaningful support is simply having
                someone there to help.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DARK BRAND STATEMENT */}
      <section className="relative overflow-hidden bg-samay-navy px-6 py-24 text-white md:px-14 md:py-32">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border border-white/[0.06]" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/[0.06]" />

        <div className="relative mx-auto max-w-[1350px]">
          <div className="max-w-[750px]">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-samay-gold">
                Why We Exist
              </p>
            </div>

            <h2 className="mt-8 text-4xl font-medium leading-[1.2] tracking-[-0.04em] md:text-5xl lg:text-6xl">
              The care around healthcare matters, too.
            </h2>

            <p className="mt-8 max-w-[650px] text-base leading-9 text-white/55">
              A hospital visit can bring many practical challenges for
              patients and their families. Finding a department, managing
              queues, coordinating different steps and ensuring someone is
              there to help can make a meaningful difference to the overall
              experience.
            </p>
          </div>

          <div className="mt-16 grid gap-0 border-t border-white/15 md:grid-cols-3">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group border-b border-white/15 py-10 md:border-b-0 md:px-9 md:py-12 first:md:pl-0 last:md:pr-0 md:border-r md:last:border-r-0 md:first:border-l-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.2em] text-samay-gold">
                      {item.number}
                    </span>
                    <Icon
                      size={24}
                      strokeWidth={1.3}
                      className="text-[#83d4c9] transition-transform duration-500 group-hover:-translate-y-1"
                    />
                  </div>

                  <h3 className="mt-12 text-2xl font-medium text-white">
                    {item.title}
                  </h3>

                  <p className="mt-5 max-w-[300px] text-sm leading-8 text-white/50">
                    {item.description}
                  </p>

                  <div className="mt-8 h-px w-12 bg-samay-gold transition-all duration-500 group-hover:w-24" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY + HUMAN ASSISTANCE */}
      <section className="px-6 py-24 md:px-14 md:py-32">
        <div className="mx-auto grid max-w-[1350px] items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* IMAGE */}
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden bg-samay-mint">
              <Image
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85"
                alt="Healthcare coordination and patient support"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-7 -right-5 hidden h-28 w-28 border-b border-r border-samay-gold md:block" />
          </div>

          {/* CONTENT */}
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-samay-teal">
                A Thoughtful Combination
              </p>
            </div>

            <h2 className="mt-7 text-4xl font-medium leading-[1.2] tracking-[-0.04em] text-samay-navy md:text-5xl">
              Technology coordinates.
              <span className="mt-2 block text-samay-teal">
                People make it personal.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-slate-500">
              At Samay Care, technology and human assistance work together
              to support the practical side of a hospital journey.
            </p>

            <div className="mt-10 space-y-8">
              {experience.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-samay-mint text-samay-teal">
                      <Icon size={21} strokeWidth={1.5} />
                    </div>

                    <div>
                      <h3 className="text-base font-semibold text-samay-navy">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-[450px] text-sm leading-7 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CAREBUDDY INTRODUCTION */}
      <section className="bg-[#edf5f3] px-6 py-24 md:px-14 md:py-32">
        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-samay-teal">
                The Human Connection
              </p>
            </div>

            <h2 className="mt-7 text-4xl font-medium leading-[1.2] tracking-[-0.04em] text-samay-navy md:text-5xl">
              Meet the people behind the experience.
            </h2>

            <p className="mt-7 text-sm leading-8 text-slate-600">
              At the heart of Samay Care is the CareBuddy: a trained,
              verified, non-clinical human assistant who can meet a patient
              at the hospital or accompany them from home, depending on the
              booking.
            </p>

            <p className="mt-5 text-sm leading-8 text-slate-500">
              CareBuddies help with practical aspects of the hospital visit,
              from navigating departments and queues to coordinating everyday
              tasks. Their role is to make the journey more manageable, not
              to replace medical professionals or clinical care.
            </p>

            <Link
              href="/meet-your-carebuddy"
              className="group mt-9 inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.18em] text-samay-navy transition-colors hover:text-samay-teal"
            >
              Get to Know Your CareBuddy
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-white">
              <Image
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=85"
                alt="Healthcare professional providing support"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -left-5 hidden bg-white px-7 py-6 shadow-[0_15px_50px_rgba(8,39,71,0.08)] sm:block">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-samay-gold">
                The Samay Care Approach
              </p>
              <p className="mt-2 text-lg font-medium text-samay-navy">
                Human. Thoughtful. Practical.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY POSITIONING */}
      <section className="px-6 py-24 md:px-14 md:py-32">
        <div className="mx-auto max-w-[1100px] border border-slate-200 bg-white p-8 md:p-14 lg:p-16">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-samay-gold" />
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-samay-teal">
              Who We Are
            </p>
          </div>

          <h2 className="mt-7 max-w-[750px] text-3xl font-medium leading-tight tracking-[-0.04em] text-samay-navy md:text-5xl">
            A healthcare convenience and coordination platform.
          </h2>

          <p className="mt-7 max-w-[850px] text-sm leading-8 text-slate-500">
            Samay Care is built by Samay Invotech Private Limited. We connect
            patients and families with trained, verified, non-clinical
            CareBuddies and use technology to help coordinate the practical
            aspects of the hospital journey.
          </p>

          <div className="mt-10 border-t border-slate-200 pt-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-samay-gold">
              Our role, clearly defined
            </p>

            <p className="mt-4 max-w-[850px] text-sm leading-8 text-slate-500">
              Samay Care is not a hospital, clinic, doctor marketplace,
              telemedicine provider, pharmacy, diagnostic laboratory or
              nursing agency. It is the healthcare convenience and
              coordination layer around the hospital journey.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-slate-200 pt-8">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                Company
              </p>
              <p className="mt-2 text-base font-semibold text-samay-navy">
                Samay Invotech Private Limited
              </p>
            </div>

            <Link
              href="/faq"
              className="group inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-samay-navy transition-colors hover:text-samay-teal"
            >
              Read Our FAQs
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL BRAND STATEMENT */}
      <section className="relative overflow-hidden bg-[#edf5f3] px-6 py-24 md:px-14 md:py-28">
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full border border-samay-teal/10" />

        <div className="relative mx-auto max-w-[900px] text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-samay-gold/60 text-samay-gold">
            <HeartHandshake size={25} strokeWidth={1.4} />
          </div>

          <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.3em] text-samay-teal">
            The Samay Care Promise
          </p>

          <h2 className="mt-6 text-4xl font-medium leading-tight tracking-[-0.04em] text-samay-navy md:text-6xl">
            Because every hospital journey deserves thoughtful care.
          </h2>

          <p className="mx-auto mt-6 max-w-[570px] text-sm leading-8 text-slate-500">
            Discover a more convenient way to navigate the practical side of
            healthcare with Samay Care.
          </p>

          <Link
            href="https://care.samaycare.com"
            className="group mt-10 inline-flex min-h-[60px] items-center gap-5 bg-samay-navy px-9 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-500 hover:bg-samay-teal"
          >
            Explore Samay Care
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      <CTA />
    </main>
  );
}
