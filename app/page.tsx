import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Users,
  Check,
  CheckCircle2,
  Clock3,
  Sparkles,
  MoveUpRight,
  CalendarCheck,
  Clock,
  Building2,
  ChevronRight,
  PlayCircle,
  CalendarDays,
  ClipboardList,
  Microscope,
  FileCheck,
  ClipboardCheck,
  Send,
  Stethoscope,
  FlaskConical,
  Pill,
  Bed,
  FileText,
  CalendarClock,
  Navigation,
  BedDouble,
  House,
  Ticket,
  UserRound,
  IdCard,
  Heart,
  Smartphone,
  Bell,
  Phone,
  UserCheck,
  CarFront,
  UsersRound,
  BriefcaseBusiness,
  Globe2,
  MessageCircle,
  Plus,
} from "lucide-react";

import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import { site } from "@/lib/site";
import Image from "next/image";
import { Home as HomeIcon } from "lucide-react";

const stageIcons = {
  CalendarDays,
  ClipboardList,
  Users,
  Send,
  Stethoscope,
  FlaskConical,
  Pill,
  BedDouble,
  FileText,
  CalendarClock,
};

const stages = [
  {
    title: "Appointment",
    description: "Book an appointment with the right doctor.",
    icon: "CalendarDays",
  },
  {
    title: "Registration",
    description: "Complete registration and paperwork.",
    icon: "ClipboardList",
  },
  {
    title: "Token / Queue",
    description: "Get your token and wait in queue.",
    icon: "Users",
  },
  {
    title: "Navigation",
    description: "Find the right department, room or counter.",
    icon: "Send",
  },
  {
    title: "Consultation",
    description: "Meet the doctor and understand the medical advice.",
    icon: "Stethoscope",
  },
  {
    title: "Diagnostics",
    description: "Get tests done and follow instructions.",
    icon: "FlaskConical",
  },
  {
    title: "Pharmacy",
    description: "Collect medicines from the hospital or outside.",
    icon: "Pill",
  },
  {
    title: "Admission / Discharge",
    description: "Navigate admission formalities or the discharge process.",
    icon: "BedDouble",
  },
  {
    title: "Reports",
    description: "Collect reports and understand the next steps.",
    icon: "FileText",
  },
  {
    title: "Follow-up",
    description: "Plan the next visit, follow-ups and continued care.",
    icon: "CalendarClock",
  },
];

const services = [
  {
    number: "01",
    title: "OPD Assistance",
    description:
      "Thoughtful support throughout outpatient visits, from registration and queues to diagnostics and reports.",
    href: "/services/opd-assistance",
    tag: "Outpatient care",
  },
  {
    number: "02",
    title: "IPD Assistance",
    description:
      "Reliable assistance with the many non-clinical arrangements surrounding a hospital stay.",
    href: "/services/ipd-assistance",
    tag: "Inpatient care",
  },
  {
    number: "03",
    title: "Hospital Companion",
    description:
      "A familiar, reassuring presence to accompany your loved one through their hospital journey.",
    href: "/services/hospital-companion",
    tag: "Personal assistance",
  },
  {
    number: "04",
    title: "Patient Companion",
    description:
      "Considerate, practical support for patients and families when having someone beside them matters.",
    href: "/services/patient-companion",
    tag: "Dedicated support",
  },
];

const journeyUpdates = [
  "CareBuddy arrives",
  "Registration completed",
  "Consultation completed",
  "Diagnostics coordinated",
  "Reports collected",
];

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Trained & verified CareBuddies",
    description: "A person you can feel confident meeting",
  },
  {
    icon: HeartHandshake,
    title: "Human-centred assistance",
    description: "Thoughtful, non-clinical practical support",
  },
  {
    icon: Users,
    title: "Families stay connected",
    description: "Relevant journey updates, with consent",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-samay-ivory">
      
{/* ================= PREMIUM HERO ================= */}

<section className="relative isolate overflow-hidden bg-[#061f3b] text-white">

  {/* Background atmosphere */}
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute -right-40 -top-48 h-[700px] w-[700px] rounded-full bg-[#079f9d]/10 blur-[130px]" />
    <div className="absolute -bottom-60 left-0 h-[600px] w-[600px] rounded-full bg-[#079f9d]/[0.08] blur-[120px]" />
    <div className="absolute inset-0 opacity-[0.035]"
      style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }}
    />
  </div>

  <div className="relative mx-auto max-w-[1480px] px-6 pb-14 pt-16 sm:px-8 md:px-12 md:pb-20 md:pt-24 lg:px-16 lg:pt-28">

    <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">

      {/* LEFT — EDITORIAL CONTENT */}
      <div className="relative z-10 max-w-[720px]">

        {/* Availability */}
        <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#079f9d] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#079f9d]" />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.19em] text-white/80">
            Now serving Delhi NCR
          </span>
          <ArrowUpRight size={13} className="text-[#079f9d]" />
        </div>

        {/* Main headline */}
        <h1 className="mt-9 max-w-[760px] text-[clamp(3rem,6.5vw,5.3rem)] font-semibold leading-[1.1] tracking-[-0.061em] text-white">
          Hospital visits,
          <span className="block">with someone</span>
          <span className="block text-[#39c5b8]">
            by your side.
          </span>
        </h1>

        {/* Supporting copy */}
        <p className="mt-8 max-w-[540px] text-[15px] leading-[1.95] text-white/65 md:text-[17px]">
          A little less waiting. A little less worry. A real person
          to help you navigate the hospital journey, while your
          family stays connected.
        </p>

        {/* Primary actions */}
        <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-[60px] items-center justify-center gap-8 rounded-full bg-[#079f9d] px-8 text-[12px] font-bold uppercase tracking-[0.13em] text-white shadow-[0_12px_35px_rgba(7,159,157,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#082747]"
          >
            Book a CareBuddy
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          <Link
            href="/how-it-works"
            className="group inline-flex min-h-[60px] items-center justify-center gap-3 rounded-full border border-white/20 px-7 text-[11px] font-bold uppercase tracking-[0.13em] text-white/85 transition-all duration-300 hover:border-[#39c5b8] hover:bg-white/[0.06] hover:text-white"
          >
            Discover how it works
            <ArrowRight
              size={16}
              className="text-[#39c5b8] transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Service selection */}
        <div className="mt-14 border-t border-white/15 pt-7">
          <div className="mb-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
              How would you like us to help?
            </p>
           
          </div>

          <div className="grid gap-3 sm:grid-cols-2">

            {/* Hospital assistance */}
            <Link href = "/contact" className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.055] p-4 transition-all duration-300 hover:border-[#39c5b8]/50 hover:bg-white/[0.09]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#079f9d]/15 text-[#39c5b8] transition-colors group-hover:bg-[#079f9d] group-hover:text-white">
                <Building2 size={22} strokeWidth={1.6} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-white">
                  Meet at Hospital
                </p>
                <p className="mt-1 text-[11px] leading-5 text-white/45">
                  Practical assistance during your visit
                </p>
              </div>
              <ArrowUpRight size={16} className="shrink-0 text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#39c5b8]" />
            </Link>

            {/* Home accompaniment */}
            <Link href = "/contact" className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.055] p-4 transition-all duration-300 hover:border-[#39c5b8]/50 hover:bg-white/[0.09]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#079f9d]/15 text-[#39c5b8] transition-colors group-hover:bg-[#079f9d] group-hover:text-white">
                <HomeIcon size={22} strokeWidth={1.6} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-white">
                  Accompany from Home
                </p>
                <p className="mt-1 text-[11px] leading-5 text-white/45">
                  Assistance from home to the hospital
                </p>
              </div>
              <ArrowUpRight size={16} className="shrink-0 text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#39c5b8]" />
            </Link>

          </div>
        </div>
      </div>

      {/* RIGHT — CINEMATIC IMAGE */}
      <div className="relative mx-auto w-full max-w-[590px] lg:ml-auto">

        {/* Decorative frame */}
        <div className="absolute -inset-4 rounded-[2rem] border border-white/10 sm:-inset-5" />

        {/* Main photograph */}
        <div className="relative aspect-[4/5.15] overflow-hidden rounded-[1.7rem] bg-[#173a50] shadow-[0_35px_100px_rgba(0,0,0,0.35)]">

          <Image
            src="/images/hero-carebuddy.jpg"
            alt="A CareBuddy accompanying an elderly person during a hospital visit"
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 45vw"
            className="object-cover object-center transition-transform duration-[2000ms] hover:scale-[1.04]"
          />

          {/* Image treatment */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#061f3b]/95 via-[#061f3b]/10 to-[#061f3b]/5" />

          {/* Top image label */}
          <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#061f3b]/35 px-4 py-2.5 backdrop-blur-xl">
            <ShieldCheck size={14} className="text-[#48d1c2]" />
            <span className="text-[9px] font-bold uppercase tracking-[0.17em] text-white">
              Human support. Real presence.
            </span>
          </div>

          {/* Bottom image content */}
          <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
            <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#48d1c2]">
              The Samay Care difference
            </p>
            <h2 className="mt-3 max-w-[390px] text-3xl font-semibold leading-[1.12] tracking-[-0.045em] text-white sm:text-4xl">
              Because no one should navigate it alone.
            </h2>
            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#39c5b8]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/65">
                Practical, non-clinical assistance
              </span>
            </div>
          </div>
        </div>

        {/* Floating support card */}
        {/* <div className="absolute -bottom-7 -left-3 max-w-[250px] rounded-2xl border border-white/70 bg-white p-4 shadow-[0_20px_55px_rgba(0,0,0,0.22)] sm:-left-10 sm:max-w-[275px] sm:p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf5f3]">
              <HeartHandshake size={22} className="text-[#079f9d]" />
            </div>
            <div>
              <p className="text-[12px] font-bold text-[#082747]">
                Here when it matters.
              </p>
              <p className="mt-1 text-[10px] text-slate-500">
                Support for patients and families
              </p>
            </div>
          </div>
        </div> */}

        {/* Floating vertical accent */}
        <div className="absolute -right-5 top-[23%] hidden h-24 w-1 rounded-full bg-[#079f9d] sm:block" />

      </div>
    </div>

    {/* TRUST STRIP */}
    <div className="mt-28 grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4">

      <div className="flex items-center gap-4 border-b border-white/10 px-6 py-6 lg:border-b-0 lg:border-r">
        <Users size={23} className="shrink-0 text-[#39c5b8]" />
        <div>
          <p className="text-[12px] font-semibold text-white">
            Trained & Verified
          </p>
          <p className="mt-1 text-[10px] text-white/45">
            CareBuddies
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 border-b border-white/10 px-6 py-6 sm:border-r lg:border-b-0">
        <ShieldCheck size={23} className="shrink-0 text-[#39c5b8]" />
        <div>
          <p className="text-[12px] font-semibold text-white">
            Background Verified
          </p>
          <p className="mt-1 text-[10px] text-white/45">
            For your reassurance
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 border-b border-white/10 px-6 py-6 lg:border-b-0 lg:border-r">
        <HeartHandshake size={23} className="shrink-0 text-[#39c5b8]" />
        <div>
          <p className="text-[12px] font-semibold text-white">
            Non-Clinical Support
          </p>
          <p className="mt-1 text-[10px] text-white/45">
            Practical assistance
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 px-6 py-6">
        <Clock size={23} className="shrink-0 text-[#39c5b8]" />
        <div>
          <p className="text-[12px] font-semibold text-white">
            More Time for What Matters
          </p>
          <p className="mt-1 text-[10px] text-white/45">
            Less logistical stress
          </p>
        </div>
      </div>

    </div>

    {/* Non-clinical clarification */}
    <p className="mt-6 text-center text-[10px] leading-6 text-white/35">
      Samay Care provides practical, non-clinical hospital assistance.
      It does not provide medical advice, diagnosis or treatment.
    </p>

  </div>
</section>


      {/* ================= TRUST BAR ================= */}

      {/* <section className="relative border-b border-slate-200/70 bg-white">

        <div className="mx-auto grid max-w-[1400px] divide-y divide-slate-100 px-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-12 lg:px-20">

          {trustPoints.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-5 py-8 md:px-8 md:py-10 first:md:pl-0 last:md:pr-0"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-samay-mint">
                  <Icon size={21} strokeWidth={1.5} className="text-samay-teal" />
                </div>

                <div>
                  <p className="text-xs font-bold tracking-tight text-samay-navy md:text-sm">
                    {item.title}
                  </p>
                  <p className="mt-2 text-[11px] leading-5 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}

        </div>
      </section> */}

      {/* ================= THE HOSPITAL JOURNEY ================= */}

      <section className="relative overflow-hidden bg-[#f7faf9] px-6 py-24 md:px-12 md:py-32 lg:px-20">
        {/* Background details */}
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-samay-mint/60 blur-[120px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-white blur-[100px]" />

        <div className="relative mx-auto max-w-[1350px]">
          {/* Section heading */}
          <div className="grid gap-10 lg:grid-cols-[1fr_.75fr] lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-samay-teal" />
                <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-samay-teal">
                   — The reality of care
                </p>
              </div>

              <h2 className="max-w-[760px] text-[clamp(2.5rem,4.5vw,4.2rem)] font-semibold leading-[1.12] tracking-[-0.065em] text-samay-navy">
                Healthcare is complicated.
                <span className="block text-samay-teal">
                  Being away makes it harder.
                </span>
              </h2>
            </div>

            <div className="lg:pb-2 lg:pl-8">
              <p className="max-w-[490px] text-[14px] leading-[2] text-slate-500 md:text-[15px]">
                A hospital visit involves much more than meeting a doctor. There
                are appointments, registration counters, queues, departments,
                diagnostics, reports and countless small details that need
                attention.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <div className="h-px w-10 bg-samay-teal/40" />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-samay-navy/60">
                  Every step matters
                </span>
              </div>
            </div>
          </div>

          {/* Journey heading */}
          {/* <div className="mt-20 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-samay-teal">
          The hospital journey
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-[-0.045em] text-samay-navy md:text-3xl">
          More to navigate than you think.
        </h3>
      </div>

      <p className="text-[11px] font-medium text-slate-400">
        Five everyday stages of a hospital visit
      </p>
    </div> */}

          {/* Journey timeline */}
          <div className="relative mt-10">
            {/* Connecting line */}
            <div className="pointer-events-none absolute left-[8%] right-[8%] top-[49px] hidden h-px bg-gradient-to-r from-transparent via-samay-teal/30 to-transparent lg:block" />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {stages.map((stage, i) => {
                const StageIcon =
                  stageIcons[stage.icon as keyof typeof stageIcons];

                return (
                  <div key={stage.title} className="group relative">
                    {/* Card */}
                    <div className="relative flex h-full min-h-[245px] flex-col overflow-hidden rounded-[22px] border border-slate-200/80 bg-white p-6 shadow-[0_8px_35px_rgba(8,39,71,0.025)] transition-all duration-500 hover:-translate-y-2 hover:border-samay-teal/30 hover:shadow-[0_22px_55px_rgba(8,39,71,0.09)]">
                      {/* Top details */}
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold tracking-[0.2em] text-samay-teal">
                          0{i + 1}
                        </span>

                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-100 text-slate-300 transition-all duration-500 group-hover:border-samay-teal/20 group-hover:bg-samay-mint group-hover:text-samay-teal">
                          <ArrowUpRight
                            size={15}
                            className="transition-transform duration-500 group-hover:rotate-45"
                          />
                        </span>
                      </div>

                      {/* Icon */}
                      <div className="relative mt-4 flex h-[58px] w-[58px] items-center justify-center rounded-[18px] bg-samay-mint transition-all duration-500 group-hover:scale-105 group-hover:bg-samay-teal">
                        <StageIcon
                          size={25}
                          strokeWidth={1.6}
                          className="text-samay-teal transition-colors duration-500 group-hover:text-white"
                        />
                      </div>

                      {/* Content */}
                      <div className=" pt-5">
                        <h3 className="text-[16px] font-bold tracking-tight text-samay-navy">
                          {stage.title}
                        </h3>
                        <p className="mt-2 text-[14px] tracking-tight text-gray-600">
                          {stage.description}
                        </p>

                        {/* <div className="mt-4 flex items-center gap-2">
                    <span className="h-[2px] w-6 rounded-full bg-samay-teal/40 transition-all duration-500 group-hover:w-12 group-hover:bg-samay-teal" />
                    <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-slate-400">
                      Journey stage
                    </span>
                  </div> */}
                      </div>

                      {/* Hover accent */}
                      <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-samay-teal transition-all duration-700 group-hover:w-full" />
                    </div>

                    {/* Connector arrow */}
                    {i !== stages.length - 1 && (
                      <div className="pointer-events-none absolute -right-[13px] top-[48px] z-10 hidden h-7 w-7 items-center justify-center rounded-full border border-samay-teal/15 bg-white text-samay-teal shadow-sm lg:flex">
                        <ArrowRight size={13} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom information panel */}
          <div className="relative mt-16 overflow-hidden rounded-[24px] bg-samay-navy p-7 shadow-[0_20px_60px_rgba(8,39,71,0.12)] md:p-10">
            {/* Decorative circle */}
            <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border border-white/[0.08]" />
            <div className="pointer-events-none absolute -right-10 -top-20 h-52 w-52 rounded-full border border-white/[0.08]" />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                  <HeartHandshake
                    size={23}
                    strokeWidth={1.6}
                    className="text-[#73d1c4]"
                  />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#73d1c4]">
                    A little more support
                  </p>

                  <p className="mt-3 max-w-[650px] text-[13px] leading-[2] text-white/75 md:text-[14px]">
                    For patients and families, navigating every step can be
                    stressful — especially when you cannot be there. A CareBuddy
                    helps make the non-clinical hospital journey easier to
                    manage.
                  </p>
                </div>
              </div>

              <Link
                href="/how-it-works"
                className="group inline-flex shrink-0 items-center justify-center gap-4 self-start rounded-full border border-white/20 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-[#73d1c4] hover:bg-white/10 lg:self-center"
              >
                Understand our approach
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-samay-teal">
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW WE HELP ================= */}

      <section className="relative isolate overflow-hidden bg-[#061f38] px-6 py-24 md:px-12 md:py-32 lg:px-20">
        {/* Atmospheric background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-48 h-[650px] w-[650px] rounded-full bg-samay-teal/[0.10] blur-[130px]" />
          <div className="absolute -left-48 bottom-[-200px] h-[550px] w-[550px] rounded-full bg-samay-teal/[0.07] blur-[120px]" />
          <div className="absolute right-[15%] top-0 h-[600px] w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />
        </div>

        <div className="relative mx-auto max-w-[1350px]">
          {/* Section introduction */}
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.7fr] lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-4">
                <span className="h-px w-10 bg-samay-teal" />
                <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#80d5ca]">
                 A more personal approach
                </p>
              </div>

              <h2 className="max-w-[780px] text-[clamp(2.7rem,5vw,4.6rem)] font-semibold leading-[1.06] tracking-[-0.065em] text-white">
                A real person.
                <span className="mt-2 block text-[#72cfc3]">
                  Right where the journey happens.
                </span>
              </h2>
            </div>

            <div className="lg:pb-2 lg:pl-8">
              <p className="max-w-[470px] text-[14px] leading-[2] text-white/60 md:text-[15px]">
                Whether your loved one needs assistance at the hospital or
                someone to accompany them from home, a dedicated CareBuddy helps
                make the experience more manageable.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#80d5ca]/60" />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">
                  Support that meets you where you are
                </span>
              </div>
            </div>
          </div>

          {/* Experience cards */}
          <div className="mt-16 grid gap-7 lg:grid-cols-2">
            {/* CARD 01 — Hospital */}
            <article className="group relative overflow-hidden rounded-[28px] border border-white/[0.12] bg-white/[0.045] transition-all duration-700 hover:-translate-y-2 hover:border-white/25 hover:bg-white/[0.07] hover:shadow-[0_30px_80px_rgba(0,0,0,0.22)]">
              {/* Image */}
              <div className="relative h-[300px] overflow-hidden sm:h-[360px] lg:h-[390px]">
                <img
                  src="https://www.caredemy.com/images/malaysian_companion_care.png"
                  alt="A companion walking alongside an older person in a modern hospital corridor"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#061f38]/90 via-[#061f38]/10 to-[#061f38]/10" />

                {/* Number */}
                <div className="absolute left-7 top-7 flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-white/15 text-[11px] font-bold tracking-[0.15em] text-white backdrop-blur-xl">
                  01
                </div>

                {/* Image label */}
                <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-white/65">
                      Hospital assistance
                    </p>
                    <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white md:text-3xl">
                      Support, right there.
                    </p>
                  </div>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:bg-samay-teal">
                    <ArrowUpRight size={19} />
                  </div>
                </div>
              </div>

              {/* Card content */}
              <div className="p-7 md:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-samay-teal/15 text-[#80d5ca]">
                    <Building2 size={21} strokeWidth={1.6} />
                  </div>

                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#80d5ca]">
                      Option one
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-[-0.035em] text-white md:text-2xl">
                      Meet at Hospital
                    </h3>
                  </div>
                </div>

                <p className="mt-6 max-w-[520px] text-[13px] leading-[2] text-white/60 md:text-[14px]">
                  Your CareBuddy meets your loved one at the hospital and helps
                  navigate registration, appointments, queues and other
                  practical steps during the visit.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-2 text-[10px] font-semibold text-white/65">
                    <ShieldCheck size={16} className="text-[#80d5ca]" />
                    Non-clinical assistance
                  </div>

                  <Link
                    href="/services/opd-assistance"
                    className="group/link inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#80d5ca] transition-all duration-300 hover:gap-5"
                  >
                    Explore service
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover/link:rotate-45"
                    />
                  </Link>
                </div>
              </div>
            </article>

            {/* CARD 02 — Home */}
            <article className="group relative overflow-hidden rounded-[28px] border border-white/[0.12] bg-white/[0.045] transition-all duration-700 hover:-translate-y-2 hover:border-white/25 hover:bg-white/[0.07] hover:shadow-[0_30px_80px_rgba(0,0,0,0.22)]">
              {/* Image */}
              <div className="relative h-[300px] overflow-hidden sm:h-[360px] lg:h-[390px]">
                <img
                  src="https://app.getbai.com/App/AreaPageImages/maids-in-home-attendant-for-elderly-in-mumbai-842d3c54e7.png"
                  alt="A caregiver warmly meeting an elderly woman in a comfortable home"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#061f38]/90 via-[#061f38]/10 to-[#061f38]/10" />

                {/* Number */}
                <div className="absolute left-7 top-7 flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-white/15 text-[11px] font-bold tracking-[0.15em] text-white backdrop-blur-xl">
                  02
                </div>

                {/* Image label */}
                <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-white/65">
                      Accompanied from home
                    </p>
                    <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white md:text-3xl">
                      The journey starts together.
                    </p>
                  </div>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:bg-samay-teal">
                    <ArrowUpRight size={19} />
                  </div>
                </div>
              </div>

              {/* Card content */}
              <div className="p-7 md:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-samay-teal/15 text-[#80d5ca]">
                    <House size={21} strokeWidth={1.6} />
                  </div>

                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#80d5ca]">
                      Option two
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-[-0.035em] text-white md:text-2xl">
                      Accompany from Home
                    </h3>
                  </div>
                </div>

                <p className="mt-6 max-w-[520px] text-[13px] leading-[2] text-white/60 md:text-[14px]">
                  Your CareBuddy meets your loved one at home and accompanies
                  them through the hospital journey, helping with practical
                  coordination along the way.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-2 text-[10px] font-semibold text-white/65">
                    <HeartHandshake size={16} className="text-[#80d5ca]" />
                    Personal accompaniment
                  </div>

                  <Link
                    href="/services/surgery-care"
                    className="group/link inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#80d5ca] transition-all duration-300 hover:gap-5"
                  >
                    Explore service
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover/link:rotate-45"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* Closing statement */}
          <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-9 sm:flex-row">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                <HeartHandshake size={18} className="text-[#80d5ca]" />
              </span>
              <p className="text-[12px] leading-6 text-white/60">
                Thoughtful assistance, wherever the journey begins.
              </p>
            </div>

            <Link
              href="/how-it-works"
              className="group inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.17em] text-white transition-colors hover:text-[#80d5ca]"
            >
              Discover how Samay Care works
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}

      <section className="relative isolate overflow-hidden bg-[#f6f9f8] px-6 py-24 md:px-12 md:py-32 lg:px-20">
        {/* Background atmosphere */}
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-samay-mint/60 blur-[130px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-white blur-[100px]" />

        <div className="relative mx-auto max-w-[1350px]">
          {/* Section heading */}
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-7 flex items-center gap-4">
                <span className="h-px w-10 bg-samay-teal" />
                <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-samay-teal">
                  Thoughtful assistance
                </p>
              </div>

              <h2 className="text-[clamp(2.5rem,4.5vw,4.2rem)] font-semibold leading-[1.1] tracking-[-0.065em] text-samay-navy">
                Every step deserves
                <span className="block text-samay-teal">
                  a little more care.
                </span>
              </h2>

              <p className="mt-7 max-w-[560px] text-[14px] leading-[2] text-slate-500 md:text-[15px]">
                From outpatient appointments to more involved hospital stays,
                find practical patient assistance designed around the needs of
                your family.
              </p>
            </div>

            {/* View all services */}
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-4 self-start rounded-full border border-samay-navy/15 bg-white px-6 py-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-samay-navy shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-samay-teal hover:text-samay-teal hover:shadow-lg lg:mb-2"
            >
              Explore all services
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-samay-mint text-samay-teal transition-all duration-300 group-hover:rotate-45 group-hover:bg-samay-teal group-hover:text-white">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>

          {/* Service cards */}
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <Link
                href={service.href}
                key={service.number}
                className="group relative flex min-h-[390px] flex-col overflow-hidden rounded-[25px] border border-slate-200/80 bg-white p-7 shadow-[0_8px_35px_rgba(8,39,71,0.025)] transition-all duration-700 hover:-translate-y-2 hover:border-samay-teal/35 hover:shadow-[0_25px_60px_rgba(8,39,71,0.10)] md:p-8"
              >
                {/* Decorative number */}
                <div className="pointer-events-none absolute -right-3 top-16 select-none text-[130px] font-semibold leading-none tracking-[-0.1em] text-samay-navy/[0.025] transition-all duration-700 group-hover:-translate-y-3 group-hover:text-samay-teal/[0.07]">
                  {service.number}
                </div>

                {/* Card top */}
                <div className="relative flex items-center justify-between">
                  <span className="text-[10px] font-extrabold tracking-[0.24em] text-samay-teal">
                    {String(service.number).padStart(2, "0")}
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-500 group-hover:rotate-45 group-hover:border-samay-teal group-hover:bg-samay-teal group-hover:text-white">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                {/* Visual accent */}
                <div className="relative mt-12 flex h-[66px] w-[66px] items-center justify-center rounded-[21px] border border-samay-teal/10 bg-samay-mint shadow-[0_8px_20px_rgba(7,159,157,0.06)] transition-all duration-500 group-hover:scale-105 group-hover:rounded-2xl group-hover:bg-samay-teal">
                  <div className="absolute inset-2 rounded-xl border border-samay-teal/10 transition-colors group-hover:border-white/20" />

                  <span className="text-[20px] font-semibold text-samay-teal transition-colors group-hover:text-white">
                    {String(service.number).padStart(2, "0")}
                  </span>
                </div>

                {/* Service content */}
                <div className="relative mt-9">
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-slate-400 transition-colors group-hover:text-samay-teal">
                    {service.tag}
                  </p>

                  <h3 className="mt-4 text-[20px] font-semibold leading-[1.3] tracking-[-0.045em] text-samay-navy transition-colors duration-300 group-hover:text-samay-teal md:text-[22px]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-[12px] leading-[1.9] text-slate-500 md:text-[13px]">
                    {service.description}
                  </p>
                </div>

                {/* Card footer */}
                <div className="relative mt-auto flex items-center justify-between border-t border-slate-100 pt-6">
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.17em] text-samay-teal">
                    Discover service
                  </span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-samay-teal transition-all duration-500 group-hover:translate-x-1 group-hover:bg-samay-mint">
                    <ArrowRight size={15} />
                  </span>
                </div>

                {/* Animated bottom accent */}
                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-samay-teal transition-all duration-700 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Closing reassurance */}
          <div className="mt-12 flex flex-col gap-5 border-t border-samay-navy/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-samay-mint">
                <HeartHandshake size={19} className="text-samay-teal" />
              </div>

              <p className="text-[12px] leading-6 text-slate-500">
                Practical, non-clinical assistance for hospital journeys.
              </p>
            </div>

            <Link
              href="/how-it-works"
              className="group inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-samay-navy transition-colors hover:text-samay-teal"
            >
              How Samay Care works
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#f3f8f6] px-6 py-24 md:px-12 md:py-28 lg:px-20">
        {/* Background atmosphere */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-samay-teal/[0.07] blur-[130px]" />
          <div className="absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full bg-white blur-[110px]" />
          <div className="absolute inset-0 opacity-[0.025] [background-image:radial-gradient(#082747_0.7px,transparent_0.7px)] [background-size:24px_24px]" />
        </div>

        <div className="relative mx-auto max-w-[1400px]">
          {/* Main content */}
          <div className="grid items-start gap-10 lg:grid-cols-[0.78fr_1.72fr] lg:gap-8">
            {/* LEFT — CareBuddy photography */}
            <div className="relative mx-auto w-full max-w-[430px] lg:mx-0 lg:pt-2">
              <div className="absolute -inset-3 rounded-[30px] border border-samay-teal/15" />

              <div className="group relative aspect-[4/4.65] overflow-hidden rounded-[25px] bg-[#dce9e5] shadow-[0_30px_80px_rgba(8,39,71,0.13)]">
                <Image
                  src="/images/hero-carebuddy.jpg"
                  alt="An Indian CareBuddy accompanying an elderly woman during a hospital visit"
                  fill
                  priority={false}
                  sizes="(max-width: 1024px) 90vw, 35vw"
                  className="object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-[1.045]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-samay-navy/65 via-transparent to-samay-navy/5" />

                <div className="absolute bottom-6 left-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-samay-navy/65 px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.13em] text-white shadow-lg backdrop-blur-xl">
                    <ShieldCheck size={14} className="text-[#80d5ca]" />
                    Trained & verified CareBuddy
                  </div>
                </div>

                <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white backdrop-blur-xl">
                  <HeartHandshake size={19} />
                </div>
              </div>

              <div className="absolute -bottom-5 -right-3 hidden h-24 w-24 rounded-full border border-samay-teal/20 sm:block" />
            </div>

            {/* RIGHT — Introduction and feature cards */}
            <div className="min-w-0">
              {/* Eyebrow */}
              <div className="flex items-center gap-3">
                <span className="h-px w-9 bg-samay-teal" />
                <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-samay-teal">
                  Meet your CareBuddy
                </p>
              </div>

              <h2 className="mt-5 text-[clamp(2.5rem,4.5vw,4.2rem)] font-semibold leading-[1.06] tracking-[-0.065em] text-samay-navy">
                A little more support.
                <span className="block text-samay-teal">
                  A lot more reassurance.
                </span>
              </h2>

              <h3 className="mt-5 text-[15px] font-semibold leading-relaxed text-samay-navy md:text-base">
                A trusted person on the ground when you can&apos;t be there.
              </h3>

              <p className="mt-3 max-w-[750px] text-[13px] leading-[1.9] text-slate-500 md:text-[14px]">
                Your CareBuddy helps your loved one navigate the non-clinical
                healthcare journey while helping your family stay connected,
                subject to consent and available updates.
              </p>

              {/* Three feature cards */}
              <div className="mt-9 grid gap-4 md:grid-cols-3">
                {/* Accompany */}
                <div className="group relative overflow-hidden rounded-[20px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(8,39,71,0.025)] transition-all duration-500 hover:-translate-y-1.5 hover:border-samay-teal/30 hover:shadow-[0_20px_45px_rgba(8,39,71,0.08)] md:p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-samay-teal text-white shadow-lg shadow-samay-teal/15 transition-transform duration-500 group-hover:scale-110">
                    <Users size={19} strokeWidth={1.7} />
                  </div>

                  <h3 className="mt-5 text-[17px] font-bold tracking-tight text-samay-teal">
                    Accompany
                  </h3>

                  <p className="mt-3 text-[11px] font-semibold leading-relaxed text-samay-navy">
                    Be there when you can&apos;t.
                  </p>

                  <p className="mt-2 text-[11px] leading-[1.85] text-slate-500">
                    Your CareBuddy can meet your loved one at the hospital or
                    accompany them from home, depending on the service booked.
                  </p>

                  <div className="mt-5 space-y-2">
                    <div className="flex items-center gap-2 rounded-full border border-samay-teal/15 bg-samay-mint/60 px-3 py-2.5 text-[10px] font-semibold text-samay-navy transition-colors group-hover:bg-samay-mint">
                      <MapPin size={13} className="text-samay-teal" />
                      Meet at Hospital
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-samay-teal/15 bg-samay-mint/60 px-3 py-2.5 text-[10px] font-semibold text-samay-navy transition-colors group-hover:bg-samay-mint">
                      <House size={13} className="text-samay-teal" />
                      Accompany from Home
                    </div>
                  </div>
                </div>

                {/* Navigate */}
                <div className="group relative overflow-hidden rounded-[20px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(8,39,71,0.025)] transition-all duration-500 hover:-translate-y-1.5 hover:border-samay-teal/30 hover:shadow-[0_20px_45px_rgba(8,39,71,0.08)] md:p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-samay-teal text-white shadow-lg shadow-samay-teal/15 transition-transform duration-500 group-hover:scale-110">
                    <MapPin size={19} strokeWidth={1.7} />
                  </div>

                  <h3 className="mt-5 text-[17px] font-bold tracking-tight text-samay-teal">
                    Navigate
                  </h3>

                  <p className="mt-3 text-[11px] font-semibold leading-relaxed text-samay-navy">
                    Make the hospital journey easier.
                  </p>

                  <p className="mt-2 text-[11px] leading-[1.85] text-slate-500">
                    From registration and queues to finding departments,
                    diagnostics, pharmacy and reports, your CareBuddy helps
                    coordinate practical steps.
                  </p>

                  {/* Mini service grid */}
                  <div className="mt-5 grid grid-cols-3 gap-x-2 gap-y-4">
                    {[
                      { icon: ClipboardList, label: "Registration" },
                      { icon: Ticket, label: "Token" },
                      { icon: Building2, label: "Department" },
                      { icon: FlaskConical, label: "Diagnostics" },
                      { icon: Pill, label: "Pharmacy" },
                      { icon: FileText, label: "Reports" },
                    ].map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.label}
                          className="flex flex-col items-center gap-1.5"
                        >
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-samay-mint text-samay-teal transition-all duration-300 group-hover:bg-samay-teal group-hover:text-white">
                            <Icon size={14} strokeWidth={1.7} />
                          </div>
                          <span className="text-center text-[8px] font-medium text-slate-500">
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Update */}
                <div className="group relative overflow-hidden rounded-[20px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(8,39,71,0.025)] transition-all duration-500 hover:-translate-y-1.5 hover:border-samay-teal/30 hover:shadow-[0_20px_45px_rgba(8,39,71,0.08)] md:p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-samay-teal text-white shadow-lg shadow-samay-teal/15 transition-transform duration-500 group-hover:scale-110">
                    <Smartphone size={19} strokeWidth={1.7} />
                  </div>

                  <h3 className="mt-5 text-[17px] font-bold tracking-tight text-samay-teal">
                    Update
                  </h3>

                  <p className="mt-3 text-[11px] font-semibold leading-relaxed text-samay-navy">
                    Keep the family in the loop.
                  </p>

                  <p className="mt-2 text-[11px] leading-[1.85] text-slate-500">
                    Where consent and available features permit, families can
                    stay connected to important updates from the healthcare
                    journey.
                  </p>

                  {/* Phone preview */}
                  <div className="mx-auto mt-5 w-[145px] rounded-[23px] border-[3px] border-samay-navy bg-white p-2 shadow-[0_12px_30px_rgba(8,39,71,0.15)] transition-transform duration-500 group-hover:-translate-y-1">
                    <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-slate-200" />

                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-extrabold text-samay-navy">
                        Samay Care
                      </span>
                      <Bell size={10} className="text-samay-teal" />
                    </div>

                    <p className="mt-3 text-[9px] font-bold text-samay-navy">
                      Journey updates
                    </p>

                    <div className="mt-3 space-y-3">
                      {[
                        "CareBuddy arrived",
                        "Registration completed",
                        "Department located",
                        "Visit assistance",
                      ].map((step, i) => (
                        <div key={step} className="flex gap-2">
                          <div className="flex flex-col items-center">
                            <span
                              className={`h-2 w-2 rounded-full ${i === 3 ? "border border-samay-teal bg-white" : "bg-samay-teal"}`}
                            />
                            {i !== 3 && (
                              <span className="h-4 w-px bg-samay-teal/25" />
                            )}
                          </div>

                          <p className="text-[7px] font-medium leading-tight text-slate-600">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 rounded-full bg-samay-mint px-2 py-1.5 text-center text-[7px] font-bold text-samay-teal">
                      Update preview
                    </div>
                  </div>

                  <p className="mt-3 text-center text-[8px] leading-relaxed text-slate-400">
                    Illustrative interface preview
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom connection panel */}
          <div className="relative mt-20 overflow-hidden rounded-[24px] border border-samay-teal/10 bg-white/85 p-6 shadow-[0_15px_50px_rgba(8,39,71,0.045)] backdrop-blur-xl md:p-9">
            <div className="pointer-events-none absolute -right-20 -top-32 h-64 w-64 rounded-full bg-samay-mint/70 blur-[70px]" />

            <div className="relative grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
              {/* Family reassurance */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-samay-teal text-white shadow-lg shadow-samay-teal/15">
                  <Users size={22} />
                </div>

                <div>
                  <h3 className="text-[16px] font-bold leading-[1.5] tracking-tight text-samay-navy md:text-lg">
                    You may not be there.
                    <span className="block text-samay-teal">
                      But you can still stay involved.
                    </span>
                  </h3>

                  <p className="mt-3 max-w-[390px] text-[12px] leading-[1.9] text-slate-500">
                    Samay Care helps put someone on the ground while helping you
                    stay connected to the healthcare journey.
                  </p>
                </div>
              </div>

              {/* Connection journey */}
              <div className="relative flex flex-wrap items-center justify-center gap-x-3 gap-y-5 sm:gap-x-5">
                {[
                  { icon: UserRound, label: "Patient" },
                  { icon: IdCard, label: "CareBuddy" },
                  { icon: Heart, label: "Samay Care" },
                  { icon: Users, label: "Family" },
                ].map((item, i) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="flex flex-col items-center gap-2">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-500 hover:scale-110 ${i === 2 ? "border border-samay-teal bg-white text-samay-teal" : "bg-samay-teal text-white shadow-md shadow-samay-teal/15"}`}
                        >
                          <Icon size={18} strokeWidth={1.7} />
                        </div>

                        <span className="text-[9px] font-bold text-samay-navy">
                          {item.label}
                        </span>
                      </div>

                      {i !== 3 && (
                        <div className="mb-5 flex items-center gap-1">
                          <span className="h-px w-4 border-t border-dashed border-samay-teal/50 sm:w-7" />
                          <ArrowRight size={11} className="text-samay-teal" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-10 flex flex-col items-center justify-between gap-5 sm:flex-row">
            <p className="text-[11px] font-medium text-slate-500">
              Thoughtful, non-clinical assistance. A more connected experience
              for families.
            </p>

            <Link
              href="/carebuddy"
              className="group inline-flex items-center gap-3 rounded-full bg-samay-navy px-6 py-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white shadow-lg shadow-samay-navy/10 transition-all duration-300 hover:-translate-y-1 hover:bg-samay-teal"
            >
              Get to know your CareBuddy
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      
{/* ================= FAMILY CONNECTION ================= */}

<section className="relative isolate overflow-hidden bg-[#eaf5f3] px-6 py-24 md:px-12 md:py-28 lg:px-20">
  {/* Background details */}
  <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-white/70 blur-3xl" />
  <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#079f9d]/[0.07] blur-3xl" />

  <div className="relative mx-auto max-w-[1280px]">
    <div className="grid items-center gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24">

      {/* LEFT — CONTENT */}
      <div>
        <div className="mb-7 inline-flex items-center gap-3">
          <span className="h-px w-8 bg-[#079f9d]" />
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#079f9d]">
            For families living away
          </p>
        </div>

        <h2 className="max-w-[570px] text-[2.65rem] font-semibold leading-[1.12] tracking-[-0.055em] text-[#082747] md:text-5xl lg:text-[3.65rem]">
          Miles apart.
          <span className="block text-[#079f9d]">
            Still part of every step.
          </span>
        </h2>

        <p className="mt-8 max-w-[490px] text-[15px] leading-8 text-[#526779]">
          When someone you love needs to visit a hospital in Delhi NCR,
          being far away can make it difficult to stay involved.
        </p>

        <p className="mt-4 max-w-[490px] text-[15px] leading-8 text-[#526779]">
          Samay Care helps bridge that distance through practical,
          non-clinical assistance. With the patient’s consent, relevant
          updates can help families stay informed about important
          milestones during the visit.
        </p>

        {/* Supporting points */}
        <div className="mt-8 space-y-4">
          {[
            "A familiar point of contact during the hospital visit",
            "Relevant updates shared with consent",
            "Practical assistance when you cannot be there in person",
          ].map((point) => (
            <div key={point} className="flex items-start gap-3">
              <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#079f9d]/10">
                <Check size={12} strokeWidth={2.5} className="text-[#079f9d]" />
              </div>
              <p className="text-[13px] leading-6 text-[#344e61]">
                {point}
              </p>
            </div>
          ))}
        </div>

        <Link
          href="/carebuddy"
          className="group mt-10 inline-flex min-h-[56px] items-center gap-6 rounded-full bg-[#082747] px-8 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#079f9d]"
        >
          Meet your CareBuddy
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </div>

      {/* RIGHT — FAMILY UPDATE EXPERIENCE */}
      <div className="relative mx-auto w-full max-w-[570px]">
        <div className="absolute -inset-4 rounded-[2rem] border border-[#079f9d]/15" />

        <div className="relative overflow-hidden rounded-[1.6rem] border border-white/90 bg-white shadow-[0_25px_80px_rgba(8,39,71,0.10)]">

          {/* Card header */}
          <div className="flex items-center justify-between border-b border-slate-100 px-7 py-7 md:px-9">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.23em] text-[#079f9d]">
                Staying connected
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#082747] md:text-2xl">
                A visit, kept in view.
              </h3>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                An illustrative view of possible journey updates
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eaf5f3]">
              <HeartHandshake size={23} strokeWidth={1.6} className="text-[#079f9d]" />
            </div>
          </div>

          {/* Journey timeline */}
          <div className="px-7 py-5 md:px-9 md:py-7">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#082747]">
                Journey milestones
              </p>
              <span className="rounded-full bg-[#eaf5f3] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#078d8b]">
                Example
              </span>
            </div>

            <div className="relative">
              <div className="absolute bottom-8 left-[19px] top-8 w-px bg-[#079f9d]/20" />

              {journeyUpdates.map((item, i) => (
                <div
                  key={item}
                  className="relative flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#079f9d]/15 bg-[#eaf5f3]">
                    <span className="text-[10px] font-bold text-[#079f9d]">
                      0{i + 1}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                    <p className="text-[12px] font-semibold leading-5 text-[#082747] md:text-[13px]">
                      {item}
                    </p>
                    <p className="mt-1 text-[10px] leading-5 text-slate-400">
                      Illustrative update, subject to availability
                    </p>
                  </div>

                  <CheckCircle2
                    size={17}
                    strokeWidth={1.7}
                    className="shrink-0 text-[#079f9d]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom note */}
          <div className="mx-7 mb-7 flex items-start gap-3 rounded-xl bg-[#f3f8f7] p-4 md:mx-9 md:mb-9">
            <ShieldCheck
              size={18}
              className="mt-0.5 shrink-0 text-[#079f9d]"
            />
            <p className="text-[10px] leading-5 text-[#526779]">
              Updates are shared only where appropriate, with the
              patient’s consent and subject to available communication
              features. Samay Care does not provide medical advice
              or clinical updates.
            </p>
          </div>
        </div>

        {/* Small decorative caption */}
        <div className="mt-7 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#079f9d]/30" />
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#66818b]">
            Support that bridges distance
          </p>
          <span className="h-px w-8 bg-[#079f9d]/30" />
        </div>
      </div>
    </div>
  </div>
</section>


      {/* ================= HOW IT WORKS ================= */}

      <section className="relative isolate overflow-hidden bg-[#f3f8f6] px-6 py-24 md:px-12 md:py-32 lg:px-20">
        {/* Background atmosphere */}
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-samay-teal/[0.07] blur-[120px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-white blur-[100px]" />

        <div className="relative mx-auto max-w-[1400px]">
          {/* Editorial heading */}
          <div className="grid gap-10 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-samay-teal" />
                <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-samay-teal">
                  Simple from the start
                </p>
              </div>

              <h2 className="mt-8 max-w-[760px] text-[clamp(2.8rem,5.5vw,5.3rem)] font-semibold leading-[1.02] tracking-[-0.07em] text-samay-navy">
                A few simple steps.
                <span className="block text-samay-teal">
                  A more supported journey.
                </span>
              </h2>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-[430px] text-[14px] leading-[2] text-slate-500 md:text-[15px]">
                Getting the support your loved one needs should feel
                straightforward. Book a CareBuddy and let us help with the
                practical details of the hospital visit.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="h-px w-8 bg-samay-teal/50" />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-samay-navy/60">
                  From booking to assistance
                </span>
              </div>
            </div>
          </div>

          {/* Main journey composition */}
          <div className="relative mt-16 overflow-hidden rounded-[30px] bg-samay-navy shadow-[0_35px_90px_-30px_rgba(8,39,71,0.28)] md:mt-20">
            {/* Decorative background */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -right-32 -top-48 h-[550px] w-[550px] rounded-full border border-white/[0.07]" />
              <div className="absolute -right-16 -top-32 h-[400px] w-[400px] rounded-full border border-white/[0.07]" />
              <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-samay-teal/[0.09] blur-[100px]" />
              <div className="absolute inset-0 opacity-[0.035] [background-image:radial-gradient(#ffffff_0.7px,transparent_0.7px)] [background-size:24px_24px]" />
            </div>

            <div className="relative grid lg:grid-cols-[0.72fr_1.28fr]">
              {/* Left statement panel */}
              <div className="relative flex flex-col justify-between border-b border-white/10 p-8 md:p-12 lg:border-b-0 lg:border-r lg:p-14">
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.08] text-[#80d5ca]">
                    <HeartHandshake size={27} strokeWidth={1.4} />
                  </div>

                  <p className="mt-12 text-[9px] font-bold uppercase tracking-[0.25em] text-[#80d5ca]">
                    Your journey, thoughtfully supported
                  </p>

                  <h3 className="mt-5 max-w-[400px] text-3xl font-semibold leading-[1.15] tracking-[-0.055em] text-white md:text-4xl">
                    Less time figuring things out.
                    <span className="block text-[#80d5ca]">
                      More time for what matters.
                    </span>
                  </h3>

                  <p className="mt-6 max-w-[350px] text-[13px] leading-[2] text-white/55">
                    From your first booking to meeting your CareBuddy, the
                    process is designed to make arranging non-clinical
                    assistance easier.
                  </p>
                </div>

                <div className="mt-12 border-t border-white/15 pt-7">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40">
                    The Samay Care promise
                  </p>

                  <div className="mt-4 flex items-center gap-3">
                    <ShieldCheck size={19} className="text-[#80d5ca]" />
                    <span className="text-[11px] font-semibold text-white/80">
                      Trained and verified CareBuddies
                    </span>
                  </div>
                </div>
              </div>

              {/* Right — Vertical journey */}
              <div className="p-7 md:p-12 lg:p-14">
                <div className="mb-10 flex items-center justify-between">
                  <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#80d5ca]">
                    Your booking journey
                  </p>

                  <span className="rounded-full border border-white/15 px-4 py-2 text-[8px] font-bold uppercase tracking-[0.16em] text-white/60">
                    5 simple steps
                  </span>
                </div>

                <div className="relative">
                  {/* Vertical connector */}
                  <div className="absolute bottom-10 left-[23px] top-8 w-px bg-gradient-to-b from-[#80d5ca]/70 via-white/20 to-transparent" />

                  <div className="space-y-3">
                    {[
                      {
                        number: "01",
                        icon: Phone,
                        title: "Book in App",
                        description:
                          "Tell us what help you need and share the details of the hospital visit.",
                        note: "Start with your requirements",
                      },
                      {
                        number: "02",
                        icon: UserCheck,
                        title: "We Assign",
                        description:
                          "A suitable trained and verified CareBuddy is assigned to your booking.",
                        note: "A person to assist you",
                      },
                      {
                        number: "03",
                        icon: CarFront,
                        title: "Your CareBuddy Meets You",
                        description:
                          "Meet at the hospital or arrange accompaniment from home, depending on your booking.",
                        note: "Support begins where you need it",
                      },
                      {
                        number: "04",
                        icon: ClipboardCheck,
                        title: "Practical Assistance",
                        description:
                          "Get help navigating registration, queues, departments and other permitted non-clinical tasks.",
                        note: "Help with the practical details",
                      },
                      {
                        number: "05",
                        icon: Heart,
                        title: "Focus on What Matters",
                        description:
                          "Your loved one has practical support, while your family can stay involved through available updates and consent.",
                        note: "A more connected experience",
                      },
                    ].map((step, index) => {
                      const Icon = step.icon;

                      return (
                        <div
                          key={step.number}
                          className="group relative flex gap-5 rounded-2xl border border-transparent p-4 transition-all duration-500 hover:border-white/10 hover:bg-white/[0.06] md:gap-7 md:p-5"
                        >
                          {/* Number and icon */}
                          <div className="relative z-10 flex shrink-0 flex-col items-center">
                            <span className="absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-samay-navy bg-[#80d5ca] text-[8px] font-extrabold text-samay-navy">
                              {step.number}
                            </span>

                            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-[#80d5ca] transition-all duration-500 group-hover:scale-110 group-hover:border-[#80d5ca]/50 group-hover:bg-samay-teal group-hover:text-white">
                              <Icon size={20} strokeWidth={1.6} />
                            </div>
                          </div>

                          {/* Content */}
                          <div className="min-w-0 flex-1 pb-2">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <h4 className="text-[15px] font-semibold tracking-tight text-white md:text-base">
                                {step.title}
                              </h4>

                              <ArrowUpRight
                                size={15}
                                className="text-white/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#80d5ca]"
                              />
                            </div>

                            <p className="mt-2 max-w-[480px] text-[11px] leading-[1.9] text-white/50 md:text-[12px]">
                              {step.description}
                            </p>

                            <div className="mt-3 flex items-center gap-2">
                              <span className="h-px w-5 bg-[#80d5ca]/50 transition-all duration-500 group-hover:w-9" />
                              <span className="text-[8px] font-bold uppercase tracking-[0.16em] text-[#80d5ca]/80">
                                {step.note}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Booking CTA */}
                <div className="mt-10 border-t border-white/10 pt-8">
                  <a
                    href={site.bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-h-[55px] w-full items-center justify-between rounded-full bg-[#80d5ca] px-6 text-[10px] font-extrabold uppercase tracking-[0.16em] text-samay-navy transition-all duration-500 hover:bg-white sm:w-auto sm:min-w-[245px]"
                  >
                    Start your booking
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-samay-navy text-white transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight size={15} />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Closing reassurance */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-[600px] text-[11px] leading-[1.9] text-slate-500">
              Every booking is arranged around the assistance requested and the
              service selected. CareBuddy support is non-clinical.
            </p>

            <Link
              href="/faq"
              className="group inline-flex items-center gap-3 text-[9px] font-extrabold uppercase tracking-[0.17em] text-samay-teal transition-all hover:gap-5"
            >
              Have questions?
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>



<section className="relative isolate overflow-hidden bg-[#082747] px-6 py-24 md:px-12 md:py-32 lg:px-20">

  {/* Atmospheric background */}
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute -right-40 -top-48 h-[650px] w-[650px] rounded-full border border-white/[0.06]" />
    <div className="absolute -right-20 -top-28 h-[450px] w-[450px] rounded-full border border-white/[0.06]" />
    <div className="absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full bg-samay-teal/[0.10] blur-[130px]" />
    <div className="absolute inset-0 opacity-[0.025] [background-image:radial-gradient(#ffffff_0.7px,transparent_0.7px)] [background-size:25px_25px]" />
  </div>

  <div className="relative mx-auto max-w-[1400px]">

    {/* Editorial heading */}
    <div className="grid gap-10 border-b border-white/15 pb-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">

      <div>
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-[#80d5ca]" />
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#80d5ca]">
            Who we are here for
          </p>
        </div>

        <h2 className="mt-9 max-w-[850px] text-[clamp(3rem,6.5vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.075em] text-white">
          Different lives.
          <br />
          Different needs.
          <br />
          <span className="text-[#80d5ca]">One thoughtful support.</span>
        </h2>
      </div>

      <div className="lg:pb-3 lg:pl-10">
        <p className="max-w-[390px] text-[14px] leading-[2] text-white/55 md:text-[15px]">
          Healthcare journeys are personal. Whether you are
          managing your own appointments or supporting someone
          you love, Samay Care is here to make the practical
          details easier to navigate.
        </p>

        <div className="mt-7 flex items-center gap-3">
          <HeartHandshake size={18} className="text-[#80d5ca]" />
          <span className="text-[9px] font-bold uppercase tracking-[0.19em] text-white/65">
            Human support, thoughtfully arranged
          </span>
        </div>
      </div>

    </div>

    {/* Audience showcase */}
    <div className="mt-12 grid gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 md:grid-cols-2">

      {[
        {
          number: "01",
          icon: UserRound,
          title: "Patients",
          statement: "Your journey. Your support.",
          description:
            "Practical assistance with appointments, registration, queues and navigating the hospital visit.",
          accent: "PATIENT-CENTRED ASSISTANCE"
        },
        {
          number: "02",
          icon: UsersRound,
          title: "Family Attendants",
          statement: "You don't have to manage everything alone.",
          description:
            "An extra helping hand with practical coordination when you are accompanying a loved one.",
          accent: "SUPPORT FOR FAMILIES"
        },
        {
          number: "03",
          icon: BriefcaseBusiness,
          title: "Working Professionals",
          statement: "When life doesn't slow down.",
          description:
            "Practical assistance when professional commitments and family healthcare responsibilities overlap.",
          accent: "SUPPORT AROUND YOUR SCHEDULE"
        },
        {
          number: "04",
          icon: Globe2,
          title: "Families Living Away",
          statement: "Distance needn't mean disconnection.",
          description:
            "Stay involved in a loved one's healthcare journey from another city or country, with updates where consent and available features permit.",
          accent: "FAMILY CONNECTION"
        }
      ].map((item, index) => {
        const Icon = item.icon;

        return (
          <article
            key={item.number}
            className="group relative flex min-h-[310px] flex-col justify-between overflow-hidden bg-[#0b304f] p-8 transition-colors duration-700 hover:bg-[#10415b] md:min-h-[340px] md:p-10 lg:p-12"
          >

            {/* Decorative watermark */}
            <div className="pointer-events-none absolute -right-8 -top-10 text-[190px] font-semibold leading-none tracking-[-0.1em] text-white/[0.025] transition-all duration-700 group-hover:scale-110 group-hover:text-white/[0.045]">
              {item.number}
            </div>

            <div className="relative flex items-center justify-between">

              <span className="text-[10px] font-bold tracking-[0.25em] text-[#80d5ca]">
                {item.number} / 04
              </span>

              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-[#80d5ca] transition-all duration-500 group-hover:rotate-[-8deg] group-hover:border-[#80d5ca]/60 group-hover:bg-[#80d5ca] group-hover:text-samay-navy">
                <Icon size={22} strokeWidth={1.4} />
              </div>

            </div>

            <div className="relative mt-14">

              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#80d5ca]/80">
                {item.accent}
              </p>

              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.05em] text-white md:text-[32px]">
                {item.title}
              </h3>

              <p className="mt-3 text-[14px] font-medium tracking-tight text-white/75">
                {item.statement}
              </p>

              <p className="mt-4 max-w-[440px] text-[12px] leading-[1.95] text-white/50 md:text-[13px]">
                {item.description}
              </p>

            </div>

            {/* Bottom accent */}
            <div className="relative mt-8 flex items-center justify-between border-t border-white/10 pt-5">

              <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/35">
                SAMAY CARE
              </span>

              <ArrowUpRight
                size={18}
                className="text-[#80d5ca] transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
              />

            </div>

            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#80d5ca] transition-all duration-700 group-hover:w-full" />

          </article>
        );
      })}

    </div>

    {/* Closing statement */}
    <div className="mt-12 flex flex-col justify-between gap-6 md:flex-row md:items-center">

      <div className="flex items-start gap-4">
        <div className="mt-1 h-8 w-[2px] bg-[#80d5ca]" />

        <p className="max-w-[600px] text-[12px] leading-[1.9] text-white/55">
          Whoever you are supporting, the goal is the same:
          making the practical side of healthcare feel a little
          less overwhelming.
        </p>
      </div>

      <Link
        href="/how-it-works"
        className="group inline-flex items-center gap-4 self-start text-[10px] font-bold uppercase tracking-[0.17em] text-[#80d5ca] transition-all duration-300 hover:gap-6 md:self-center"
      >
        Discover the Samay Care experience
        <ArrowUpRight size={17} />
      </Link>

    </div>

  </div>
</section>



<section className="relative isolate overflow-hidden bg-[#f7faf8] px-6 py-24 md:px-12 md:py-28 lg:px-20">

  {/* Background atmosphere */}
  <div className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-samay-mint/60 blur-[130px]" />
  <div className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-white blur-[110px]" />

  <div className="relative mx-auto max-w-[1320px]">

    {/* Section introduction */}
    <div className="mb-14 flex flex-col justify-between gap-7 border-b border-samay-navy/10 pb-10 lg:flex-row lg:items-end">

      <div className="max-w-[720px]">

        <div className="mb-6 flex items-center gap-3">
          <span className="h-px w-9 bg-samay-teal" />
          <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-samay-teal">
            Your questions, answered
          </p>
        </div>

        <h2 className="text-[clamp(2.5rem,4.5vw,4.4rem)] font-semibold leading-[1.08] tracking-[-0.065em] text-samay-navy">
          Before you begin,
          <span className="block text-samay-teal">
            know what to expect.
          </span>
        </h2>

        <p className="mt-6 max-w-[570px] text-[14px] leading-[2] text-slate-500 md:text-[15px]">
          From booking a CareBuddy to understanding the assistance
          available, here are answers to help you make an informed
          decision for yourself or someone you care about.
        </p>

      </div>

      <Link
        href="/faq"
        className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-samay-navy/15 bg-white px-6 py-4 text-[10px] font-extrabold uppercase tracking-[0.15em] text-samay-navy shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-samay-teal hover:text-samay-teal lg:self-end"
      >
        View all questions
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </Link>

    </div>

    {/* Main FAQ layout */}
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_340px] lg:gap-14">

      {/* FAQ list */}
      <div>

        {[
          {
            category: "01 / Getting started",
            questions: [
              {
                number: "01",
                question: "What exactly is Samay Care?",
                answer:
                  "Samay Care is a healthcare convenience and coordination platform operated by Samay Invotech Private Limited. We arrange trained and verified CareBuddies to provide practical, non-clinical assistance during hospital visits."
              },
              {
                number: "02",
                question: "How do I book a CareBuddy?",
                answer:
                  "You can begin through the Samay Care booking platform. Share your requirements and hospital visit details to arrange the appropriate assistance. Availability and confirmation depend on your selected booking."
              }
            ]
          },
          {
            category: "02 / CareBuddy & assistance",
            questions: [
              {
                number: "03",
                question: "Who is a CareBuddy?",
                answer:
                  "A CareBuddy is a trained and verified human assistant who helps with practical aspects of a hospital visit, including registration, queues, locating departments and permitted coordination tasks. They do not provide medical advice, diagnosis, treatment or nursing care."
              },
              {
                number: "04",
                question: "Can a CareBuddy meet us at the hospital or accompany us from home?",
                answer:
                  "Yes. Depending on the service booked, your CareBuddy can meet your loved one at the hospital or accompany them from home through the hospital journey."
              },
              {
                number: "05",
                question: "Does Samay Care provide medical or nursing services?",
                answer:
                  "No. Samay Care provides non-clinical assistance and healthcare journey coordination. CareBuddies do not diagnose, prescribe, administer treatment, provide nursing care or make clinical decisions. Medical advice and treatment must come from qualified healthcare professionals."
              }
            ]
          },
          {
            category: "03 / Availability & family",
            questions: [
              {
                number: "06",
                question: "Which locations does Samay Care currently serve?",
                answer:
                  "Samay Care currently serves Delhi NCR, including Delhi, Gurugram, Noida and Faridabad. Services in other cities are planned for the future."
              },
              {
                number: "07",
                question: "Can my family stay informed if I cannot be there?",
                answer:
                  "Family involvement and updates may be available depending on the service and platform features. Updates are subject to the patient's consent and applicable privacy requirements."
              }
            ]
          }
        ].map((group) => (
          <div key={group.category} className="mb-10 last:mb-0">

            {/* Category label */}
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-5 bg-samay-teal/50" />
              <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-samay-teal">
                {group.category}
              </p>
            </div>

            {/* Questions */}
            <div className="overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(8,39,71,0.025)]">

              {group.questions.map((item, index) => (
                <details
                  key={item.number}
                  className="group border-b border-slate-100 last:border-0"
                >

                  <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-6 transition-colors duration-300 hover:bg-samay-mint/30 sm:px-7 [&::-webkit-details-marker]:hidden">

                    <span className="shrink-0 text-[10px] font-bold tracking-[0.15em] text-samay-teal/70">
                      {item.number}
                    </span>

                    <span className="flex-1 text-[13px] font-semibold leading-[1.7] tracking-[-0.02em] text-samay-navy transition-colors group-hover:text-samay-teal md:text-[14px]">
                      {item.question}
                    </span>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-samay-navy transition-all duration-300 group-hover:border-samay-teal group-hover:text-samay-teal group-open:rotate-45 group-open:border-samay-teal group-open:bg-samay-mint">
                      <Plus size={15} strokeWidth={1.6} />
                    </span>

                  </summary>

                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 group-open:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <div className="pb-7 pl-12 pr-6 sm:pl-[4.25rem] sm:pr-10">
                        <p className="max-w-[650px] text-[12px] leading-[2] text-slate-500 md:text-[13px]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>

                </details>
              ))}

            </div>
          </div>
        ))}

        {/* More questions */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-samay-navy/10 pt-7">

          <p className="text-[11px] text-slate-500">
            Looking for more detailed information?
          </p>

          <Link
            href="/faq"
            className="group inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.15em] text-samay-teal"
          >
            Browse the FAQ centre
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>

      </div>

      {/* Booking and support panel */}
      <aside className="space-y-5 lg:sticky lg:top-28">

        {/* Booking panel */}
        <div className="relative overflow-hidden rounded-[25px] bg-samay-navy p-7 shadow-[0_22px_55px_rgba(8,39,71,0.13)] md:p-8">

          <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full border border-white/[0.08]" />
          <div className="pointer-events-none absolute -right-8 -top-12 h-36 w-36 rounded-full border border-white/[0.08]" />

          <div className="relative">

            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-[#80d5ca]">
                <HeartHandshake size={21} strokeWidth={1.5} />
              </div>

              <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/40">
                PERSONAL ASSISTANCE
              </span>
            </div>

            <h3 className="mt-8 text-[27px] font-semibold leading-[1.15] tracking-[-0.05em] text-white">
              A little help can make a difference.
            </h3>

            <p className="mt-4 text-[12px] leading-[2] text-white/60">
              Arrange practical hospital assistance for yourself
              or someone you love with a CareBuddy.
            </p>

            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 flex min-h-[54px] items-center justify-between rounded-full bg-samay-teal px-5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-white hover:text-samay-navy"
            >
              Book a CareBuddy

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-all group-hover:bg-samay-navy/10">
                <ArrowUpRight size={16} />
              </span>
            </a>

          </div>
        </div>

        {/* Contact support */}
        <div className="rounded-[22px] border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(8,39,71,0.025)]">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-samay-mint text-samay-teal">
              <MessageCircle size={18} />
            </div>

            <div>
              <p className="text-[13px] font-bold text-samay-navy">
                Need personal assistance?
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Speak with our team.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-samay-teal"
          >
            Contact Samay Care
            <ArrowUpRight size={15} />
          </Link>

        </div>

        {/* Service boundary reassurance */}
        <div className="flex items-start gap-3 rounded-[18px] bg-samay-mint/60 p-5">
          <ShieldCheck size={18} className="mt-0.5 shrink-0 text-samay-teal" />

          <p className="text-[10px] leading-[1.9] text-slate-600">
            Samay Care provides practical, non-clinical assistance.
            It does not replace doctors, hospitals, nursing services
            or emergency medical care.
          </p>
        </div>

      </aside>

    </div>
  </div>
</section>





      {/* ================= FINAL CTA ================= */}

      <CTA title="You may not be able to be there. Your loved one doesn't have to be alone." />
    </main>
  );
}
