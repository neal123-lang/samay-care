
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
  MoveUpRight,
  Check,
} from "lucide-react";

import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About Samay Care | A More Thoughtful Healthcare Journey",
  description:
    "Discover Samay Care, a healthcare convenience and coordination platform by Samay Invotech Private Limited, connecting patients and families with trained, verified, non-clinical CareBuddies.",
  keywords: [
    "About Samay Care",
    "Samay Invotech Private Limited",
    "Samay Care CareBuddy",
    "healthcare convenience platform",
    "hospital companion assistance",
    "non-clinical patient assistance",
    "hospital journey support",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Samay Care | A More Thoughtful Healthcare Journey",
    description:
      "Technology and human assistance, thoughtfully brought together around the hospital journey.",
    url: "https://samaycare.com/about",
    type: "website",
  },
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
    title: "Clarity and trust",
    description:
      "We believe in a clearly defined, non-clinical role that complements the work of qualified healthcare professionals.",
  },
];

const experience = [
  {
    number: "01",
    icon: Smartphone,
    title: "Technology brings things together",
    description:
      "Our platform helps coordinate the journey, organise requests and support communication around the service.",
  },
  {
    number: "02",
    icon: Users,
    title: "People make the difference",
    description:
      "A CareBuddy provides practical, on-ground assistance when a patient or family needs an extra helping hand.",
  },
];

const highlights = [
  "A healthcare convenience and coordination platform",
  "Trained and verified non-clinical CareBuddies",
  "Practical assistance around hospital journeys",
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#f8faf8] text-[#203244]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#061f35] text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[0.11] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:76px_76px]" />

        <div className="pointer-events-none absolute -right-40 -top-48 h-[650px] w-[650px] rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute -right-10 -top-20 h-[420px] w-[420px] rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[550px] w-[550px] rounded-full bg-[#079f9d]/15 blur-[120px]" />

        <div className="relative mx-auto grid max-w-[1480px] items-center gap-16 px-6 pb-24 pt-20 md:px-12 md:pb-32 md:pt-28 lg:grid-cols-[1.05fr_.95fr] lg:px-20">

          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#78d1c5] shadow-[0_0_14px_rgba(120,209,197,0.8)]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-white/80">
                THE STORY BEHIND SAMAY CARE
              </span>
            </div>

            <p className="mt-12 text-[10px] font-extrabold uppercase tracking-[0.34em] text-[#78d1c5]">
              A MORE THOUGHTFUL WAY FORWARD
            </p>

            <h1 className="mt-7 max-w-[800px] text-[clamp(3.3rem,6.3vw,6.3rem)] font-semibold leading-[1.01] tracking-[-0.075em]">
              Making the
              <br />
              journey around
              <br />
              <span className="font-medium text-[#78d1c5]">
                healthcare easier.
              </span>
            </h1>

            <p className="mt-9 max-w-[540px] text-[14px] leading-[2] text-white/65 md:text-[15px]">
              Healthcare has become more advanced, but the journey
              around it can still feel overwhelming. Samay Care exists
              to bring more convenience, coordination and human
              assistance to patients and families.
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

            <div className="mt-14 flex items-center gap-5 border-t border-white/15 pt-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#78d1c5]/30 bg-white/[0.04] text-[#78d1c5]">
                <Sparkles size={20} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-white">
                  A more thoughtful hospital journey
                </p>
                <p className="mt-2 text-xs text-white/50">
                  Where technology meets human assistance.
                </p>
              </div>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="absolute -inset-4 rounded-[2.5rem] border border-white/15" />
            <div className="absolute -inset-8 rounded-[3rem] border border-white/[0.06]" />

            <div className="relative aspect-[4/4.8] overflow-hidden rounded-[2rem] bg-[#173c50] shadow-2xl shadow-black/30">
              <Image
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1200&q=85"
                alt="Healthcare professionals in a supportive care environment"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover transition-transform duration-[1500ms] hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#061f35]/90 via-[#061f35]/10 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8 md:bottom-10 md:left-10">
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#9ce2d8]">
                  OUR PHILOSOPHY
                </p>
                <h2 className="mt-4 max-w-sm text-3xl font-semibold leading-[1.12] tracking-[-0.045em] text-white md:text-4xl">
                  Healthcare journeys deserve thoughtful support.
                </h2>
              </div>
            </div>

            {/* FLOATING BRAND CARD */}
            {/* <div className="absolute -bottom-7 -left-3 max-w-[225px] rounded-2xl border border-white/70 bg-white p-5 text-[#203244] shadow-2xl shadow-black/20 md:-left-10 md:p-7">
              <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#079f9d]">
                THE MEANING
              </p>
              <p className="mt-3 text-4xl font-semibold tracking-[-0.06em] text-[#082747]">
                Samay
              </p>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                A name rooted in the meaning of time.
              </p>
            </div> */}
          </div>
        </div>
      </section>

      {/* BRAND MEANING */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
              TIME. CARE. ALWAYS.
            </p>

            <h2 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-[-0.065em] text-[#082747] md:text-6xl">
              Samay means time.
              <span className="mt-2 block font-medium text-[#079f9d]">
                And time matters.
              </span>
            </h2>

            <div className="mt-10 flex items-center gap-4">
              <span className="h-px w-12 bg-[#079f9d]" />
              <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                The thought behind our name
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-[1.9] text-[#203244] md:text-xl">
              Time becomes especially meaningful when someone we care
              about needs support. Hospital visits often involve more
              than an appointment. They involve navigating unfamiliar
              spaces, coordinating everyday tasks and finding the
              right assistance along the way.
            </p>

            <p className="mt-7 text-[13px] leading-[2.1] text-slate-500 md:text-sm">
              We believe the experience around healthcare deserves
              just as much thought and attention. Samay Care was
              created around this simple idea: make the practical
              side of a hospital journey more convenient through a
              thoughtful combination of technology and human assistance.
            </p>

            <div className="mt-10 rounded-r-2xl border-l-2 border-[#079f9d] bg-[#f1f7f5] py-6 pl-7 pr-6">
              <p className="text-xl font-semibold leading-9 tracking-tight text-[#082747] md:text-2xl">
                Sometimes, the most meaningful support is simply
                having someone there to help.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND STATEMENT */}
      <section className="relative isolate overflow-hidden bg-[#061f35] px-6 py-24 text-white md:px-12 md:py-32 lg:px-20">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border border-white/[0.06]" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/[0.06]" />
        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-[#079f9d]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-[1320px]">
          <div className="max-w-[800px]">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#78d1c5]">
              WHY WE EXIST
            </p>

            <h2 className="mt-8 text-4xl font-semibold leading-[1.12] tracking-[-0.06em] md:text-6xl">
              The care around
              <br />
              healthcare matters, too.
            </h2>

            <p className="mt-8 max-w-[650px] text-[13px] leading-[2.1] text-white/55 md:text-sm">
              A hospital visit can bring many practical challenges
              for patients and their families. Finding a department,
              managing queues, coordinating different steps and
              ensuring someone is there to help can make a meaningful
              difference to the overall experience.
            </p>
          </div>

          <div className="mt-16 grid border-t border-white/15 md:grid-cols-3">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group border-b border-white/15 py-9 md:border-b-0 md:border-r md:px-9 md:py-12 first:md:pl-0 last:md:border-r-0 last:md:pr-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold tracking-[0.2em] text-[#78d1c5]">
                      {item.number}
                    </span>

                    <Icon
                      size={25}
                      strokeWidth={1.4}
                      className="text-[#78d1c5] transition-transform duration-500 group-hover:-translate-y-1"
                    />
                  </div>

                  <h3 className="mt-10 text-2xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-5 max-w-[300px] text-xs leading-7 text-white/50 md:text-sm">
                    {item.description}
                  </p>

                  <div className="mt-8 h-px w-10 bg-[#079f9d] transition-all duration-500 group-hover:w-20" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY + HUMAN ASSISTANCE */}
      <section className="bg-[#f8faf8] px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1320px] items-center gap-16 lg:grid-cols-2 lg:gap-24">

          {/* IMAGE */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] border border-[#079f9d]/15" />

            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem] bg-[#dcebe6]">
              <Image
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85"
                alt="Healthcare coordination and patient support"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1200ms] hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#061f35]/45 to-transparent" />

              <div className="absolute bottom-7 left-7 right-7">
                <p className="text-[9px] font-extrabold uppercase tracking-[0.25em] text-white/75">
                  THE SAMAY CARE APPROACH
                </p>
                <p className="mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Technology with a human touch.
                </p>
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
              A THOUGHTFUL COMBINATION
            </p>

            <h2 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-[-0.06em] text-[#082747] md:text-5xl">
              Technology coordinates.
              <span className="mt-2 block font-medium text-[#079f9d]">
                People make it personal.
              </span>
            </h2>

            <p className="mt-7 text-[13px] leading-[2.1] text-slate-500 md:text-sm">
              At Samay Care, technology and human assistance work
              together to support the practical side of a hospital
              journey. Our platform helps coordinate the service,
              while CareBuddies bring practical assistance to the
              real-world experience.
            </p>

            <div className="mt-10 space-y-9">
              {experience.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.number} className="flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eaf5f3] text-[#079f9d] transition-colors hover:bg-[#079f9d] hover:text-white">
                      <Icon size={21} strokeWidth={1.5} />
                    </div>

                    <div>
                      <h3 className="text-base font-semibold text-[#082747]">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-[450px] text-xs leading-7 text-slate-500 md:text-sm">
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

      {/* CAREBUDDY */}
      <section className="relative overflow-hidden bg-[#eaf5f3] px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full border border-[#079f9d]/10" />

        <div className="relative mx-auto grid max-w-[1320px] items-center gap-16 lg:grid-cols-[1fr_.9fr] lg:gap-20">

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#079f9d]">
              THE HUMAN CONNECTION
            </p>

            <h2 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-[-0.06em] text-[#082747] md:text-6xl">
              Meet the people
              <br />
              behind the experience.
            </h2>

            <p className="mt-8 text-[13px] leading-[2.1] text-slate-600 md:text-sm">
              At the heart of Samay Care is the CareBuddy: a trained,
              verified, non-clinical human assistant who can meet a
              patient at the hospital or accompany them from home,
              depending on the booking.
            </p>

            <p className="mt-5 text-[13px] leading-[2.1] text-slate-500 md:text-sm">
              CareBuddies help with practical aspects of the hospital
              visit, from navigating departments and queues to
              coordinating everyday tasks. Their role is to make
              the journey more manageable, not to replace medical
              professionals or clinical care.
            </p>

            <div className="mt-8 space-y-3">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#079f9d]">
                    <Check size={13} />
                  </span>
                  <span className="text-xs font-medium text-[#203244]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/carebuddy"
              className="group mt-10 inline-flex min-h-[54px] items-center gap-5 rounded-full bg-[#082747] px-7 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#079f9d]"
            >
              Get to know your CareBuddy
              <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -inset-4 rounded-[2rem] border border-[#079f9d]/20" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-white">
              <Image
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=85"
                alt="Healthcare support environment"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-[1200ms] hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#061f35]/70 via-transparent to-transparent" />

              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#9ce2d8]">
                  THE SAMAY CARE APPROACH
                </p>
                <p className="mt-3 text-2xl font-semibold leading-snug text-white">
                  Human. Thoughtful. Practical.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY POSITIONING */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1100px] overflow-hidden rounded-[2rem] border border-[#e5ece9] bg-[#f8faf8]">
          <div className="bg-[#082747] px-8 py-10 text-white md:px-14 md:py-14">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#78d1c5]">
              WHO WE ARE
            </p>

            <h2 className="mt-6 max-w-[800px] text-3xl font-semibold leading-[1.15] tracking-[-0.055em] md:text-5xl">
              A healthcare convenience and coordination platform.
            </h2>
          </div>

          <div className="p-8 md:p-14">
            <p className="max-w-[850px] text-[13px] leading-[2.1] text-slate-600 md:text-sm">
              Samay Care is built by Samay Invotech Private Limited.
              We connect patients and families with trained, verified,
              non-clinical CareBuddies and use technology to help
              coordinate the practical aspects of the hospital journey.
            </p>

            <div className="mt-10 rounded-2xl border border-[#dce9e5] bg-white p-6 md:p-8">
              <div className="flex items-center gap-3">
                <ShieldCheck size={19} className="text-[#079f9d]" />
                <p className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-[#079f9d]">
                  OUR ROLE, CLEARLY DEFINED
                </p>
              </div>

              <p className="mt-5 text-xs leading-8 text-slate-500 md:text-sm">
                Samay Care is not a hospital, clinic, doctor marketplace,
                telemedicine provider, pharmacy, diagnostic laboratory
                or nursing agency. It is the healthcare convenience
                and coordination layer around the hospital journey.
                Medical advice, diagnosis, treatment and clinical care
                remain with qualified healthcare professionals.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[#e5ece9] pt-8">
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                  COMPANY
                </p>
                <p className="mt-2 text-base font-semibold text-[#082747]">
                  Samay Invotech Private Limited
                </p>
              </div>

              <Link
                href="/faq"
                className="group inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#082747] transition-colors hover:text-[#079f9d]"
              >
                Read our FAQs
                <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL BRAND STATEMENT */}
      <section className="relative isolate overflow-hidden bg-[#061f35] px-6 py-24 text-white md:px-12 md:py-32 lg:px-20">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-[#079f9d]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-[950px] text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#78d1c5]/30 bg-white/[0.04] text-[#78d1c5]">
            <HeartHandshake size={26} strokeWidth={1.4} />
          </div>

          <p className="mt-9 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#78d1c5]">
            THE SAMAY CARE PHILOSOPHY
          </p>

          <h2 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-[-0.06em] text-white md:text-6xl">
            Because every hospital journey deserves thoughtful support.
          </h2>

          <p className="mx-auto mt-7 max-w-[570px] text-[13px] leading-8 text-white/55">
            Discover a more convenient way to navigate the practical
            side of healthcare with Samay Care.
          </p>

          <Link
            href="https://care.samaycare.com"
            className="group mt-10 inline-flex min-h-[58px] items-center gap-6 rounded-full bg-[#079f9d] px-8 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#082747]"
          >
            Explore Samay Care
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>
      </section>

      <CTA />
    </main>
  );
}
