
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  MapPin,
  ClipboardCheck,
  Stethoscope,
  FlaskConical,
  Pill,
  FileText,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  ShieldCheck,
  Users,
  Navigation,
  MoveRight,
  Plus,
} from "lucide-react";

export const metadata: Metadata = {
  title: "OPD Assistance in Delhi NCR | Samay Care",
  description:
    "Make your hospital OPD visit more convenient with Samay Care. A trained, verified CareBuddy helps coordinate appointments, registration, hospital navigation, diagnostics, reports and follow-up tasks.",
  keywords: [
    "OPD Assistance Delhi NCR",
    "Hospital OPD Assistance",
    "OPD Patient Support",
    "CareBuddy",
    "Hospital Companion Delhi NCR",
    "Hospital Registration Assistance",
  ],
  alternates: {
    canonical: "/opd-assistance",
  },
  openGraph: {
    title: "OPD Assistance | Your OPD Journey, Simplified",
    description:
      "From booking the appointment to collecting reports and planning the next step, your CareBuddy helps you navigate the journey.",
    url: "https://samaycare.com/opd-assistance",
    type: "website",
  },
};

const bookingUrl = "https://care.samaycare.com";

const journey = [
  {
    number: "01",
    title: "Book",
    description:
      "Schedule your appointment and request a CareBuddy.",
    icon: CalendarCheck,
    assistance: false,
  },
  {
    number: "02",
    title: "Arrive",
    description:
      "Meet your CareBuddy at the hospital or arrive together from home.",
    icon: MapPin,
    assistance: true,
  },
  {
    number: "03",
    title: "Register",
    description:
      "Complete registration, tokens and the initial hospital formalities.",
    icon: ClipboardCheck,
    assistance: true,
  },
  {
    number: "04",
    title: "Consult",
    description:
      "Reach the right department and complete your consultation.",
    icon: Stethoscope,
    assistance: false,
  },
  {
    number: "05",
    title: "Diagnostics",
    description:
      "Navigate tests, diagnostic departments and the next steps.",
    icon: FlaskConical,
    assistance: true,
  },
  {
    number: "06",
    title: "Pharmacy",
    description:
      "Coordinate medicines and pharmacy-related tasks.",
    icon: Pill,
    assistance: false,
  },
  {
    number: "07",
    title: "Reports",
    description:
      "Collect reports and keep the family informed.",
    icon: FileText,
    assistance: true,
  },
  {
    number: "08",
    title: "Follow-up",
    description:
      "Keep track of the next visit and follow-up requirements.",
    icon: CalendarClock,
    assistance: false,
  },
];

const assistance = [
  {
    number: "01",
    icon: CalendarCheck,
    title: "Appointment coordination",
    description:
      "Plan your OPD visit and request a CareBuddy to help make the hospital journey more organised.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Registration & tokens",
    description:
      "Get practical assistance with registration, tokens and initial hospital formalities.",
  },
  {
    number: "03",
    icon: Navigation,
    title: "Hospital navigation",
    description:
      "Find your way around hospital counters, departments and diagnostic areas.",
  },
  {
    number: "04",
    icon: FlaskConical,
    title: "Diagnostic coordination",
    description:
      "Navigate diagnostic departments and coordinate the practical steps around tests.",
  },
  {
    number: "05",
    icon: Pill,
    title: "Pharmacy-related tasks",
    description:
      "Coordinate practical pharmacy-related tasks as part of your hospital visit.",
  },
  {
    number: "06",
    icon: FileText,
    title: "Reports & next steps",
    description:
      "Coordinate report collection and keep the family informed about the next steps.",
  },
];

const faqs = [
  {
    question: "What is OPD Assistance by Samay Care?",
    answer:
      "OPD Assistance helps patients and families navigate the practical, non-clinical parts of an outpatient hospital visit. A CareBuddy can help with the hospital journey, including arrival, registration, navigation, diagnostic coordination, reports and related tasks.",
  },
  {
    question: "What does a CareBuddy do during an OPD visit?",
    answer:
      "A CareBuddy provides practical, non-clinical assistance around the hospital visit. Depending on the booking and service requirements, this may include helping with registration and tokens, navigating hospital departments, coordinating diagnostic-related tasks, helping with report collection and keeping the family informed.",
  },
  {
    question: "Can a CareBuddy accompany me from home?",
    answer:
      "Depending on the booking and service arrangement, a CareBuddy may meet you at the hospital or accompany you from home. Please confirm the arrangement when booking.",
  },
  {
    question: "Does a CareBuddy provide medical advice?",
    answer:
      "No. CareBuddies provide non-clinical assistance only. They do not diagnose, prescribe medicines, interpret reports or make medical decisions. These responsibilities remain with qualified healthcare professionals.",
  },
  {
    question: "Can a CareBuddy help with diagnostics and reports?",
    answer:
      "A CareBuddy can help coordinate practical aspects of navigating diagnostic departments and report collection, where permitted by the hospital and the patient's consent. Medical tests, results and interpretation remain the responsibility of the hospital and its healthcare professionals.",
  },
  {
    question: "Can a CareBuddy help with pharmacy-related tasks?",
    answer:
      "A CareBuddy may help coordinate pharmacy-related tasks as part of the hospital journey. Medicines must be prescribed by an authorised healthcare professional, and dispensing remains the responsibility of the pharmacy.",
  },
  {
    question: "Which locations are currently covered?",
    answer:
      "Samay Care is currently serving Delhi NCR, including Delhi, Gurugram, Noida and Faridabad. Other locations are not live yet.",
  },
  {
    question: "How do I book OPD Assistance?",
    answer:
      "You can start your booking through the Samay Care booking portal. Select the available service and provide the required appointment and assistance details.",
  },
];

export default function OPDAssistancePage() {
  return (
    <main className="overflow-hidden bg-[#f8faf8] text-[#203244]">

      {/* HERO */}
      <section className="relative bg-[#082747] text-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-52 h-[650px] w-[650px] rounded-full border border-white/[0.07]" />
          <div className="absolute -right-16 -top-28 h-[420px] w-[420px] rounded-full border border-white/[0.07]" />
          <div className="absolute -bottom-48 -left-40 h-[450px] w-[450px] rounded-full bg-[#079f9d]/10 blur-3xl" />
          <div className="absolute right-[18%] top-20 h-64 w-64 rounded-full bg-[#079f9d]/10 blur-[100px]" />
        </div>

        <div className="relative mx-auto grid max-w-[1480px] items-center gap-16 px-6 py-20 md:px-12 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:px-20 lg:py-32">

          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#079f9d]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#72d0c6]">
                OPD ASSISTANCE · SAMAY CARE
              </span>
            </div>

            <h1 className="max-w-3xl text-[43px] font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl md:text-6xl lg:text-[70px]">
              Your OPD journey.
              <span className="mt-2 block text-[#72d0c6]">
                Simplified.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/65 md:text-lg">
              From booking the appointment to collecting reports and
              planning the next step, your CareBuddy helps you navigate
              the journey.
            </p>

            <p className="mt-6 text-sm font-semibold text-white">
              You focus on your health. Your CareBuddy helps with the rest.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href={bookingUrl}
                className="group inline-flex min-h-[58px] items-center justify-center gap-4 bg-[#079f9d] px-8 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#082747]"
              >
                Book OPD Assistance
                <ArrowUpRight size={17} />
              </Link>

              <Link
                href="/carebuddy"
                className="inline-flex min-h-[58px] items-center justify-center gap-4 border border-white/25 px-8 text-xs font-bold text-white transition-all duration-300 hover:border-[#72d0c6] hover:text-[#72d0c6]"
              >
                Meet Your CareBuddy
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-7">
              <div className="flex items-center gap-3">
                <ShieldCheck size={19} className="text-[#72d0c6]" />
                <span className="text-xs text-white/70">
                  Trained & verified CareBuddies
                </span>
              </div>
              <div className="flex items-center gap-3">
                <HeartHandshake size={19} className="text-[#72d0c6]" />
                <span className="text-xs text-white/70">
                  Non-clinical assistance
                </span>
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="absolute -inset-5 border border-white/10" />

            <div className="relative overflow-hidden bg-[#eaf5f3] p-5 text-[#082747] sm:p-8">
              <div className="flex items-center justify-between border-b border-[#d4e5df] pb-5">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#078d89]">
                    THE OPD EXPERIENCE
                  </p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                    One journey. Better organised.
                  </h2>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#079f9d]">
                  <HeartHandshake size={22} />
                </div>
              </div>

              <div className="mt-7 space-y-3">
                {[
                  {
                    icon: CalendarCheck,
                    title: "Appointment",
                    subtitle: "Plan your hospital visit",
                    state: "01",
                  },
                  {
                    icon: ClipboardCheck,
                    title: "Registration",
                    subtitle: "Tokens and initial formalities",
                    state: "02",
                  },
                  {
                    icon: Navigation,
                    title: "Hospital navigation",
                    subtitle: "Find the right department",
                    state: "03",
                  },
                  {
                    icon: FileText,
                    title: "Reports & follow-up",
                    subtitle: "Coordinate the next steps",
                    state: "04",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.state}
                      className="flex items-center gap-4 border border-[#dceae5] bg-white p-4 transition-all duration-300 hover:border-[#079f9d]/50 hover:shadow-md"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#eaf5f3] text-[#078d89]">
                        <Icon size={21} strokeWidth={1.7} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-[#082747]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-[#71808d]">
                          {item.subtitle}
                        </p>
                      </div>

                      <span className="text-[10px] font-bold tracking-widest text-[#079f9d]">
                        {item.state}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#d4e5df] pt-5">
                <div>
                  <p className="text-xs font-bold text-[#082747]">
                    Supported by a CareBuddy
                  </p>
                  <p className="mt-1 text-[10px] text-[#71808d]">
                    Practical help throughout your visit
                  </p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#079f9d] text-white">
                  <Check size={18} />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-4 hidden items-center gap-3 border border-white/10 bg-[#10395a] px-5 py-4 shadow-2xl sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#079f9d]">
                <Users size={18} />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">
                  Human assistance
                </p>
                <p className="mt-1 text-[10px] text-white/55">
                  When the journey matters
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-5 px-6 py-5 md:px-12 lg:px-20">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
              CURRENTLY SERVING DELHI NCR
            </p>
            <div className="flex flex-wrap gap-x-7 gap-y-2 text-xs font-medium text-white/75">
              <span>Delhi</span>
              <span>Gurugram</span>
              <span>Noida</span>
              <span>Faridabad</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1350px] items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#079f9d]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#078d89]">
                A MORE CONVENIENT OPD EXPERIENCE
              </p>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.13] tracking-[-0.05em] text-[#082747] md:text-5xl">
              A hospital visit involves more than just an appointment.
            </h2>

            <p className="mt-8 text-sm leading-8 text-[#71808d] md:text-base">
              An OPD visit can involve multiple steps — appointment
              coordination, registration, tokens, finding the right
              department, diagnostic coordination, pharmacy-related
              tasks and report collection.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#71808d] md:text-base">
              Samay Care helps make these practical parts of the journey
              easier to navigate with the support of a trained, verified
              CareBuddy.
            </p>

            <div className="mt-9 flex items-start gap-4 border-l-2 border-[#079f9d] py-2 pl-5">
              <HeartHandshake
                size={23}
                className="mt-1 shrink-0 text-[#079f9d]"
              />
              <p className="text-base font-semibold leading-7 text-[#082747]">
                One journey. One CareBuddy. Less hassle.
              </p>
            </div>
          </div>

          <div className="relative bg-[#eaf5f3] p-7 sm:p-10 md:p-12">
            <div className="absolute right-0 top-0 h-28 w-28 border-b border-l border-[#079f9d]/15" />

            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#078d89]">
              THE DIFFERENCE IS IN THE DETAILS
            </p>

            <div className="mt-9 space-y-7">
              {[
                {
                  number: "01",
                  title: "A more organised visit",
                  text: "Practical help across the different steps of your hospital journey.",
                },
                {
                  number: "02",
                  title: "A person by your side",
                  text: "A CareBuddy to help you navigate the practical aspects of the visit.",
                },
                {
                  number: "03",
                  title: "Less coordination pressure",
                  text: "Support with everyday hospital-related tasks and coordination.",
                },
              ].map((item) => (
                <div
                  key={item.number}
                  className="flex gap-5 border-b border-[#cfe2dc] pb-7 last:border-0 last:pb-0"
                >
                  <span className="pt-1 text-xs font-bold tracking-widest text-[#079f9d]">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#082747]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#71808d]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT CAREBUDDY HELPS WITH */}
      <section className="bg-[#f3f8f6] px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1350px]">
          <div className="mb-14 grid gap-7 md:grid-cols-[1fr_0.7fr] md:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-[#079f9d]" />
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#078d89]">
                  HOW YOUR CAREBUDDY HELPS
                </p>
              </div>

              <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.05em] text-[#082747] md:text-5xl">
                Thoughtful assistance through the practical details.
              </h2>
            </div>

            <p className="text-sm leading-8 text-[#71808d] md:pb-2">
              From the first hospital counter to the collection of reports,
              your CareBuddy helps coordinate the non-clinical parts of
              your visit.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {assistance.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group relative overflow-hidden border border-[#e2ece7] bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-[#079f9d]/40 hover:shadow-[0_18px_50px_rgba(8,39,71,0.07)] md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center bg-[#eaf5f3] text-[#078d89] transition-all duration-300 group-hover:bg-[#079f9d] group-hover:text-white">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-[#c2d5ce]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-lg font-semibold text-[#082747]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#71808d]">
                    {item.description}
                  </p>

                  <div className="mt-7 h-px w-10 bg-[#079f9d] transition-all duration-500 group-hover:w-20" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* OPD JOURNEY */}
      <section className="overflow-hidden bg-[#082747] px-6 py-24 text-white md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-7 flex items-center justify-center gap-3">
              <span className="h-px w-9 bg-[#72d0c6]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#72d0c6]">
                FROM APPOINTMENT TO FOLLOW-UP
              </p>
              <span className="h-px w-9 bg-[#72d0c6]" />
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] md:text-5xl">
              One journey.
              <span className="block text-[#72d0c6]">
                Supported at every step.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-white/55 md:text-base">
              Your OPD visit has several moving parts. Here&apos;s how the
              journey comes together.
            </p>
          </div>

          {/* Desktop timeline */}
          <div className="relative mt-20 hidden lg:block">
            <div className="absolute left-[6%] right-[6%] top-[20px] h-px bg-white/20" />

            <div className="grid grid-cols-8 gap-4">
              {journey.map((step) => {
                const Icon = step.icon;

                return (
                  <div key={step.number} className="relative text-center">
                    <div className="relative z-10 mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#72d0c6]/40 bg-[#079f9d] text-xs font-bold text-white shadow-[0_0_0_7px_#082747]">
                      {Number(step.number)}
                    </div>

                    <div className="mx-auto mt-7 flex h-[70px] w-[70px] items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#72d0c6]">
                      <Icon size={27} strokeWidth={1.6} />
                    </div>

                    <h3 className="mt-5 text-sm font-semibold text-white">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-white/50">
                      {step.description}
                    </p>

                    {step.assistance && (
                      <span className="mt-4 inline-flex border border-[#72d0c6]/20 bg-[#079f9d]/15 px-2.5 py-1.5 text-[9px] font-semibold text-[#72d0c6]">
                        CareBuddy assists
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile timeline */}
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:hidden">
            {journey.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="flex gap-4 border border-white/10 bg-white/[0.04] p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#079f9d]/15 text-[#72d0c6]">
                    <Icon size={22} />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#72d0c6]">
                        {step.number}
                      </span>
                      <h3 className="text-sm font-semibold text-white">
                        {step.title}
                      </h3>
                    </div>

                    <p className="mt-2 text-xs leading-6 text-white/55">
                      {step.description}
                    </p>

                    {step.assistance && (
                      <p className="mt-2 text-[10px] font-semibold text-[#72d0c6]">
                        CareBuddy assists
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-20 max-w-2xl border-t border-white/15 pt-12 text-center">
            <h3 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
              One journey. One CareBuddy. Less hassle.
            </h3>
            <p className="mt-5 text-sm leading-7 text-white/55">
              Your CareBuddy helps coordinate the non-clinical parts of
              the journey so you can focus on what matters.
            </p>
            <p className="mt-4 text-sm font-semibold text-[#72d0c6]">
              You focus on what matters. We help with the journey.
            </p>
          </div>
        </div>
      </section>

      {/* INCLUDED / NOT INCLUDED */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1350px]">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-9 bg-[#079f9d]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#078d89]">
                CLEAR EXPECTATIONS
              </p>
              <span className="h-px w-9 bg-[#079f9d]" />
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] text-[#082747] md:text-5xl">
              Know what your CareBuddy helps with.
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#71808d]">
              Clear service boundaries make the experience more
              transparent for patients and families.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="border border-[#dcebe5] bg-[#f5faf8] p-8 md:p-11">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center bg-[#079f9d] text-white">
                  <CheckCircle2 size={22} />
                </div>
                <h3 className="text-xl font-semibold text-[#082747]">
                  What we help with
                </h3>
              </div>

              <ul className="mt-9 space-y-5">
                {[
                  "Appointment-related coordination.",
                  "Registration and token assistance.",
                  "Hospital navigation and department guidance.",
                  "Practical coordination around diagnostics.",
                  "Pharmacy-related tasks.",
                  "Report collection and family updates.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      size={17}
                      className="mt-1 shrink-0 text-[#079f9d]"
                    />
                    <span className="text-sm leading-7 text-[#526676]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#e4e9eb] bg-[#f8fafb] p-8 md:p-11">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center bg-[#082747] text-white">
                  <ShieldCheck size={22} />
                </div>
                <h3 className="text-xl font-semibold text-[#082747]">
                  What we do not provide
                </h3>
              </div>

              <ul className="mt-9 space-y-5">
                {[
                  "Diagnosis or medical advice.",
                  "Clinical care or nursing services.",
                  "Prescribing or administering medicines.",
                  "Interpreting medical reports or test results.",
                  "Making treatment or medical decisions.",
                  "Emergency medical response.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-[#082747]/10 text-[#082747]">
                      <Plus size={12} />
                    </span>
                    <span className="text-sm leading-7 text-[#526676]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-7 text-[#8a98a1]">
            CareBuddies provide non-clinical assistance only. Medical
            decisions, treatment and clinical responsibilities remain
            with qualified healthcare professionals.
          </p>
        </div>
      </section>

      {/* WHY SAMAY CARE */}
      <section className="bg-[#eaf5f3] px-6 py-24 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto max-w-[1350px]">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-24">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-[#079f9d]" />
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#078d89]">
                  WHY SAMAY CARE
                </p>
              </div>

              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] text-[#082747] md:text-5xl">
                Technology helps organise. People make the difference.
              </h2>

              <p className="mt-7 text-sm leading-8 text-[#71808d] md:text-base">
                Healthcare journeys involve people, places and many
                practical details. Samay Care brings coordination and
                human assistance together to make these journeys easier
                to navigate.
              </p>

              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-[#078d7e] transition-colors hover:text-[#082747]"
              >
                Discover Samay Care
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="grid gap-px bg-[#cfe2dc] sm:grid-cols-2">
              {[
                {
                  icon: Users,
                  title: "Human assistance",
                  text: "A real person to help with practical aspects of the hospital visit.",
                },
                {
                  icon: ClipboardCheck,
                  title: "Structured support",
                  text: "A more organised way to navigate the different parts of the journey.",
                },
                {
                  icon: HeartHandshake,
                  title: "Family convenience",
                  text: "Practical assistance that helps reduce coordination pressure.",
                },
                {
                  icon: ShieldCheck,
                  title: "Clear boundaries",
                  text: "Non-clinical by design. Medical decisions remain with hospital professionals.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="bg-white p-7 md:p-9"
                  >
                    <Icon size={25} className="text-[#079f9d]" />
                    <h3 className="mt-6 text-base font-semibold text-[#082747]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#71808d]">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING PROCESS */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1350px]">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-9 bg-[#079f9d]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#078d89]">
                GETTING STARTED
              </p>
              <span className="h-px w-9 bg-[#079f9d]" />
            </div>

            <h2 className="text-4xl font-semibold tracking-[-0.05em] text-[#082747] md:text-5xl">
              A simpler way to get started.
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#71808d]">
              Start your booking online and share the details of the
              assistance you need.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Visit the booking portal",
                text: "Open the Samay Care booking portal to explore the available assistance.",
                icon: CalendarCheck,
              },
              {
                number: "02",
                title: "Share your requirements",
                text: "Provide your appointment and assistance details during booking.",
                icon: ClipboardCheck,
              },
              {
                number: "03",
                title: "Coordinate your visit",
                text: "Your CareBuddy helps with the agreed non-clinical tasks around the hospital journey.",
                icon: HeartHandshake,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="relative border-t border-[#dce9e3] pt-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold tracking-widest text-[#079f9d]">
                      {item.number}
                    </span>
                    <Icon size={23} className="text-[#079f9d]" />
                  </div>

                  <h3 className="mt-7 text-lg font-semibold text-[#082747]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#71808d]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <Link
              href={bookingUrl}
              className="group inline-flex min-h-[56px] items-center justify-center gap-4 bg-[#079f9d] px-8 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#082747]"
            >
              Start Your Booking
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="bg-[#f3f8f6] px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1350px] flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#078d89]">
              CURRENT SERVICE AVAILABILITY
            </p>

            <h2 className="text-3xl font-semibold tracking-[-0.045em] text-[#082747] md:text-4xl">
              OPD Assistance across Delhi NCR.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#71808d]">
              Samay Care is currently live across Delhi, Gurugram, Noida
              and Faridabad. Other locations are coming soon.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {["Delhi", "Gurugram", "Noida", "Faridabad"].map((city) => (
              <div
                key={city}
                className="flex min-w-[115px] flex-col items-center border border-[#dce9e3] bg-white px-5 py-6"
              >
                <MapPin size={19} className="text-[#079f9d]" />
                <span className="mt-3 text-xs font-semibold text-[#082747]">
                  {city}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#079f9d]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#078d89]">
                QUESTIONS & ANSWERS
              </p>
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] text-[#082747] md:text-5xl">
              Everything you need to know.
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#71808d]">
              A little more clarity about OPD Assistance, CareBuddies
              and how Samay Care helps coordinate your hospital journey.
            </p>

            <div className="mt-9 border border-[#dce9e3] bg-[#f3f8f6] p-6">
              <p className="text-sm font-semibold text-[#082747]">
                Still have questions?
              </p>
              <p className="mt-2 text-xs leading-6 text-[#71808d]">
                Our team can help you understand the service.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.12em] text-[#078d7e]"
              >
                Talk to us
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="border-t border-[#e2eae6]">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group border-b border-[#e2eae6]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-left marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start gap-4">
                    <span className="mt-0.5 text-[10px] font-bold tracking-widest text-[#079f9d]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-semibold leading-6 text-[#082747] md:text-base">
                      {faq.question}
                    </span>
                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#dce9e3] text-[#079f9d] transition-all duration-300 group-open:rotate-45 group-open:border-[#079f9d] group-open:bg-[#079f9d] group-open:text-white">
                    <Plus size={17} />
                  </span>
                </summary>

                <div className="max-w-2xl pb-7 pl-8 text-sm leading-7 text-[#71808d]">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#082747] px-6 py-24 text-white md:px-12 md:py-32 lg:px-20">
        <div className="absolute -right-36 -top-44 h-[500px] w-[500px] rounded-full border border-white/[0.07]" />
        <div className="absolute -right-10 -top-20 h-[300px] w-[300px] rounded-full border border-white/[0.07]" />
        <div className="absolute -bottom-52 -left-28 h-[400px] w-[400px] rounded-full bg-[#079f9d]/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[#72d0c6]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#72d0c6]">
              YOUR HEALTHCARE JOURNEY
            </p>
            <span className="h-px w-9 bg-[#72d0c6]" />
          </div>

          <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.05em] md:text-6xl">
            You focus on your health.
            <span className="mt-3 block text-[#72d0c6]">
              We&apos;ll help with the journey.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-white/60 md:text-base">
            Make your next OPD visit more organised with practical,
            non-clinical assistance from Samay Care.
          </p>

          <div className="mt-11 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href={bookingUrl}
              className="group inline-flex min-h-[58px] items-center justify-center gap-4 bg-[#079f9d] px-9 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#082747]"
            >
              Book OPD Assistance
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-[58px] items-center justify-center gap-4 border border-white/25 px-9 text-xs font-bold text-white transition-all duration-300 hover:border-[#72d0c6] hover:text-[#72d0c6]"
            >
              Talk to our team
              <ArrowRight size={16} />
            </Link>
          </div>

          <p className="mt-10 text-[10px] font-medium uppercase tracking-[0.2em] text-white/35">
            SAMAY CARE · MAKING HEALTHCARE CONVENIENT
          </p>
        </div>
      </section>
    </main>
  );
}
