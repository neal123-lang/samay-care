import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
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
  Plus,
  X,
} from "lucide-react";
import CTA from "@/components/CTA";

const bookingUrl = "https://care.samaycare.com";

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
    canonical: "/services/opd-assistance",
  },
  openGraph: {
    title: "OPD Assistance | Your OPD Journey, Simplified",
    description:
      "From booking the appointment to collecting reports and planning the next step, your CareBuddy helps you navigate the journey.",
    url: "https://samaycare.com/services/opd-assistance",
    type: "website",
  },
};

const journey = [
  {
    number: "01",
    title: "Book",
    description: "Schedule your appointment and request a CareBuddy.",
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
    description: "Reach the right department and complete your consultation.",
    icon: Stethoscope,
    assistance: false,
  },
  {
    number: "05",
    title: "Diagnostics",
    description: "Navigate tests, diagnostic departments and the next steps.",
    icon: FlaskConical,
    assistance: true,
  },
  {
    number: "06",
    title: "Pharmacy",
    description: "Coordinate medicines and pharmacy-related tasks.",
    icon: Pill,
    assistance: false,
  },
  {
    number: "07",
    title: "Reports",
    description: "Collect reports and keep the family informed.",
    icon: FileText,
    assistance: true,
  },
  {
    number: "08",
    title: "Follow-up",
    description: "Keep track of the next visit and follow-up requirements.",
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

const expectations = [
  "Appointment-related coordination.",
  "Registration and token assistance.",
  "Hospital navigation and department guidance.",
  "Practical coordination around diagnostics.",
  "Pharmacy-related tasks.",
  "Report collection and family updates.",
];

const boundaries = [
  "Diagnosis or medical advice.",
  "Clinical care or nursing services.",
  "Prescribing or administering medicines.",
  "Interpreting medical reports or test results.",
  "Making treatment or medical decisions.",
  "Emergency medical response.",
];

const reasons = [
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
];

const bookingSteps = [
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
];

function Eyebrow({
  children,
  light = false,
  centered = false,
}: {
  children: ReactNode;
  light?: boolean;
  centered?: boolean;
}) {
  return (
    <div
      className={`mb-6 flex items-center gap-3 ${centered ? "justify-center" : ""}`}
    >
      <span className={`h-px w-9 ${light ? "bg-[#72d0c6]" : "bg-[#079f9d]"}`} />
      <span
        className={`text-[10px] font-bold uppercase tracking-[0.26em] ${
          light ? "text-[#8ed8d1]" : "text-[#078d8b]"
        }`}
      >
        {children}
      </span>
      {centered && (
        <span
          className={`h-px w-9 ${light ? "bg-[#72d0c6]" : "bg-[#079f9d]"}`}
        />
      )}
    </div>
  );
}

export default function OPDAssistancePage() {
  return (
    <main className="overflow-hidden bg-[#f8faf8] text-[#203244]">
      {/* HERO */}

      {/* OPD ASSISTANCE HERO */}
      <section className="relative isolate overflow-hidden bg-[#f8faf8] text-[#082747]">
        {/* Background accents */}
        <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[600px] w-[600px] rounded-full border border-[#079f9d]/[0.09]" />
        <div className="pointer-events-none absolute right-0 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-[#eaf5f3] blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-40 left-[20%] -z-10 h-[400px] w-[400px] rounded-full bg-white blur-[100px]" />

        <div className="mx-auto grid min-h-[760px] max-w-[1480px] items-center gap-16 px-6 pb-20 pt-32 md:px-12 lg:min-h-[800px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-20 lg:pb-24 lg:pt-36">
          {/* LEFT CONTENT */}
          <div className="relative max-w-3xl">
            <Eyebrow>OPD Assistance · Samay Care</Eyebrow>

            <p className="mb-6 mt-6 text-[10px] font-bold uppercase tracking-[0.22em] text-[#079f9d] md:text-xs">
              A MORE CONSIDERED HOSPITAL EXPERIENCE
            </p>

            <h1 className="text-[clamp(3rem,6.7vw,5.3rem)] font-semibold leading-[1.02] tracking-[-0.065em] text-[#082747]">
              Your OPD journey.
              <span className="mt-2 block font-normal text-[#079f9d]">
                Thoughtfully supported.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#71808d] md:text-lg md:leading-9">
              From booking the appointment to collecting reports and planning
              the next step, your CareBuddy helps you navigate the practical
              parts of the journey.
            </p>

            <p className="mt-6 text-sm font-semibold leading-7 text-[#082747]">
              You focus on your health. Your CareBuddy helps with the rest.
            </p>

            {/* CTAs */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href={bookingUrl}
                className="group inline-flex min-h-[58px] items-center justify-center gap-7 rounded-xl bg-[#079f9d] px-8 text-[10px] font-bold uppercase tracking-[0.15em] text-white shadow-[0_8px_24px_rgba(7,159,157,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#078d89] hover:shadow-[0_12px_30px_rgba(7,159,157,0.22)]"
              >
                Book OPD Assistance
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/carebuddy"
                className="inline-flex min-h-[58px] items-center justify-center gap-5 rounded-xl border border-[#d9e6e2] bg-white px-8 text-[10px] font-bold uppercase tracking-[0.15em] text-[#082747] transition-all duration-300 hover:border-[#079f9d] hover:bg-[#f1f8f6]"
              >
                Meet your CareBuddy
                <ArrowRight size={16} className="text-[#079f9d]" />
              </Link>
            </div>

            {/* TRUST POINTS */}
            <div className="mt-12 grid max-w-xl gap-5 border-t border-[#dce8e4] pt-7 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eaf5f3]">
                  <ShieldCheck size={19} className="text-[#079f9d]" />
                </div>
                <span className="text-xs font-semibold leading-5 text-[#526474]">
                  Trained & verified CareBuddies
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eaf5f3]">
                  <HeartHandshake size={19} className="text-[#079f9d]" />
                </div>
                <span className="text-xs font-semibold leading-5 text-[#526474]">
                  Non-clinical assistance
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT EDITORIAL VISUAL */}
          <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto">
            {/* Decorative frame */}
            <div className="absolute -inset-3 rounded-[30px] border border-[#cfe5df]" />

            <div className="relative overflow-hidden rounded-[24px] border border-[#e0ece8] bg-white p-5 shadow-[0_25px_80px_rgba(8,39,71,0.09)] sm:p-8">
              {/* Visual header */}
              <div className="flex items-center justify-between border-b border-[#edf2ef] pb-6">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#079f9d]">
                    The OPD experience
                  </p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#082747] sm:text-2xl">
                    One journey. Better organised.
                  </h2>
                  <p className="mt-2 text-xs leading-5 text-[#87959e]">
                    Practical assistance through your hospital visit.
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eaf5f3] text-[#079f9d]">
                  <HeartHandshake size={23} strokeWidth={1.6} />
                </div>
              </div>

              {/* Journey steps */}
              <div className="relative mt-7 space-y-3">
                <div className="absolute bottom-8 left-[21px] top-8 w-px bg-[#d9ebe5]" />

                {[
                  {
                    icon: CalendarCheck,
                    title: "Appointment",
                    subtitle: "Plan your hospital visit",
                  },
                  {
                    icon: ClipboardCheck,
                    title: "Registration",
                    subtitle: "Tokens and initial formalities",
                  },
                  {
                    icon: Navigation,
                    title: "Hospital navigation",
                    subtitle: "Find the right department",
                  },
                  {
                    icon: FileText,
                    title: "Reports & follow-up",
                    subtitle: "Coordinate the next steps",
                  },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="group relative flex items-center gap-4 rounded-xl border border-[#e8efec] bg-[#fbfdfc] p-4 transition-all duration-300 hover:border-[#b9ded6] hover:bg-[#f4faf8] hover:shadow-[0_8px_25px_rgba(8,39,71,0.045)]"
                    >
                      <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#dcece6] bg-[#eaf5f3] text-[#079f9d] transition-colors group-hover:bg-[#dff1ec]">
                        <Icon size={21} strokeWidth={1.7} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-[#082747]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#87959e]">
                          {item.subtitle}
                        </p>
                      </div>

                      <span className="text-[10px] font-bold tracking-widest text-[#079f9d]/70">
                        0{index + 1}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Bottom card */}
              <div className="mt-6 flex items-center justify-between gap-4 rounded-xl bg-[#eaf5f3] p-4 sm:p-5">
                <div>
                  <p className="text-xs font-bold text-[#082747]">
                    Supported by a CareBuddy
                  </p>
                  <p className="mt-1 text-[10px] leading-5 text-[#71808d]">
                    Practical help throughout your visit
                  </p>
                </div>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#079f9d] text-white">
                  <Check size={19} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SERVICE AREA STRIP */}
        <div className="relative border-t border-[#e2ece8] bg-white/70">
          <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-5 px-6 py-6 md:px-12 lg:px-20">
            <div className="flex items-center gap-3">
              <MapPin size={16} className="text-[#079f9d]" />
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#71808d]">
                Currently serving Delhi NCR
              </p>
            </div>

            <div className="flex flex-wrap gap-x-7 gap-y-2 text-xs font-semibold text-[#526474]">
              <span>Delhi</span>
              <span>Gurugram</span>
              <span>Noida</span>
              <span>Faridabad</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white px-6 py-16 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto grid max-w-[1320px] items-center gap-16 lg:grid-cols-[1fr_0.95fr] lg:gap-24">
          <div>
            <Eyebrow>A more convenient OPD experience</Eyebrow>
            <h2 className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-6xl">
              A hospital visit involves more than just an appointment.
            </h2>

            <p className="mt-8 text-sm leading-8 text-[#71808d] md:text-base">
              An OPD visit can involve multiple steps — appointment
              coordination, registration, tokens, finding the right department,
              diagnostic coordination, pharmacy-related tasks and report
              collection.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#71808d] md:text-base">
              Samay Care helps make these practical parts of the journey easier
              to navigate with the support of a trained, verified CareBuddy.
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
              The difference is in the details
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
      <section className="bg-[#f3f8f6] px-6 py-16 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-14 grid gap-7 md:grid-cols-[1fr_0.7fr] md:items-end">
            <div>
              <Eyebrow>How your CareBuddy helps</Eyebrow>
              <h2 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-6xl">
                Thoughtful assistance through the practical details.
              </h2>
            </div>
            <p className="text-sm leading-8 text-[#71808d] md:pb-2 md:text-base">
              From the first hospital counter to the collection of reports, your
              CareBuddy helps coordinate the non-clinical parts of your visit.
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
      <section className="relative overflow-hidden bg-[#f8faf8] px-6 py-16 md:px-12 md:py-16 lg:px-20">
        {/* Background accents */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-[#079f9d]/[0.08]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#eaf5f3] blur-[100px]" />

        <div className="relative mx-auto max-w-[1320px]">
          {/* SECTION HEADING */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center">
              <Eyebrow centered>From appointment to follow-up</Eyebrow>
            </div>

            <h2 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-[-0.05em] text-[#082747] md:text-5xl lg:text-6xl">
              One journey.
              <span className="block font-normal text-[#079f9d]">
                Supported at every step.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#71808d] md:text-base">
              Your OPD visit has several moving parts. Here&apos;s how the
              journey comes together, with practical assistance along the way.
            </p>
          </div>

          {/* DESKTOP TIMELINE */}
          <div className="relative mt-20 hidden lg:block">
            {/* Timeline connector */}
            <div className="absolute left-[6%] right-[6%] top-[24px] h-px bg-[#d6e8e2]" />

            <div className="grid grid-cols-8 gap-4">
              {journey.map((step) => {
                const Icon = step.icon;

                return (
                  <div key={step.number} className="relative text-center">
                    {/* Step number */}
                    <div className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full border-[5px] border-[#f8faf8] bg-[#079f9d] text-xs font-bold text-white shadow-[0_0_0_1px_#b8ddd4]">
                      {Number(step.number)}
                    </div>

                    {/* Icon */}
                    <div className="mx-auto mt-7 flex h-[76px] w-[76px] items-center justify-center rounded-2xl border border-[#deece7] bg-white text-[#079f9d] shadow-[0_8px_25px_rgba(8,39,71,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#a8d8ce] hover:shadow-[0_12px_30px_rgba(8,39,71,0.08)]">
                      <Icon size={28} strokeWidth={1.6} />
                    </div>

                    {/* Content */}
                    <h3 className="mt-6 text-sm font-semibold leading-6 text-[#082747]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-[#82909a]">
                      {step.description}
                    </p>

                    {/* CareBuddy indicator */}
                    {step.assistance && (
                      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#e5f5ef] px-3 py-1.5 text-[9px] font-bold text-[#15965f]">
                        <Check size={11} strokeWidth={2.8} />
                        CareBuddy assists
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* MOBILE / TABLET TIMELINE */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:hidden">
            {journey.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="group rounded-2xl border border-[#e3ece8] bg-white p-6 shadow-[0_8px_28px_rgba(8,39,71,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b8ddd4] hover:shadow-[0_14px_35px_rgba(8,39,71,0.07)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf5f3] text-xs font-bold text-[#079f9d]">
                      {Number(step.number)}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf5f3] text-[#079f9d] transition-colors group-hover:bg-[#dff1ec]">
                      <Icon size={23} strokeWidth={1.7} />
                    </div>
                  </div>

                  <h3 className="mt-6 text-base font-semibold text-[#082747]">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-xs leading-7 text-[#71808d]">
                    {step.description}
                  </p>

                  {step.assistance && (
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#e5f5ef] px-3 py-2 text-[10px] font-bold text-[#15965f]">
                      <Check size={12} strokeWidth={2.8} />
                      CareBuddy assists
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* BOTTOM MESSAGE */}
          <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-[#dcebe6] bg-white px-6 py-9 text-center shadow-[0_10px_35px_rgba(8,39,71,0.035)] md:mt-20 md:px-12 md:py-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf5f3] text-[#079f9d]">
              <HeartHandshake size={24} strokeWidth={1.6} />
            </div>

            <h3 className="mt-6 text-2xl font-semibold tracking-[-0.035em] text-[#082747] md:text-3xl">
              One journey. One CareBuddy. Less hassle.
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#71808d]">
              Your CareBuddy helps coordinate the non-clinical parts of the
              journey so you can focus on what matters.
            </p>

            <p className="mt-5 text-sm font-semibold text-[#079f9d]">
              You focus on what matters. We help with the journey.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE BOUNDARIES */}
      <section className="bg-white px-6 py-16 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto max-w-[1320px]">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Eyebrow centered>Clear expectations</Eyebrow>
            <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-6xl">
              Know what your CareBuddy helps with.
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#71808d]">
              Clear service boundaries make the experience more transparent for
              patients and families.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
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
                {expectations.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check size={17} className="mt-1 shrink-0 text-[#079f9d]" />
                    <span className="text-sm leading-7 text-[#526676]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#e4e9eb] bg-[#f8fafb] p-8 md:p-11">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center bg-red-200 text-[#d40303]">
                  <X size={22} />
                </div>
                <h3 className="text-xl font-semibold text-[#082747]">
                  What we do not provide
                </h3>
              </div>
              <ul className="mt-9 space-y-5">
                {boundaries.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-red-200 text-[#f10404]">
                      <X size={12} />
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
            CareBuddies provide non-clinical assistance only. Medical decisions,
            treatment and clinical responsibilities remain with qualified
            healthcare professionals.
          </p>
        </div>
      </section>

      {/* WHY SAMAY CARE */}
      <section className="bg-[#eaf5f3] px-6 py-16 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-24">
            <div>
              <Eyebrow>Why Samay Care</Eyebrow>
              <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-6xl">
                Technology helps organise. People make the difference.
              </h2>
              <p className="mt-7 text-sm leading-8 text-[#71808d] md:text-base">
                Healthcare journeys involve people, places and many practical
                details. Samay Care brings coordination and human assistance
                together to make these journeys easier to navigate.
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
              {reasons.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="bg-white p-7 md:p-9">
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
      <section className="bg-white px-6 py-16 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto max-w-[1320px]">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow centered>Getting started</Eyebrow>
            <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-6xl">
              A simpler way to get started.
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#71808d]">
              Start your booking online and share the details of the assistance
              you need.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {bookingSteps.map((item) => {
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
              className="group inline-flex min-h-[56px] items-center justify-center gap-5 bg-[#079f9d] px-8 text-[10px] font-bold uppercase tracking-[0.17em] text-white transition-colors hover:bg-[#082747]"
            >
              Start your booking
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="bg-[#f3f8f6] px-6 py-20 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Current service availability</Eyebrow>
            <h2 className="text-3xl font-semibold tracking-[-0.045em] text-[#082747] md:text-5xl">
              OPD Assistance across Delhi NCR.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#71808d] md:text-base">
              Samay Care is currently live across Delhi, Gurugram, Noida and
              Faridabad. Other locations are coming soon.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {["Delhi", "Gurugram", "Noida", "Faridabad"].map((city) => (
              <div
                key={city}
                className="flex min-w-[115px] flex-col items-center border border-[#dce9e3] bg-white px-5 py-6 transition-colors hover:border-[#079f9d]"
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
      <section className="bg-white px-6 py-16 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Questions & answers</Eyebrow>
            <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-6xl">
              Everything you need to know.
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#71808d]">
              A little more clarity about OPD Assistance, CareBuddies and how
              Samay Care helps coordinate your hospital journey.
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
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-left marker:hidden [&::-webkit-details-marker]:hidden md:py-7">
                  <span className="flex items-start gap-4">
                    <span className="mt-0.5 text-[10px] font-bold tracking-widest text-[#079f9d]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-semibold leading-6 text-[#082747] md:text-base">
                      {faq.question}
                    </span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#dce9e3] text-[#079f9d] transition-all duration-300 group-open:rotate-45 group-open:border-[#079f9d] group-open:bg-[#079f9d] group-open:text-white">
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
      <CTA />
    </main>
  );
}
