
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  FlaskConical,
  HeartHandshake,
  LogOut,
  MapPin,
  MessageCircle,
  Pill,
  Plus,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "IPD Assistance in Delhi NCR | Samay Care",
  description:
    "Navigate the non-clinical parts of a hospital stay with Samay Care IPD Assistance. A trained, verified CareBuddy helps coordinate admission, departments, reports, family updates, discharge and follow-up.",
  keywords: [
    "IPD Assistance Delhi NCR",
    "Hospital Stay Assistance",
    "Inpatient Assistance",
    "Hospital CareBuddy",
    "Patient Family Coordination",
    "Hospital Admission Assistance",
    "Discharge Assistance Delhi NCR",
  ],
  alternates: {
    canonical: "/services/ipd-assistance",
  },
  openGraph: {
    title: "IPD Assistance | Samay Care",
    description:
      "One person on the ground. A family that stays connected. Discover non-clinical assistance for the hospital journey.",
    url: "https://samaycare.com/services/ipd-assistance",
    type: "website",
  },
};

const bookingUrl = "https://care.samaycare.com";

const journey = [
  {
    number: "01",
    title: "Admission",
    description:
      "Navigate admission formalities and the initial hospital processes.",
    icon: ClipboardCheck,
    tag: "Practical assistance",
  },
  {
    number: "02",
    title: "Room & departments",
    description:
      "Find your way around rooms, departments and hospital counters.",
    icon: Building2,
    tag: "Practical assistance",
  },
  {
    number: "03",
    title: "Diagnostics",
    description:
      "Navigate diagnostic departments and coordinate practical steps around tests.",
    icon: FlaskConical,
    tag: "Practical assistance",
  },
  {
    number: "04",
    title: "Consultations",
    description:
      "The hospital team manages consultations and all clinical decisions.",
    icon: Stethoscope,
    tag: "Hospital-led",
  },
  {
    number: "05",
    title: "Pharmacy",
    description:
      "Coordinate practical pharmacy-related tasks as part of the journey.",
    icon: Pill,
    tag: "Practical assistance",
  },
  {
    number: "06",
    title: "Reports",
    description:
      "Help coordinate collection of relevant reports and documents.",
    icon: FileText,
    tag: "Practical assistance",
  },
  {
    number: "07",
    title: "Family updates",
    description:
      "Share agreed journey updates with designated family members.",
    icon: Bell,
    tag: "With consent",
  },
  {
    number: "08",
    title: "Discharge",
    description:
      "Navigate discharge formalities, documentation and practical next steps.",
    icon: LogOut,
    tag: "Practical assistance",
  },
  {
    number: "09",
    title: "Follow-up",
    description:
      "Keep track of follow-up requirements communicated by the hospital.",
    icon: CalendarClock,
    tag: "Coordination",
  },
];

const supportAreas = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Admission assistance",
    description:
      "Practical assistance with admission formalities and navigating the initial hospital processes.",
  },
  {
    number: "02",
    icon: Building2,
    title: "Room & department coordination",
    description:
      "Help navigate hospital rooms, departments, counters and the next required steps.",
  },
  {
    number: "03",
    icon: FlaskConical,
    title: "Diagnostic coordination",
    description:
      "Assistance navigating diagnostic departments and coordinating practical steps around tests.",
  },
  {
    number: "04",
    icon: Pill,
    title: "Pharmacy-related coordination",
    description:
      "Help coordinate practical pharmacy-related tasks as part of the hospital journey.",
  },
  {
    number: "05",
    icon: FileText,
    title: "Reports & documentation",
    description:
      "Coordinate the collection of relevant reports and help organise practical documentation.",
  },
  {
    number: "06",
    icon: Bell,
    title: "Family communication",
    description:
      "Help keep family members informed about agreed journey updates, subject to patient consent.",
  },
  {
    number: "07",
    icon: LogOut,
    title: "Discharge coordination",
    description:
      "Help navigate discharge formalities, documents and practical next steps.",
  },
  {
    number: "08",
    icon: CalendarClock,
    title: "Follow-up coordination",
    description:
      "Help keep track of follow-up requirements and the next steps communicated by the hospital.",
  },
];

const faqs = [
  {
    question: "What is IPD Assistance by Samay Care?",
    answer:
      "IPD Assistance helps patients and families navigate the practical, non-clinical aspects of a hospital stay. A CareBuddy can help coordinate admission-related formalities, hospital navigation, diagnostic-related tasks, report collection, family updates and discharge-related processes.",
  },
  {
    question: "What does a CareBuddy do during a hospital stay?",
    answer:
      "A CareBuddy provides practical, non-clinical assistance around the hospital journey. Depending on the booking and agreed requirements, this may include navigating departments, coordinating practical tasks, helping with report collection and sharing agreed updates with family members.",
  },
  {
    question: "Can a CareBuddy stay at the hospital?",
    answer:
      "The CareBuddy's availability and assistance arrangement depend on the service booking. Please confirm the required support and arrangement with the Samay Care team before booking.",
  },
  {
    question: "Can family members receive updates?",
    answer:
      "A CareBuddy can help communicate agreed updates to designated family members, subject to the patient's consent and the agreed communication arrangements. A CareBuddy does not provide medical interpretations or clinical updates.",
  },
  {
    question: "Does IPD Assistance include nursing or medical care?",
    answer:
      "No. Samay Care provides non-clinical assistance and coordination. CareBuddies do not provide nursing, diagnosis, treatment, medical advice, medication administration or clinical decision-making.",
  },
  {
    question: "Can a CareBuddy help with discharge?",
    answer:
      "A CareBuddy can help navigate practical discharge formalities, documentation and next steps. Medical discharge decisions, instructions and clearances remain the responsibility of the hospital and its authorised healthcare professionals.",
  },
  {
    question: "Can a CareBuddy help with medicines?",
    answer:
      "A CareBuddy may help coordinate pharmacy-related tasks as part of the hospital journey. Prescribing, administering and making decisions about medicines remain the responsibility of qualified healthcare professionals.",
  },
  {
    question: "Which locations are currently covered?",
    answer:
      "Samay Care is currently serving Delhi NCR, including Delhi, Gurugram, Noida and Faridabad. Other locations are coming soon and are not currently live.",
  },
  {
    question: "How do I book IPD Assistance?",
    answer:
      "You can start your booking through the Samay Care booking portal. Share the relevant hospital and assistance requirements so the team can help you understand the available service arrangement.",
  },
];

const locations = ["Delhi", "Gurugram", "Noida", "Faridabad"];

function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span
        className={`h-px w-9 ${light ? "bg-[#72d0c6]" : "bg-[#079f9d]"}`}
      />
      <span
        className={`text-[10px] font-bold uppercase tracking-[0.25em] ${
          light ? "text-[#72d0c6]" : "text-[#078d89]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <div className={centered ? "flex justify-center" : ""}>
        <Eyebrow light={light}>{eyebrow}</Eyebrow>
      </div>
      <h2
        className={`text-3xl font-semibold leading-[1.12] tracking-[-0.055em] sm:text-4xl md:text-5xl ${
          light ? "text-white" : "text-[#082747]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-6 text-sm leading-8 md:text-base ${
            light ? "text-white/55" : "text-[#71808d]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default function IPDAssistancePage() {
  return (
    <main className="overflow-hidden bg-[#f8faf8] text-[#203244]">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#061f35] text-white">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-48 h-[650px] w-[650px] rounded-full border border-white/[0.07]" />
          <div className="absolute -right-10 -top-20 h-[430px] w-[430px] rounded-full border border-white/[0.07]" />
          <div className="absolute -bottom-56 -left-40 h-[550px] w-[550px] rounded-full bg-[#079f9d]/10 blur-[100px]" />
          <div className="absolute right-[30%] top-20 h-72 w-72 rounded-full bg-[#079f9d]/10 blur-[110px]" />
          <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:72px_72px]" />
        </div>

        <div className="relative mx-auto grid max-w-[1480px] items-center gap-16 px-6 pb-20 pt-20 sm:px-10 md:pb-28 md:pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:px-16 lg:pb-32 lg:pt-32">
          <div>
            <Eyebrow light>IPD ASSISTANCE · SAMAY CARE</Eyebrow>

            <h1 className="max-w-3xl text-[43px] font-semibold leading-[1.04] tracking-[-0.065em] sm:text-5xl md:text-6xl lg:text-[72px]">
              A hospital stay is a journey.
              <span className="mt-3 block text-[#72d0c6]">
                You don&apos;t have to navigate it alone.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/65 md:text-lg">
              There is more to an inpatient stay than medical care. A
              CareBuddy can help with the practical details around the
              hospital journey, while your family stays connected.
            </p>

            <p className="mt-6 text-sm font-semibold text-white">
              One person on the ground. A family that stays connected.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href={bookingUrl}
                className="group inline-flex min-h-[58px] items-center justify-center gap-4 bg-[#079f9d] px-8 text-xs font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#082747]"
              >
                Book IPD Assistance
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <Link
                href="/carebuddy"
                className="inline-flex min-h-[58px] items-center justify-center gap-4 border border-white/25 px-8 text-xs font-bold text-white transition duration-300 hover:border-[#72d0c6] hover:text-[#72d0c6]"
              >
                Meet Your CareBuddy
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-7">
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

          {/* EDITORIAL JOURNEY VISUAL */}
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="absolute -inset-4 border border-white/10" />
            <div className="relative overflow-hidden bg-[#eaf5f3] p-5 text-[#082747] shadow-2xl sm:p-8">
              <div className="flex items-start justify-between border-b border-[#d4e5df] pb-6">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#078d89]">
                    THE IPD EXPERIENCE
                  </p>
                  <h2 className="mt-3 max-w-xs text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-3xl">
                    A more connected hospital journey.
                  </h2>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#079f9d]">
                  <HeartHandshake size={22} />
                </div>
              </div>

              <div className="relative mt-7 space-y-3">
                <div className="absolute bottom-8 left-[21px] top-8 w-px bg-[#b8d8cf]" />
                {[
                  {
                    icon: ClipboardCheck,
                    title: "Admission",
                    subtitle: "Navigate initial formalities",
                  },
                  {
                    icon: Building2,
                    title: "Hospital coordination",
                    subtitle: "Rooms, departments and practical tasks",
                  },
                  {
                    icon: FileText,
                    title: "Reports & documentation",
                    subtitle: "Coordinate relevant documents",
                  },
                  {
                    icon: Bell,
                    title: "Family updates",
                    subtitle: "Agreed updates, with consent",
                  },
                  {
                    icon: LogOut,
                    title: "Discharge & follow-up",
                    subtitle: "Navigate practical next steps",
                  },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="relative flex items-center gap-4 border border-[#dceae5] bg-white p-4 transition duration-300 hover:border-[#079f9d]/50 hover:shadow-lg"
                    >
                      <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center bg-[#eaf5f3] text-[#078d89]">
                        <Icon size={20} strokeWidth={1.7} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-[#082747]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#71808d]">
                          {item.subtitle}
                        </p>
                      </div>
                      <span className="text-[10px] font-bold tracking-widest text-[#079f9d]">
                        0{index + 1}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#d4e5df] pt-5">
                <div>
                  <p className="text-xs font-bold text-[#082747]">
                    One person on the ground
                  </p>
                  <p className="mt-1 text-[10px] text-[#71808d]">
                    Practical support throughout the journey
                  </p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#079f9d] text-white">
                  <Check size={18} />
                </div>
              </div>
            </div>

            {/* <div className="absolute -bottom-7 -left-4 hidden items-center gap-3 border border-white/10 bg-[#10395a] px-5 py-4 shadow-2xl sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#079f9d]">
                <Users size={18} />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">
                  Family connection
                </p>
                <p className="mt-1 text-[10px] text-white/55">
                  Stay informed, with consent
                </p>
              </div>
            </div> */}
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-5 px-6 py-5 sm:px-10 lg:px-16">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
              CURRENTLY SERVING DELHI NCR
            </p>
            <div className="flex flex-wrap gap-x-7 gap-y-2 text-xs font-medium text-white/75">
              {locations.map((city) => (
                <span key={city}>{city}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white px-6 py-24 sm:px-10 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1350px] items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <Eyebrow>BEYOND THE MEDICAL CARE</Eyebrow>
            <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.055em] text-[#082747] sm:text-4xl md:text-5xl">
              A hospital stay involves more than what happens in the room.
            </h2>
            <p className="mt-8 text-sm leading-8 text-[#71808d] md:text-base">
              An inpatient journey can involve admission formalities, room
              and department coordination, diagnostic-related tasks,
              reports, pharmacy coordination and discharge documentation.
            </p>
            <p className="mt-5 text-sm leading-8 text-[#71808d] md:text-base">
              When a family member cannot be physically present at every
              step, coordinating these practical details can become
              difficult.
            </p>
            <div className="mt-9 flex items-start gap-4 border-l-2 border-[#079f9d] py-2 pl-5">
              <HeartHandshake
                size={23}
                className="mt-1 shrink-0 text-[#079f9d]"
              />
              <p className="text-base font-semibold leading-7 text-[#082747]">
                A CareBuddy helps with the non-clinical journey, while your
                family stays connected.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden bg-[#eaf5f3] p-8 sm:p-10 md:p-12">
            <div className="absolute -right-14 -top-14 h-48 w-48 rounded-full border border-[#079f9d]/15" />
            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-[#079f9d]/15" />
            <div className="relative">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#078d89]">
                A MORE CONNECTED EXPERIENCE
              </p>
              <h3 className="mt-5 max-w-sm text-2xl font-semibold leading-snug tracking-tight text-[#082747]">
                One person on the ground. A family that stays connected.
              </h3>
              <div className="mt-9 space-y-7">
                {[
                  {
                    number: "01",
                    title: "On-ground assistance",
                    text: "A CareBuddy helps navigate practical hospital-related tasks.",
                  },
                  {
                    number: "02",
                    title: "Better coordination",
                    text: "Help with the many non-clinical details around a hospital stay.",
                  },
                  {
                    number: "03",
                    title: "Family connection",
                    text: "Agreed updates can help designated family members stay informed, subject to patient consent.",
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
                      <h4 className="text-base font-semibold text-[#082747]">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-7 text-[#71808d]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT AREAS */}
      <section className="bg-[#f3f8f6] px-6 py-24 sm:px-10 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1350px]">
          <div className="mb-14 grid gap-7 md:grid-cols-[1fr_0.7fr] md:items-end">
            <SectionHeading
              eyebrow="HOW YOUR CAREBUDDY HELPS"
              title="Support across the details of a hospital stay."
            />
            <p className="text-sm leading-8 text-[#71808d] md:pb-2">
              Your CareBuddy helps coordinate the practical, non-clinical
              parts of the inpatient journey, from admission through
              discharge and follow-up.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {supportAreas.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.number}
                  className="group relative overflow-hidden border border-[#e2ece7] bg-white p-7 transition duration-500 hover:-translate-y-1 hover:border-[#079f9d]/40 hover:shadow-[0_20px_55px_rgba(8,39,71,0.08)] md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center bg-[#eaf5f3] text-[#078d89] transition duration-300 group-hover:bg-[#079f9d] group-hover:text-white">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-[#c2d5ce]">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-7 text-base font-semibold leading-snug text-[#082747]">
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

      {/* NINE-STEP JOURNEY */}
      <section className="overflow-hidden bg-[#082747] px-6 py-24 text-white sm:px-10 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1480px]">
          <SectionHeading
            eyebrow="THE IPD JOURNEY"
            title="From admission to follow-up. One connected journey."
            description="A hospital stay involves many steps beyond medical care. Here is how your CareBuddy can help navigate the practical parts of the journey."
            light
            centered
          />

          <div className="relative mt-20 hidden xl:block">
            <div className="absolute left-[5.5%] right-[5.5%] top-5 h-px bg-white/20" />
            <div className="grid grid-cols-9 gap-3">
              {journey.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="relative text-center">
                    <div className="relative z-10 mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#72d0c6]/30 bg-[#079f9d] text-xs font-bold text-white shadow-[0_0_0_7px_#082747]">
                      {Number(step.number)}
                    </div>
                    <div className="mx-auto mt-7 flex h-[66px] w-[66px] items-center justify-center rounded-full border border-[#72d0c6]/25 bg-white/[0.06] text-[#72d0c6]">
                      <Icon size={25} strokeWidth={1.6} />
                    </div>
                    <h3 className="mx-auto mt-5 max-w-[130px] text-xs font-semibold leading-5 text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[11px] leading-[1.65] text-white/50">
                      {step.description}
                    </p>
                    <span className="mt-4 inline-flex border border-[#72d0c6]/20 bg-[#079f9d]/10 px-2 py-1.5 text-[9px] font-semibold text-[#72d0c6]">
                      {step.tag}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-14 grid gap-3 sm:grid-cols-2 xl:hidden">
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
                    <p className="mt-2 text-[10px] font-semibold text-[#72d0c6]">
                      {step.tag}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-20 max-w-3xl border-t border-white/15 pt-12 text-center">
            <h3 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
              A complex hospital stay. A simpler journey.
            </h3>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/55">
              With a CareBuddy on the ground and family kept informed,
              Samay Care helps reduce the non-clinical coordination burden
              around the IPD journey.
            </p>
            <p className="mt-5 text-sm font-semibold text-[#72d0c6]">
              You may not be at the hospital. You can still stay involved.
            </p>
          </div>
        </div>
      </section>

      {/* FAMILY CONNECTION */}
      <section className="bg-white px-6 py-24 sm:px-10 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="relative bg-[#eaf5f3] p-7 sm:p-9 md:p-12">
            <div className="absolute right-0 top-0 h-28 w-28 border-b border-l border-[#079f9d]/15" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#078d89]">
                  FAMILY CONNECTION
                </p>
                <MessageCircle size={22} className="text-[#079f9d]" />
              </div>

              <div className="mt-9 border border-[#dceae5] bg-white p-6 shadow-[0_15px_45px_rgba(8,39,71,0.06)] md:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf5f3] text-[#079f9d]">
                    <Users size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#082747]">
                      Your family
                    </p>
                    <p className="mt-1 text-[10px] text-[#71808d]">
                      Designated family contact
                    </p>
                  </div>
                </div>

                <div className="my-6 border-l border-dashed border-[#079f9d]/40 pl-5">
                  <div className="relative bg-[#f3f8f6] p-4">
                    <span className="absolute -left-[26px] top-5 h-3 w-3 rounded-full border-2 border-[#079f9d] bg-white" />
                    <p className="text-xs font-semibold text-[#082747]">
                      CareBuddy on the ground
                    </p>
                    <p className="mt-2 text-xs leading-6 text-[#71808d]">
                      Helps coordinate agreed non-clinical journey updates.
                    </p>
                  </div>

                  <div className="my-4 flex items-center gap-3 text-[#079f9d]">
                    <ArrowRight size={17} />
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      Agreed communication
                    </span>
                  </div>

                  <div className="relative bg-[#f3f8f6] p-4">
                    <span className="absolute -left-[26px] top-5 h-3 w-3 rounded-full border-2 border-[#079f9d] bg-white" />
                    <p className="text-xs font-semibold text-[#082747]">
                      Family stays informed
                    </p>
                    <p className="mt-2 text-xs leading-6 text-[#71808d]">
                      Designated family members receive agreed updates,
                      subject to patient consent.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 border-t border-[#e2ece7] pt-5 text-[10px] text-[#71808d]">
                  <ShieldCheck size={15} className="text-[#079f9d]" />
                  Patient consent and agreed communication arrangements
                  apply.
                </div>
              </div>
            </div>
          </div>

          <div>
            <Eyebrow>STAY CONNECTED</Eyebrow>
            <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.055em] text-[#082747] sm:text-4xl md:text-5xl">
              You may not be at the hospital. You can still stay involved.
            </h2>
            <p className="mt-8 text-sm leading-8 text-[#71808d] md:text-base">
              A hospital stay can be demanding for the patient and
              everyone involved. When family members cannot always be
              physically present, coordinating practical updates can
              become another responsibility.
            </p>
            <p className="mt-5 text-sm leading-8 text-[#71808d] md:text-base">
              With the patient&apos;s consent and agreed communication
              arrangements, a CareBuddy can help keep designated family
              members informed about relevant non-clinical journey
              updates.
            </p>
            <div className="mt-9 flex items-start gap-4 border-l-2 border-[#079f9d] py-2 pl-5">
              <HeartHandshake
                size={22}
                className="mt-1 shrink-0 text-[#079f9d]"
              />
              <p className="text-base font-semibold leading-7 text-[#082747]">
                One person on the ground. A family that stays connected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE BOUNDARIES */}
      <section className="bg-[#f3f8f6] px-6 py-24 sm:px-10 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1350px]">
          <SectionHeading
            eyebrow="CLEAR SERVICE BOUNDARIES"
            title="Practical assistance. Clearly defined."
            description="Samay Care focuses on the non-clinical coordination surrounding the hospital journey."
            centered
          />

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <div className="border border-[#dcebe5] bg-white p-8 md:p-11">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center bg-[#079f9d] text-white">
                  <Check size={22} />
                </div>
                <h3 className="text-xl font-semibold text-[#082747]">
                  What we help with
                </h3>
              </div>
              <ul className="mt-9 space-y-5">
                {[
                  "Practical admission-related coordination.",
                  "Room and department navigation.",
                  "Coordination around diagnostic-related tasks.",
                  "Pharmacy-related practical tasks.",
                  "Report collection and documentation coordination.",
                  "Agreed family updates, subject to patient consent.",
                  "Navigation of discharge formalities and follow-up steps.",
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

            <div className="border border-[#082747] bg-[#082747] p-8 text-white md:p-11">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center bg-white/10 text-[#72d0c6]">
                  <ShieldCheck size={22} />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  What we do not provide
                </h3>
              </div>
              <ul className="mt-9 space-y-5">
                {[
                  "Diagnosis or medical advice.",
                  "Nursing or clinical care.",
                  "Administering medicines or medical procedures.",
                  "Interpreting reports or test results.",
                  "Treatment decisions or medical consultations.",
                  "Emergency medical response.",
                  "Replacing hospital staff or clinical professionals.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-white/10 text-[#72d0c6]">
                      <Plus size={12} />
                    </span>
                    <span className="text-sm leading-7 text-white/70">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-7 text-[#8a98a1]">
            CareBuddies provide non-clinical assistance only. Medical
            decisions, treatment, nursing and clinical responsibilities
            remain with the hospital and qualified healthcare professionals.
          </p>
        </div>
      </section>

      {/* WHY SAMAY CARE */}
      <section className="bg-white px-6 py-24 sm:px-10 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1350px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-24">
          <div>
            <Eyebrow>WHY SAMAY CARE</Eyebrow>
            <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.055em] text-[#082747] sm:text-4xl md:text-5xl">
              Technology helps organise. People make the difference.
            </h2>
            <p className="mt-7 text-sm leading-8 text-[#71808d] md:text-base">
              Samay Care brings coordination and human assistance
              together to help patients and families navigate the
              practical details surrounding a hospital stay.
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

          <div className="grid gap-px bg-[#dce9e3] sm:grid-cols-2">
            {[
              {
                icon: Users,
                title: "Human assistance",
                text: "A real person to help with practical aspects of the hospital journey.",
              },
              {
                icon: ClipboardCheck,
                title: "Structured coordination",
                text: "Help navigate the many details involved in an inpatient stay.",
              },
              {
                icon: HeartHandshake,
                title: "Family connection",
                text: "Agreed updates can help designated family members stay informed.",
              },
              {
                icon: ShieldCheck,
                title: "Clear boundaries",
                text: "Non-clinical by design, with medical responsibilities remaining with professionals.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#f8faf8] p-7 transition-colors duration-300 hover:bg-[#eaf5f3] md:p-9"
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
      </section>

      {/* GETTING STARTED */}
      <section className="bg-[#eaf5f3] px-6 py-24 sm:px-10 md:py-28 lg:px-20">
        <div className="mx-auto max-w-[1350px]">
          <SectionHeading
            eyebrow="GETTING STARTED"
            title="Start with the support you need."
            description="Share your hospital and assistance requirements to get started with Samay Care."
            centered
          />

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Visit the booking portal",
                text: "Open the Samay Care booking portal to explore the available assistance.",
                icon: CalendarClock,
              },
              {
                number: "02",
                title: "Share your requirements",
                text: "Provide the relevant hospital and assistance details during booking.",
                icon: ClipboardCheck,
              },
              {
                number: "03",
                title: "Coordinate the journey",
                text: "The team helps clarify the service arrangement and agreed non-clinical assistance.",
                icon: HeartHandshake,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="border-t border-[#cfe2dc] pt-7"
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
              className="group inline-flex min-h-[56px] items-center justify-center gap-4 bg-[#079f9d] px-8 text-xs font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#082747]"
            >
              Start Your Booking
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:px-20">
        <div className="mx-auto flex max-w-[1350px] flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>CURRENT SERVICE AVAILABILITY</Eyebrow>
            <h2 className="text-3xl font-semibold tracking-[-0.05em] text-[#082747] md:text-4xl">
              IPD Assistance across Delhi NCR.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#71808d]">
              Samay Care is currently live across Delhi, Gurugram, Noida
              and Faridabad. Other locations are coming soon.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {locations.map((city) => (
              <div
                key={city}
                className="flex min-w-[115px] flex-col items-center border border-[#dce9e3] bg-[#f8faf8] px-5 py-6 transition duration-300 hover:border-[#079f9d]/50 hover:bg-[#eaf5f3]"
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
      <section className="bg-[#f3f8f6] px-6 py-24 sm:px-10 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <div>
            <Eyebrow>QUESTIONS & ANSWERS</Eyebrow>
            <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.055em] text-[#082747] sm:text-4xl md:text-5xl">
              Everything you need to know.
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#71808d]">
              Understand how IPD Assistance works and how a CareBuddy can
              help coordinate the practical parts of a hospital stay.
            </p>

            <div className="mt-9 border border-[#dce9e3] bg-white p-6">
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

          <div className="border-t border-[#dce9e3]">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group border-b border-[#dce9e3]"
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
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#dce9e3] text-[#079f9d] transition duration-300 group-open:rotate-45 group-open:border-[#079f9d] group-open:bg-[#079f9d] group-open:text-white">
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
      <section className="relative isolate overflow-hidden bg-[#061f35] px-6 py-24 text-white sm:px-10 md:py-32 lg:px-20">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-36 -top-44 h-[500px] w-[500px] rounded-full border border-white/[0.07]" />
          <div className="absolute -right-10 -top-20 h-[300px] w-[300px] rounded-full border border-white/[0.07]" />
          <div className="absolute -bottom-52 -left-28 h-[400px] w-[400px] rounded-full bg-[#079f9d]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[#72d0c6]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#72d0c6]">
              YOUR FAMILY. YOUR JOURNEY.
            </p>
            <span className="h-px w-9 bg-[#72d0c6]" />
          </div>

          <h2 className="text-4xl font-semibold leading-[1.06] tracking-[-0.06em] md:text-6xl">
            A complex hospital stay.
            <span className="mt-3 block text-[#72d0c6]">
              A simpler journey.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-white/60 md:text-base">
            With a CareBuddy on the ground and family kept informed,
            Samay Care helps reduce the non-clinical coordination burden
            around the IPD journey.
          </p>

          <div className="mt-11 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href={bookingUrl}
              className="group inline-flex min-h-[58px] items-center justify-center gap-4 bg-[#079f9d] px-9 text-xs font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#082747]"
            >
              Book IPD Assistance
              <ArrowUpRight size={17} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[58px] items-center justify-center gap-4 border border-white/25 px-9 text-xs font-bold text-white transition duration-300 hover:border-[#72d0c6] hover:text-[#72d0c6]"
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
