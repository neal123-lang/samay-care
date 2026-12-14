
import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  HeartHandshake,
  Users,
  ShieldCheck,
  Compass,
  Check,
  MoveUpRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Why Samay Care | Patient-Focused Hospital Assistance",
  description:
    "Discover how Samay Care makes the hospital journey easier with trained, verified CareBuddies and non-clinical patient assistance in Delhi NCR.",
  keywords: [
    "Why Samay Care",
    "Hospital Assistance Delhi NCR",
    "Patient Assistance",
    "CareBuddy",
    "Healthcare Coordination",
    "Non-Clinical Hospital Assistance",
  ],
  alternates: {
    canonical: "/why-samay-care",
  },
  openGraph: {
    title: "Why Samay Care | Making Healthcare Convenient",
    description:
      "Healthcare is personal. Discover a more thoughtful way to navigate the journey around hospital visits with Samay Care.",
    url: "https://samaycare.com/why-samay-care",
    type: "website",
  },
};

const principles = [
  {
    number: "01",
    icon: Clock3,
    title: "Time matters",
    description:
      "Less time trying to work out where to go next. More clarity around the practical steps that make up a hospital journey.",
    detail: "MAKE EVERY STEP COUNT",
  },
  {
    number: "02",
    icon: HeartHandshake,
    title: "Human assistance",
    description:
      "A real CareBuddy can be physically present when being there matters, helping with the practical details around a hospital visit.",
    detail: "A PERSON BESIDE YOU",
  },
  {
    number: "03",
    icon: Users,
    title: "Family connection",
    description:
      "Relevant journey updates help family members stay involved, subject to patient consent and available features.",
    detail: "KEEPING FAMILIES CONNECTED",
  },
];

const values = [
  {
    number: "01",
    title: "People before processes",
    description:
      "Healthcare journeys involve people, emotions and important moments. Our approach begins with understanding the person behind every journey.",
  },
  {
    number: "02",
    title: "Clarity in the little things",
    description:
      "From finding the right department to navigating practical formalities, we focus on making the surrounding steps easier to manage.",
  },
  {
    number: "03",
    title: "Support with clear boundaries",
    description:
      "Our CareBuddies focus on non-clinical assistance. Medical decisions and clinical responsibilities remain with qualified healthcare professionals.",
  },
];

export default function Page() {
  return (
    <main className="overflow-hidden bg-[#f8faf8] text-samay-ink">

      
{/* HERO */}
<section className="relative isolate overflow-hidden bg-[#f8faf8] text-[#082747]">
  {/* Background decoration */}
  <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <div className="absolute -right-40 -top-48 h-[600px] w-[600px] rounded-full bg-[#eaf5f3] blur-3xl" />
    <div className="absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-white blur-3xl" />
    <div className="absolute right-[30%] top-20 h-48 w-48 rounded-full bg-[#079f9d]/[0.06] blur-[90px]" />
  </div>

  <div className="relative mx-auto grid max-w-[1480px] items-center gap-16 px-6 py-20 md:px-12 md:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-16 lg:py-16">

    {/* LEFT CONTENT */}
    <div>
      <div className="mb-8 flex items-center gap-3">
        <span className="h-px w-10 bg-[#079f9d]" />
        <span className="text-[10px] font-bold tracking-[0.3em] text-[#079f9d]">
          WHY SAMAY CARE
        </span>
      </div>

      <h1 className="max-w-4xl text-[42px] font-semibold leading-[1.12] tracking-[-0.055em] sm:text-5xl md:text-6xl lg:text-[68px]">
        Healthcare is personal.
        <span className="mt-2 block text-[#079f9d]">
          The journey around it should feel that way too.
        </span>
      </h1>

      <p className="mt-8 max-w-2xl text-base leading-8 text-[#71808d] md:text-lg md:leading-9">
        We believe patients and families deserve practical
        support through the steps that surround a hospital
        visit. Samay Care brings human assistance and thoughtful
        coordination together.
      </p>

      {/* CTA BUTTONS */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/how-it-works"
          className="group inline-flex min-h-[58px] items-center justify-center gap-4 rounded-full bg-[#079f9d] px-8 text-xs font-bold text-white shadow-lg shadow-[#079f9d]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#082747]"
        >
          Discover How It Works
          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>

        <Link
          href="/carebuddy"
          className="inline-flex min-h-[58px] items-center justify-center gap-4 rounded-full border border-[#082747]/15 bg-white px-8 text-xs font-bold text-[#082747] transition-all duration-300 hover:-translate-y-1 hover:border-[#079f9d] hover:text-[#079f9d]"
        >
          Meet Your CareBuddy
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* TRUST POINTS */}
      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-[#082747]/10 pt-7">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf5f3] text-[#079f9d]">
            <ShieldCheck size={18} />
          </div>
          <span className="text-xs font-medium text-[#526474]">
            Trained & verified CareBuddies
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf5f3] text-[#079f9d]">
            <HeartHandshake size={18} />
          </div>
          <span className="text-xs font-medium text-[#526474]">
            Human, non-clinical assistance
          </span>
        </div>
      </div>
    </div>

    {/* RIGHT VISUAL */}
    <div className="relative mx-auto w-full max-w-[490px] lg:ml-auto">
      <div className="absolute -inset-4 rounded-[2rem] border border-[#079f9d]/10" />

      <div className="relative overflow-hidden rounded-[1.5rem] border border-[#082747]/[0.06] bg-white p-6 shadow-[0_25px_80px_rgba(8,39,71,0.08)] sm:p-9">

        {/* Card header */}
        <div className="flex items-center justify-between border-b border-[#082747]/10 pb-6">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#079f9d]">
              THE SAMAY CARE APPROACH
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#082747]">
              Care beyond the visit.
            </h2>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf5f3] text-[#079f9d]">
            <HeartHandshake size={23} />
          </div>
        </div>

        {/* Approach points */}
        <div className="mt-8 space-y-3">
          {[
            {
              icon: Clock3,
              title: "Time",
              text: "Making practical steps easier to navigate.",
            },
            {
              icon: HeartHandshake,
              title: "Human presence",
              text: "A CareBuddy when physical assistance matters.",
            },
            {
              icon: Users,
              title: "Connection",
              text: "Helping families stay involved.",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group flex items-center gap-4 rounded-xl border border-[#082747]/[0.07] bg-[#f8faf8] p-5 transition-all duration-300 hover:border-[#079f9d]/30 hover:bg-[#eaf5f3]/60"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#079f9d] shadow-sm transition-colors group-hover:bg-[#079f9d] group-hover:text-white">
                  <Icon size={22} strokeWidth={1.7} />
                </div>

                <div className="flex-1">
                  <h3 className="text-sm font-bold text-[#082747]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#71808d]">
                    {item.text}
                  </p>
                </div>

                <span className="text-[10px] font-bold tracking-widest text-[#079f9d]">
                  0{index + 1}
                </span>
              </div>
            );
          })}
        </div>

        {/* Card footer */}
        <div className="mt-7 flex items-center justify-between border-t border-[#082747]/10 pt-6">
          <div>
            <p className="text-xs font-bold text-[#082747]">
              Thoughtful support.
            </p>
            <p className="mt-1 text-[10px] text-[#71808d]">
              Every step of the way.
            </p>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#079f9d] text-white">
            <Check size={18} />
          </div>
        </div>
      </div>

      {/* Floating label */}
      <div className="absolute -bottom-7 -left-5 hidden items-center gap-3 rounded-xl border border-[#082747]/5 bg-white px-5 py-4 shadow-xl shadow-[#082747]/10 sm:flex">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf5f3] text-[#079f9d]">
          <Compass size={20} />
        </div>
        <div>
          <p className="text-xs font-semibold text-[#082747]">
            A more guided journey
          </p>
          <p className="mt-1 text-[10px] text-[#71808d]">
            Human assistance, thoughtfully coordinated
          </p>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* INTRODUCTION */}
      <section className="bg-white px-6 py-24 md:px-14 md:py-16 lg:px-20">
        <div className="mx-auto grid max-w-[1480px] gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-24">

          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-samay-teal" />
              <p className="text-[10px] font-bold tracking-[0.25em] text-samay-teal">
                A DIFFERENT KIND OF SUPPORT
              </p>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.13] tracking-[-0.05em] text-samay-navy md:text-5xl">
              Not another medical provider.
              <span className="mt-2 block text-samay-teal">
                A more helpful healthcare journey.
              </span>
            </h2>

            <p className="mt-8 text-sm leading-8 text-slate-500 md:text-base">
              Samay Care sits alongside the hospital journey, helping
              with the practical coordination that can otherwise fall
              to patients and families.
            </p>

            <Link
              href="/services"
              className="group mt-9 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-samay-teal transition-colors hover:text-samay-navy"
            >
              Explore Our Services
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="relative bg-[#eaf5f3] p-8 md:p-12">
            <div className="absolute right-0 top-0 h-28 w-28 border-b border-l border-samay-teal/15" />

            <p className="text-[10px] font-bold tracking-[0.25em] text-samay-teal">
              OUR PURPOSE
            </p>

            <h3 className="mt-5 max-w-lg text-2xl font-semibold leading-snug tracking-tight text-samay-navy md:text-3xl">
              The hospital visit is only one part of the healthcare
              journey.
            </h3>

            <p className="mt-6 text-sm leading-8 text-slate-500">
              There are appointments to navigate, formalities to
              understand, departments to find and practical details
              to coordinate. We believe patients and families deserve
              support with these steps too.
            </p>

            <div className="mt-9 border-t border-samay-teal/15 pt-7">
              <p className="text-base font-semibold leading-7 text-samay-navy">
                You focus on what matters. We help with the journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THREE PRINCIPLES */}
      <section className="bg-[#f3f8f6] px-6 py-24 md:px-14 md:py-16 lg:px-20">
        <div className="mx-auto max-w-[1480px]">
          <SectionHeading
            eyebrow="WHAT MAKES US DIFFERENT"
            title="Thoughtful support, built around people."
            text="A more considered approach to the practical details that surround healthcare."
          />

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group relative overflow-hidden border border-[#e0ebe5] bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-samay-teal/40 hover:shadow-[0_22px_55px_rgba(8,39,71,0.07)] md:p-10"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center bg-[#eaf5f3] text-samay-teal transition-all duration-300 group-hover:bg-samay-teal group-hover:text-white">
                      <Icon size={25} strokeWidth={1.6} />
                    </div>

                    <span className="text-xs font-bold tracking-widest text-slate-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-10 text-2xl font-semibold tracking-tight text-samay-navy">
                    {item.title}
                  </h3>

                  <p className="mt-4 min-h-[112px] text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
                    <span className="text-[9px] font-bold tracking-[0.19em] text-samay-teal">
                      {item.detail}
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-samay-teal"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* HUMAN + COORDINATION */}
      <section className="bg-samay-navy px-6 py-24 text-white md:px-14 md:py-16 lg:px-20">
        <div className="mx-auto grid max-w-[1480px] gap-16 lg:grid-cols-2 lg:items-center lg:gap-24">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#72d0c6]" />
              <p className="text-[10px] font-bold tracking-[0.25em] text-[#72d0c6]">
                THE SAMAY CARE DIFFERENCE
              </p>
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] md:text-5xl">
              Technology can coordinate.
              <span className="mt-2 block text-[#72d0c6]">
                Human presence makes it personal.
              </span>
            </h2>

            <p className="mt-8 text-sm leading-8 text-white/60 md:text-base">
              Healthcare journeys involve more than information and
              appointments. Sometimes, what matters is having a real
              person there to help navigate the practical details.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/60 md:text-base">
              Samay Care brings thoughtful coordination together
              with human assistance through trained, verified
              CareBuddies.
            </p>

            <Link
              href="/carebuddy"
              className="group mt-9 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#72d0c6] transition-colors hover:text-white"
            >
              Get to Know Your CareBuddy
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid gap-px bg-white/10 sm:grid-cols-2">
            {[
              {
                icon: HeartHandshake,
                title: "Human presence",
                text: "A real CareBuddy can be physically present when being there matters.",
              },
              {
                icon: Clock3,
                title: "Thoughtful coordination",
                text: "Practical assistance through the steps around a hospital visit.",
              },
              {
                icon: Users,
                title: "Family connection",
                text: "Helping families stay involved through relevant updates, subject to consent and available features.",
              },
              {
                icon: ShieldCheck,
                title: "Clear boundaries",
                text: "Non-clinical support that complements, never replaces, healthcare professionals.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-[#103554] p-7 transition-colors duration-300 hover:bg-[#164465] md:p-9"
                >
                  <Icon size={26} className="text-[#72d0c6]" />

                  <h3 className="mt-7 text-base font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/55">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="bg-white px-6 py-24 md:px-14 md:py-16 lg:px-20">
        <div className="mx-auto max-w-[1480px]">
          <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-samay-teal" />
                <p className="text-[10px] font-bold tracking-[0.25em] text-samay-teal">
                  WHAT GUIDES US
                </p>
              </div>

              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] text-samay-navy md:text-5xl">
                Small details.
                <span className="block text-samay-teal">
                  A meaningful difference.
                </span>
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-8 text-slate-500 md:justify-self-end">
              Our approach is built around the belief that the
              experience surrounding healthcare deserves as much
              thought as the journey itself.
            </p>
          </div>

          <div className="mt-16 border-t border-slate-200">
            {values.map((item) => (
              <div
                key={item.number}
                className="group grid gap-5 border-b border-slate-200 py-9 transition-colors duration-300 hover:bg-[#f8faf8] md:grid-cols-[90px_0.8fr_1.2fr] md:items-center md:px-6"
              >
                <span className="text-xs font-bold tracking-widest text-samay-teal">
                  {item.number}
                </span>

                <h3 className="text-xl font-semibold tracking-tight text-samay-navy">
                  {item.title}
                </h3>

                <div className="flex items-center justify-between gap-5">
                  <p className="max-w-lg text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <MoveUpRight
                    size={19}
                    className="hidden shrink-0 text-slate-300 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-samay-teal md:block"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POSITIONING */}
      <section className="bg-[#eaf5f3] px-6 py-24 md:px-14 md:py-16 lg:px-20">
        <div className="mx-auto max-w-[1050px] text-center">
          <div className="mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-white text-samay-teal shadow-sm">
            <ShieldCheck size={25} />
          </div>

          <p className="text-[10px] font-bold tracking-[0.25em] text-samay-teal">
            OUR ROLE IN YOUR HEALTHCARE JOURNEY
          </p>

          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.04em] text-samay-navy md:text-5xl">
            Not a hospital. Not a medical provider.
            <span className="mt-2 block">
              A more supportive journey around healthcare.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-sm leading-8 text-slate-600 md:text-base">
            Samay Care is a healthcare convenience and coordination
            platform. Our CareBuddies provide trained, verified,
            non-clinical assistance with practical aspects of the
            hospital journey. Medical advice, diagnosis, treatment
            and clinical care remain with qualified healthcare
            professionals.
          </p>
        </div>
      </section>

      {/* CTA */}
      <CTA />

    </main>
  );
}
