import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock3,
  Coffee,
  FileText,
  HeartHandshake,
  Hospital,
  House,
  Info,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  X,
} from "lucide-react";
import CTA from "@/components/CTA";

const bookingUrl = "https://care.samaycare.com";

export const metadata: Metadata = {
  title: "Premium Surgery Care & Hospital Assistance in Delhi NCR | Samay Care",
  description:
    "Support for planned surgery journeys in Delhi NCR. A trained, verified CareBuddy assists with hospital admission, paperwork, billing and insurance follow-ups, errands and family updates.",
  keywords: [
    "Premium Surgery Care Delhi NCR",
    "Hospital assistance Delhi NCR",
    "Surgery patient assistance",
    "Hospital companion service",
    "CareBuddy",
    "Surgery assistance Delhi",
    "Hospital assistance Gurugram",
    "Hospital assistance Noida",
  ],
  alternates: {
    canonical: "/services/surgery-care",
  },
  openGraph: {
    title: "Premium Surgery Care | Samay Care",
    description:
      "You care for your loved one. We coordinate the hospital hassles.",
    url: "https://samaycare.com/services/surgery-care",
    type: "website",
  },
};

const packages = [
  {
    name: "3-Day Essential Care",
    days: "3 days",
    hours: "8 hours / day",
    total: "24 hours",
    price: "₹4,999",
    description: "Practical assistance for a shorter planned hospital stay.",
    featured: false,
  },
  {
    name: "3-Day Extended Care",
    days: "3 days",
    hours: "12 hours / day",
    total: "36 hours",
    price: "₹7,999",
    description: "More hours of assistance throughout each hospital day.",
    featured: true,
  },
  {
    name: "5-Day Essential Care",
    days: "5 days",
    hours: "8 hours / day",
    total: "40 hours",
    price: "₹6,999",
    description: "Consistent assistance across a longer hospital stay.",
    featured: false,
  },
  {
    name: "5-Day Extended Care",
    days: "5 days",
    hours: "12 hours / day",
    total: "60 hours",
    price: "₹9,999",
    description: "The longest package, with more daily assistance hours.",
    featured: false,
  },
];

const journey = [
  {
    number: "01",
    title: "Before Admission",
    description:
      "Choose a package and a start date on the booking portal. Bookings need at least 4 hours' notice.",
    icon: FileText,
  },
  {
    number: "02",
    title: "During Hospital Stay",
    description:
      "Your CareBuddy stays with the patient for the booked hours, helping with paperwork, errands, company and hospital coordination.",
    icon: Hospital,
  },
  {
    number: "03",
    title: "Discharge",
    description:
      "Your CareBuddy follows up with the hospital's billing, insurance/TPA and discharge desks, and keeps your family updated.",
    icon: CheckCircle2,
  },
  {
    number: "04",
    title: "Back Home",
    description:
      "We can help you plan pickup and drop-off for the journey home. Travel itself is arranged and paid for by you.",
    icon: House,
  },
];

const supportItems = [
  {
    icon: FileText,
    title: "Admission & paperwork",
    text: "Assistance with admission desk formalities and hospital paperwork.",
  },
  {
    icon: Wallet,
    title: "Billing & insurance follow-ups",
    text: "Follow-ups with billing, insurance and TPA desks.",
  },
  {
    icon: Hospital,
    title: "Ward movement assistance",
    text: "Help navigating the hospital when the patient moves between wards.",
  },
  {
    icon: Users,
    title: "Company during the stay",
    text: "A CareBuddy stays with the patient during the booked hours.",
  },
  {
    icon: HeartHandshake,
    title: "Everyday errands",
    text: "Practical errands connected with the hospital stay.",
  },
  {
    icon: CheckCircle2,
    title: "Family updates",
    text: "Updates throughout the stay, helping family members stay informed.",
  },
];

const included = [
  "Admission desk and paperwork",
  "Follow-ups with hospital billing desks",
  "Insurance and TPA desk follow-ups",
  "Discharge desk follow-ups",
  "Help when the patient moves between wards",
  "Errands and company during the hospital stay",
  "Updates to the family throughout",
];

const excluded = [
  "Clinical care, nursing and medical decisions",
  "Medicines or medical advice",
  "Travel, vehicle, ambulance or driver",
  "Hospital charges and medical bills",
  "Guarantees of bed availability or admission",
  "Guarantees of insurance or TPA approval",
  "Control over discharge timing or clinical priority",
];

const benefits = [
  {
    icon: HeartHandshake,
    title: "Human assistance",
    text: "A real person at the hospital, not a helpline.",
  },
  {
    icon: Clock3,
    title: "Structured support",
    text: "Fixed days, fixed hours and a clear list of inclusions.",
  },
  {
    icon: Users,
    title: "Family convenience",
    text: "Updates through the stay, so families can focus on their loved one.",
  },
  {
    icon: ShieldCheck,
    title: "Clear boundaries",
    text: "Non-clinical by design. Hospital staff make every medical decision.",
  },
];

const bookingSteps = [
  {
    number: "01",
    title: "Choose a package",
    text: "Pick 3 or 5 days, and 8 or 12 hours a day.",
  },
  {
    number: "02",
    title: "Sign in and book on the portal",
    text: "Booking and payment happen on care.samaycare.com, where you sign in first. GST is added at checkout.",
  },
  {
    number: "03",
    title: "Your CareBuddy stays with the patient",
    text: "Every booked day, for the booked hours, at the hospital.",
  },
  {
    number: "04",
    title: "Your family stays informed",
    text: "You receive updates throughout, so you are not guessing from a distance.",
  },
];

const goodieBag = [
  {
    icon: Coffee,
    title: "Tea & Coffee Voucher",
    detail: "₹599 face value",
  },
  {
    icon: Sparkles,
    title: "Welcome Kit",
    detail: "Fruit basket and a book",
  },
  {
    icon: HeartHandshake,
    title: "Get Well Soon Kit",
    detail: "A thoughtful addition to your package",
  },
];

const faqs = [
  {
    question: "What is Premium Surgery Care?",
    answer:
      "Premium Surgery Care is a Samay Care assistance package for a planned hospital stay. A CareBuddy, a trained, verified, non-clinical healthcare assistance professional, stays with the patient at the hospital for 8 or 12 hours a day, on 3 or 5 consecutive days. It covers non-clinical help only: the admission desk, paperwork, follow-ups, errands, company and family updates.",
  },
  {
    question: "What is included, and what is not?",
    answer:
      "Included: admission desk and paperwork; follow-ups with the hospital's billing, insurance/TPA and discharge desks; help when the patient is moved between wards; errands and company; and updates to the family. Not included: clinical care and medical decisions, travel, hospital charges, or any outcome the hospital or insurer controls.",
  },
  {
    question: "How is a CareBuddy different from a nurse?",
    answer:
      "A CareBuddy does non-clinical tasks only. The hospital's nurses and doctors do all clinical care and make every medical decision.",
  },
  {
    question: "Does the CareBuddy give medicines or medical advice?",
    answer:
      "No. A CareBuddy does not give medicines, take part in clinical care or give medical advice. Those responsibilities stay with the hospital's own staff.",
  },
  {
    question: "What is the difference between 8 and 12 hours a day?",
    answer:
      "It is how long the CareBuddy stays with the patient each day. Essential packages cover 8 hours a day, while Extended packages cover 12 hours a day.",
  },
  {
    question: "What is the difference between 3 and 5 days?",
    answer:
      "The package duration is either 3 or 5 consecutive days. You can choose 8 or 12 hours of assistance per day, depending on the package.",
  },
  {
    question: "Is GST included in the price?",
    answer:
      "No. The listed prices are before GST. 18% GST is added at checkout.",
  },
  {
    question: "What is in the Goodie Bag?",
    answer:
      "Every Surgery Care package includes the same complimentary Goodie Bag: a Tea & Coffee Voucher with ₹599 face value, a Welcome Kit with a fruit basket and a book, and a Get Well Soon Kit.",
  },
  {
    question: "Is travel to the hospital included?",
    answer:
      "No. You arrange and pay for travel to and from the hospital. The package does not include a vehicle, an ambulance or a driver.",
  },
  {
    question: "Which cities is it available in?",
    answer:
      "Premium Surgery Care is currently available at hospitals across Delhi NCR. No other region is live yet. Bookings need at least 4 hours' notice.",
  },
  {
    question: "What happens if I cancel?",
    answer:
      "The cancellation refund tiers are: 1 day or more before the start, full refund; 4 hours to 1 day before, 50% refund; less than 4 hours before, 25% refund; once the start time has passed, no refund. Unused days after the start time are not refunded. Please check the live Refund & Cancellation Policy for the applicable terms.",
  },
  {
    question: "Do you guarantee a bed, admission or insurance approval?",
    answer:
      "No. A CareBuddy follows up with the hospital's desks, but bed availability or allocation, admission, insurance/TPA approval, claim payment, estimate accuracy, discharge timing and clinical priority are decided by the hospital or insurer. We cannot promise them.",
  },
];

function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className={`h-px w-9 ${light ? "bg-[#72d0c6]" : "bg-[#079f9d]"}`} />
      <span
        className={`text-[10px] font-bold uppercase tracking-[0.26em] ${
          light ? "text-[#8ed8d1]" : "text-[#078d8b]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

export default function SurgeryCarePage() {
  return (
    <main className="overflow-hidden bg-[#f8faf8] text-[#203244]">
      {/* =====================================================
    HERO — PREMIUM SURGERY CARE
===================================================== */}

      <section className="relative isolate overflow-hidden bg-[#f8faf8] text-[#082747]">
        {/* BACKGROUND DECORATION */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-40 -top-40 h-[650px] w-[650px] rounded-full bg-[#079f9d]/[0.07] blur-[130px]" />
          <div className="absolute -bottom-48 -left-40 h-[550px] w-[550px] rounded-full bg-[#eaf5f3] blur-[120px]" />
          <div className="absolute right-[25%] top-20 h-64 w-64 rounded-full bg-white blur-[100px]" />
        </div>

        <div className="relative mx-auto grid max-w-[1480px] items-center gap-14 px-6 pb-20 pt-28 md:px-12 md:pb-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-20 lg:pb-32">
          {/* LEFT CONTENT */}
          <div className="relative z-10">
            <Eyebrow>Premium Surgery Care</Eyebrow>

            <p className="mb-7 mt-8 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#71808d] md:text-xs">
              HOME <span className="mx-3 text-[#079f9d]">/</span>
              HOSPITAL <span className="mx-3 text-[#079f9d]">/</span>
              BACK HOME
            </p>

            <h1 className="max-w-5xl text-[clamp(3rem,6.5vw,6rem)] font-semibold leading-[1.04] tracking-[-0.06em] text-[#082747]">
              You care for your loved one.
              <span className="mt-3 block font-medium text-[#079f9d]">
                We take care of the details.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-[#71808d] md:text-lg md:leading-9">
              A CareBuddy stays with the patient at the hospital for 8 or 12
              hours a day, on 3 or 5 consecutive days, helping with admission,
              paperwork, follow-ups and practical hospital tasks.
            </p>

            {/* CTA BUTTONS */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#packages"
                className="group inline-flex min-h-[58px] items-center justify-center gap-8 rounded-full bg-[#079f9d] px-8 text-[10px] font-bold uppercase tracking-[0.18em] text-white shadow-lg shadow-[#079f9d]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#082747]"
              >
                Explore packages
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-[58px] items-center justify-center gap-5 rounded-full border border-[#082747]/15 bg-white px-8 text-[10px] font-bold uppercase tracking-[0.18em] text-[#082747] transition-all duration-300 hover:-translate-y-1 hover:border-[#079f9d] hover:text-[#079f9d]"
              >
                Speak with our team
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* SERVICE HIGHLIGHTS */}
            <div className="mt-14 grid max-w-3xl grid-cols-1 gap-5 border-t border-[#082747]/10 pt-8 sm:grid-cols-3 sm:gap-8">
              {[
                { icon: ShieldCheck, label: "Trained & verified CareBuddies" },
                { icon: Clock3, label: "8 or 12 hours daily" },
                { icon: Hospital, label: "Available across Delhi NCR" },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eaf5f3]">
                      <Icon size={18} className="text-[#079f9d]" />
                    </div>

                    <span className="text-[10px] font-semibold uppercase leading-5 tracking-[0.1em] text-[#526474]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative mx-auto w-full max-w-[550px] lg:ml-auto">
            <div className="absolute -inset-4 rounded-[2.5rem] border border-[#079f9d]/15" />
            <div className="absolute -inset-8 rounded-[3rem] border border-[#082747]/[0.05]" />

            <div className="relative min-h-[480px] aspect-[4/4.8] overflow-hidden rounded-[2rem] bg-[#eaf5f3] shadow-[0_35px_100px_rgba(8,39,71,0.14)]">
              <Image
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=85&w=2200&auto=format&fit=crop"
                alt="A calm healthcare environment"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover object-center transition-transform duration-[1500ms] hover:scale-105"
              />

              {/* IMAGE OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#061f35]/85 via-[#061f35]/10 to-transparent" />

              {/* IMAGE CAPTION */}
              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10">
                <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#9ce2d8]">
                  A more considered hospital experience
                </p>

                <h2 className="mt-4 max-w-sm text-3xl font-semibold leading-[1.12] tracking-[-0.045em] text-white md:text-4xl">
                  Support through the moments that matter.
                </h2>

                <p className="mt-4 max-w-sm text-xs leading-6 text-white/70">
                  Practical, non-clinical assistance for the moments around a
                  planned hospital stay.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM INFORMATION BAR */}
        <div className="relative border-t border-[#082747]/10">
          <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-5 px-6 py-5 md:px-12 lg:px-20">
            <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#71808d]">
              Planned hospital stays. Thoughtful practical assistance.
            </p>

            <p className="flex items-center gap-2 text-[10px] font-semibold text-[#082747]">
              <span className="h-2 w-2 rounded-full bg-[#079f9d]" />
              Currently serving Delhi NCR
            </p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-16 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto grid max-w-[1480px] items-center gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24">
          <div className="relative pb-8 pr-6 md:pr-10">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#eaf5f3]">
              <Image
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=85&w=1200&auto=format&fit=crop"
                alt="Healthcare assistance in a hospital environment"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-1 right-0 max-w-[250px] bg-[#079f9d] p-7 text-white shadow-2xl md:p-8">
              <HeartHandshake size={26} strokeWidth={1.5} />
              <p className="mt-5 text-xl font-semibold leading-snug">
                You stay close to your loved one.
              </p>
              <p className="mt-3 text-xs leading-6 text-white/75">
                We help with the practical tasks around the hospital stay.
              </p>
            </div>
            <span className="absolute -left-4 top-10 hidden h-28 w-1 bg-[#079f9d] md:block" />
          </div>

          <div className="lg:pl-3">
            <Eyebrow>Thoughtful support, when it matters</Eyebrow>
            <h2 className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-6xl">
              A hospital stay involves more than the surgery.
            </h2>
            <p className="mt-8 text-sm leading-8 text-[#687988] md:text-base">
              A planned hospital stay brings together admission formalities,
              paperwork, billing, insurance follow-ups, ward movements and
              discharge coordination. These practical responsibilities can
              become difficult for families to manage while supporting a loved
              one.
            </p>
            <p className="mt-5 text-sm leading-8 text-[#687988] md:text-base">
              Premium Surgery Care provides structured, non-clinical hospital
              assistance. A trained, verified CareBuddy stays with the patient
              at the hospital for the booked hours and helps coordinate the
              practical side of the stay.
            </p>
            <div className="mt-9 border-l-2 border-[#079f9d] py-2 pl-6">
              <p className="text-lg font-medium leading-8 text-[#082747] md:text-xl">
                A real person at the hospital, helping with the tasks that take
                time and attention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="relative overflow-hidden bg-[#f8faf8] px-6 py-16 md:px-12 md:py-16 lg:px-20">
        {/* Soft background accents */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-[#079f9d]/[0.08]" />
        <div className="pointer-events-none absolute -right-20 top-10 h-[320px] w-[320px] rounded-full bg-[#eaf5f3] blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-white blur-[100px]" />

        <div className="relative mx-auto max-w-[1480px]">
          {/* Section heading */}
          <div className="max-w-3xl">
            <Eyebrow>Practical support for families</Eyebrow>

            <h2 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-5xl lg:text-6xl">
              More support for the things around the hospital stay.
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-[#71808d] md:text-base">
              When family members cannot be everywhere at once, a CareBuddy can
              help manage the practical details at the hospital, offering an
              additional layer of support throughout the journey.
            </p>
          </div>

          {/* Support cards */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {supportItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-[#e6eeeb] bg-white p-7 shadow-[0_8px_30px_rgba(8,39,71,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b8ded8] hover:shadow-[0_18px_45px_rgba(8,39,71,0.07)] md:p-9"
                >
                  {/* Number */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.18em] text-[#a0b0b7]">
                      0{index + 1}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf5f3] transition-colors duration-300 group-hover:bg-[#d9efeb]">
                      <Icon
                        size={23}
                        strokeWidth={1.6}
                        className="text-[#079f9d] transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="mt-9 text-lg font-semibold tracking-[-0.025em] text-[#082747] md:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#71808d]">
                    {item.text}
                  </p>

                  {/* Bottom accent */}
                  <div className="mt-8 h-[2px] w-10 rounded-full bg-[#079f9d]/50 transition-all duration-300 group-hover:w-16 group-hover:bg-[#079f9d]" />
                </article>
              );
            })}
          </div>

          {/* Supporting note */}
          <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-[#dcebe7] bg-[#eaf5f3]/70 px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
            <p className="max-w-2xl text-sm leading-7 text-[#526474]">
              Thoughtful, practical assistance that helps families navigate the
              everyday details of a hospital visit.
            </p>

            <span className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-wide text-[#079f9d]">
              <span className="h-2 w-2 rounded-full bg-[#079f9d]" />
              Non-clinical assistance
            </span>
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="px-6 py-16 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto max-w-[1480px]">
          <div className="mx-auto max-w-xl justify-center text-center">
            <Eyebrow>From home to hospital and back home</Eyebrow>
            <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-6xl">
              Support across your hospital journey.
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#71808d] md:text-base">
              A clear process that helps you plan the assistance around your
              hospital stay.
            </p>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.number}
                  className="group relative border border-[#e3eae6] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#079f9d] hover:shadow-[0_24px_60px_rgba(8,39,71,0.08)] md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.2em] text-[#079f9d]">
                      {item.number}
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center bg-[#eaf5f3] text-[#079f9d] transition-colors group-hover:bg-[#082747] group-hover:text-white">
                      <Icon size={21} strokeWidth={1.5} />
                    </div>
                  </div>
                  <h3 className="mt-10 text-xl font-semibold text-[#082747]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#71808d]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex items-start gap-4 border border-[#dcebe7] bg-[#eaf5f3] p-6">
            <Info size={19} className="mt-0.5 shrink-0 text-[#079f9d]" />
            <p className="text-xs leading-7 text-[#536b6a]">
              Travel to and from the hospital is arranged and paid for by the
              family. The package does not include a vehicle, ambulance or
              driver.
            </p>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section
        id="packages"
        className="scroll-mt-24 bg-[#edf5f2] px-6 py-16 md:px-12 md:py-16 lg:px-20"
      >
        <div className="mx-auto max-w-[1480px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Choose your support</Eyebrow>
              <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-6xl">
                The right support for your hospital stay.
              </h2>
              <p className="mt-6 text-sm leading-8 text-[#71808d] md:text-base">
                Choose between 3-day and 5-day packages, with 8 or 12 hours of
                CareBuddy assistance each day.
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs font-medium text-[#60746f]">
              <Clock3 size={17} className="text-[#079f9d]" />
              Minimum 4 hours&apos; advance notice
            </div>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {packages.map((item, index) => (
              <article
                key={item.name}
                className={`relative flex flex-col overflow-hidden border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(8,39,71,0.12)] md:p-8 ${
                  item.featured
                    ? "border-[#079f9d] bg-[#082747] text-white shadow-[0_20px_55px_rgba(8,39,71,0.12)]"
                    : "border-[#dce7e1] bg-white text-[#082747]"
                }`}
              >
                {item.featured && (
                  <div className="absolute right-0 top-0 bg-[#079f9d] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
                    Popular choice
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                      item.featured ? "text-[#72d0c6]" : "text-[#079f9d]"
                    }`}
                  >
                    {item.days}
                  </span>
                  <span
                    className={`text-[10px] tracking-[0.15em] ${
                      item.featured ? "text-white/40" : "text-[#a1b0aa]"
                    }`}
                  >
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-7 min-h-[58px] text-xl font-semibold leading-snug">
                  {item.name}
                </h3>
                <p
                  className={`mt-3 min-h-[48px] text-xs leading-6 ${
                    item.featured ? "text-white/60" : "text-[#71808d]"
                  }`}
                >
                  {item.description}
                </p>

                <div
                  className={`my-7 h-px ${
                    item.featured ? "bg-white/15" : "bg-[#e5ece7]"
                  }`}
                />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-xs ${
                        item.featured ? "text-white/55" : "text-[#71808d]"
                      }`}
                    >
                      Daily assistance
                    </span>
                    <span className="text-sm font-semibold">{item.hours}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-xs ${
                        item.featured ? "text-white/55" : "text-[#71808d]"
                      }`}
                    >
                      Total hours
                    </span>
                    <span className="text-sm font-semibold">{item.total}</span>
                  </div>
                </div>

                <div className="mt-9">
                  <p
                    className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                      item.featured ? "text-white/50" : "text-[#71808d]"
                    }`}
                  >
                    Assistance fee
                  </p>
                  <p className="mt-2 text-[2.7rem] font-semibold tracking-[-0.06em]">
                    {item.price}
                  </p>
                  <p
                    className={`mt-2 text-[11px] ${
                      item.featured ? "text-white/50" : "text-[#71808d]"
                    }`}
                  >
                    + 18% GST at checkout
                  </p>
                </div>

                <Link
                  href={bookingUrl}
                  className={`mt-8 inline-flex min-h-[54px] items-center justify-center gap-3 px-5 text-[10px] font-bold uppercase tracking-[0.15em] transition-colors ${
                    item.featured
                      ? "bg-[#079f9d] text-white hover:bg-white hover:text-[#082747]"
                      : "bg-[#082747] text-white hover:bg-[#079f9d]"
                  }`}
                >
                  Book this package
                  <ArrowUpRight size={15} />
                </Link>
              </article>
            ))}
          </div>

          <p className="mt-7 text-xs leading-6 text-[#71808d]">
            All prices shown are Samay Care assistance fees before GST. 18% GST
            is added at checkout. Hospital charges are paid directly to the
            hospital.
          </p>
        </div>
      </section>

      {/* GOODIE BAG */}
      <section className="px-6 py-16 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto grid max-w-[1480px] items-center gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden bg-[#eaf5f3]">
              <Image
                src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=85&w=1400&auto=format&fit=crop"
                alt="A thoughtful welcome gift arrangement"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-5 hidden border border-[#dce7e1] bg-white p-6 shadow-xl md:block">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#079f9d]">
                Included with every package
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-[#082747]">
                A thoughtful extra.
              </p>
            </div>
          </div>

          <div>
            <Eyebrow>A little extra care</Eyebrow>
            <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-6xl">
              A thoughtful welcome, from us to you.
            </h2>
            <p className="mt-7 text-sm leading-8 text-[#71808d] md:text-base">
              Every 3-day and 5-day Surgery Care package comes with the same
              complimentary Goodie Bag.
            </p>

            <div className="mt-10 divide-y divide-[#e4ebe6]">
              {goodieBag.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-5 py-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#eaf5f3] text-[#079f9d]">
                      <Icon size={21} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#082747]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#71808d]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* INCLUSIONS */}
      <section className="relative overflow-hidden bg-[#f8faf8] px-6 py-16 md:px-12 md:py-16 lg:px-20">
        {/* Background accents */}
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#eaf5f3] blur-[100px]" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full border border-[#079f9d]/[0.08]" />

        <div className="relative mx-auto max-w-[1480px]">
          {/* Heading */}
          <div className="max-w-3xl">
            <Eyebrow>Clear from the start</Eyebrow>

            <h2 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-5xl lg:text-6xl">
              Know exactly what your package covers.
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-[#71808d] md:text-base">
              We believe good assistance starts with clear expectations. Here is
              what is included in your package and what remains outside the
              scope of our service.
            </p>
          </div>

          {/* Included and excluded cards */}
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {/* INCLUDED */}
            <div className="rounded-2xl border border-[#dcebe5] bg-white p-7 shadow-[0_10px_35px_rgba(8,39,71,0.04)] md:p-10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e5f5ee] text-[#15965f]">
                  <Check size={23} strokeWidth={2.5} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#15965f]">
                    Part of your package
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight text-[#082747]">
                    Included
                  </h3>
                </div>
              </div>

              <div className="mt-8 h-px bg-[#edf2ef]" />

              <ul className="mt-8 space-y-5">
                {included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 text-sm leading-7 text-[#526474]"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e5f5ee]">
                      <Check
                        size={14}
                        strokeWidth={2.8}
                        className="text-[#15965f]"
                      />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 rounded-xl bg-[#f1f8f5] px-5 py-4">
                <p className="text-xs leading-6 text-[#527267]">
                  Practical assistance included as described in your selected
                  package and confirmed booking.
                </p>
              </div>
            </div>

            {/* NOT INCLUDED */}
            <div className="rounded-2xl border border-[#f0e2df] bg-white p-7 shadow-[0_10px_35px_rgba(8,39,71,0.04)] md:p-10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fff0ee] text-[#df625b]">
                  <X size={23} strokeWidth={2.5} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d45e57]">
                    Outside the service
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight text-[#082747]">
                    Not included
                  </h3>
                </div>
              </div>

              <div className="mt-8 h-px bg-[#f3eae8]" />

              <ul className="mt-8 space-y-5">
                {excluded.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 text-sm leading-7 text-[#526474]"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#fff0ee]">
                      <X
                        size={14}
                        strokeWidth={2.8}
                        className="text-[#df625b]"
                      />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 rounded-xl bg-[#fff6f4] px-5 py-4">
                <p className="text-xs leading-6 text-[#91635f]">
                  These activities are outside the scope of Samay Care&apos;s
                  non-clinical assistance services.
                </p>
              </div>
            </div>
          </div>

          {/* Important clarification */}
          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-[#dcebe7] bg-[#eaf5f3]/70 p-6 md:p-7">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#079f9d]">
              <Info size={20} />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-[#082747]">
                Important to know
              </h4>
              <p className="mt-2 max-w-5xl text-xs leading-7 text-[#647783] md:text-sm">
                CareBuddies provide non-clinical assistance only. All clinical
                care and medical decisions remain with the hospital&apos;s
                doctors and nurses. Samay Care does not guarantee outcomes
                controlled by the hospital or insurer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY SAMAY CARE */}
      <section className="px-6 py-16 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto max-w-[1480px]">
          <div className="mx-auto max-w-xl justify-center text-center">
            <Eyebrow>Why Samay Care</Eyebrow>
            <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-6xl">
              Human assistance. Structured support.
            </h2>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group border border-[#e3eae6] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#079f9d] hover:shadow-[0_20px_55px_rgba(8,39,71,0.07)] md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={25}
                      strokeWidth={1.5}
                      className="text-[#079f9d]"
                    />
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-[#b2c1bb]">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-9 text-lg font-semibold text-[#082747]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#71808d]">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section className="bg-[#eaf5f3] px-6 py-16 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto grid max-w-[1480px] gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>How booking works</Eyebrow>
            <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-6xl">
              Four simple steps to arrange assistance.
            </h2>
            <p className="mt-7 text-sm leading-8 text-[#71808d] md:text-base">
              The website explains the service. All booking and payment happen
              on the Samay Care booking portal.
            </p>
            <Link
              href={bookingUrl}
              className="mt-9 inline-flex min-h-[56px] items-center gap-6 bg-[#082747] px-7 text-[10px] font-bold uppercase tracking-[0.17em] text-white transition-colors hover:bg-[#079f9d]"
            >
              Visit booking portal
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="border-t border-[#cbded8]">
            {bookingSteps.map((item) => (
              <div
                key={item.number}
                className="grid grid-cols-[48px_1fr] gap-5 border-b border-[#cbded8] py-8 md:grid-cols-[65px_1fr] md:gap-7"
              >
                <span className="pt-1 text-sm font-bold tracking-wider text-[#079f9d]">
                  {item.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[#082747] md:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#71808d]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="px-6 py-20 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto flex max-w-[1480px] flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <Eyebrow>Current availability</Eyebrow>
            <h2 className="text-3xl font-semibold tracking-[-0.045em] text-[#082747] md:text-5xl">
              Now available across Delhi NCR.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#71808d] md:text-base">
              Premium Surgery Care is currently available at hospitals across
              Delhi NCR. No other region is live yet. Bookings need at least 4
              hours&apos; notice.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:min-w-[440px]">
            {["Delhi", "Gurugram", "Noida", "Faridabad"].map((city) => (
              <div
                key={city}
                className="border border-[#e3eae6] bg-[#f8faf8] px-4 py-6 text-center transition-colors hover:border-[#079f9d]"
              >
                <CheckCircle2
                  size={18}
                  className="mx-auto mb-3 text-[#079f9d]"
                />
                <span className="text-xs font-semibold text-[#082747]">
                  {city}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-6 py-16 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto grid max-w-[1480px] gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Questions, answered</Eyebrow>
            <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#082747] md:text-6xl">
              Everything you need to know.
            </h2>
            <p className="mt-7 text-sm leading-8 text-[#71808d]">
              Find answers about packages, assistance, booking, availability and
              what to expect from Premium Surgery Care.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#078d8b] transition-colors hover:text-[#082747]"
            >
              Still have questions?
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="border-t border-[#e4eae6]">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group border-b border-[#e4eae6]"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-left text-sm font-semibold text-[#082747] marker:hidden md:py-7 md:text-base [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#dce8e3] text-[#079f9d] transition-all group-open:rotate-45 group-open:border-[#079f9d] group-open:bg-[#079f9d] group-open:text-white">
                    <span className="text-xl font-light leading-none">+</span>
                  </span>
                </summary>
                <div className="max-w-2xl pb-7 pr-10 text-sm leading-7 text-[#71808d]">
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
