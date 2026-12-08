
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
} from "lucide-react";

export const metadata: Metadata = {
  title: "Premium Surgery Care & Hospital Patient Assistance in Delhi NCR | Samay Care",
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
    canonical: "/surgery-care",
  },
  openGraph: {
    title: "Premium Surgery Care | Samay Care",
    description:
      "You care for your loved one. We coordinate the hospital hassles.",
    url: "https://samaycare.com/surgery-care",
    type: "website",
  },
};

const bookingUrl = "https://care.samaycare.com";

const packages = [
  {
    name: "3-Day Essential Care",
    days: "3 days",
    hours: "8 hours / day",
    total: "24 hours",
    price: "₹4,999",
    featured: false,
    description: "Practical assistance for a shorter planned hospital stay.",
  },
  {
    name: "3-Day Extended Care",
    days: "3 days",
    hours: "12 hours / day",
    total: "36 hours",
    price: "₹7,999",
    featured: true,
    description: "More hours of assistance throughout each hospital day.",
  },
  {
    name: "5-Day Essential Care",
    days: "5 days",
    hours: "8 hours / day",
    total: "40 hours",
    price: "₹6,999",
    featured: false,
    description: "Consistent assistance across a longer hospital stay.",
  },
  {
    name: "5-Day Extended Care",
    days: "5 days",
    hours: "12 hours / day",
    total: "60 hours",
    price: "₹9,999",
    featured: false,
    description: "The longest package, with more daily assistance hours.",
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

export default function SurgeryCarePage() {
  return (
    <main className="overflow-hidden bg-[#f8faf8] text-[#203244]">
      {/* HERO */}
      <section className="relative min-h-[720px] bg-[#082747] lg:min-h-[790px]">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=85&w=2200&auto=format&fit=crop"
            alt="A calm and welcoming healthcare environment"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061d35] via-[#082747]/95 to-[#082747]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#082747] via-transparent to-[#082747]/20" />
        </div>

        <div className="relative mx-auto flex min-h-[720px] max-w-[1480px] items-center px-6 pb-20 pt-36 md:px-12 lg:min-h-[790px] lg:px-20">
          <div className="max-w-4xl">
            <div className="mb-9 flex items-center gap-3">
              <span className="h-px w-10 bg-[#079f9d]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8ed8d1]">
                PREMIUM SURGERY CARE
              </span>
            </div>

            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
              FROM HOME <span className="mx-2 text-[#079f9d]">→</span>
              HOSPITAL <span className="mx-2 text-[#079f9d]">→</span>
              BACK HOME
            </p>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-white sm:text-6xl lg:text-[78px]">
              You care for your loved one.
              <span className="mt-2 block font-normal text-[#72d0c6]">
                We coordinate the hospital hassles.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
              Your Surgery Journey, Supported at Every Step. A CareBuddy stays
              with the patient at the hospital for 8 or 12 hours a day, on 3
              or 5 consecutive days, helping with admission, paperwork,
              follow-ups and practical hospital tasks.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#packages"
                className="group inline-flex min-h-[58px] items-center justify-center gap-5 bg-[#079f9d] px-8 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-white hover:text-[#082747]"
              >
                View Packages
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-[58px] items-center justify-center gap-4 border border-white/30 px-8 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:border-[#079f9d] hover:text-[#72d0c6]"
              >
                Talk to Us
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-7">
              <div className="flex items-center gap-3">
                <ShieldCheck size={18} className="text-[#72d0c6]" />
                <span className="text-[10px] uppercase tracking-[0.14em] text-white/65">
                  Trained & Verified CareBuddies
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock3 size={18} className="text-[#72d0c6]" />
                <span className="text-[10px] uppercase tracking-[0.14em] text-white/65">
                  8 or 12 Hours Daily
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Hospital size={18} className="text-[#72d0c6]" />
                <span className="text-[10px] uppercase tracking-[0.14em] text-white/65">
                  Delhi NCR
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1350px] items-center gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#eaf5f3]">
              <Image
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=85&w=1200&auto=format&fit=crop"
                alt="Healthcare assistance in a hospital environment"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-7 -right-4 max-w-[235px] bg-[#079f9d] p-7 text-white shadow-xl md:-right-7">
              <HeartHandshake size={25} strokeWidth={1.5} />
              <p className="mt-5 text-xl font-semibold leading-tight">
                You stay close to your loved one.
              </p>
              <p className="mt-2 text-xs leading-6 text-white/80">
                We help with the practical hospital tasks.
              </p>
            </div>
          </div>

          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#079f9d]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#079f9d]">
                WHAT IS PREMIUM SURGERY CARE?
              </p>
            </div>

            <h2 className="max-w-xl text-4xl font-semibold leading-[1.15] tracking-[-0.045em] text-[#082747] md:text-5xl">
              A hospital stay involves more than the surgery.
            </h2>

            <p className="mt-8 text-sm leading-8 text-[#687988] md:text-base">
              A planned hospital stay brings together admission formalities,
              paperwork, billing, insurance follow-ups, ward movements and
              discharge coordination. These practical responsibilities can
              become difficult for families to manage while supporting a
              loved one.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#687988] md:text-base">
              Premium Surgery Care provides structured, non-clinical hospital
              assistance. A trained, verified CareBuddy stays with the patient
              at the hospital for the booked hours and helps coordinate the
              practical side of the stay.
            </p>

            <div className="mt-9 border-l-2 border-[#079f9d] py-1 pl-6">
              <p className="text-lg font-medium leading-8 text-[#082747] md:text-xl">
                A real person at the hospital, helping with the tasks that
                take time and attention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRACTICAL SUPPORT */}
      <section className="bg-[#082747] px-6 py-24 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto max-w-[1350px]">
          <div className="max-w-2xl">
            <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.28em] text-[#72d0c6]">
              PRACTICAL SUPPORT FOR FAMILIES
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-white md:text-5xl">
              More support for the things around the hospital stay.
            </h2>
            <p className="mt-6 text-sm leading-8 text-white/60 md:text-base">
              When family members cannot be everywhere at once, a CareBuddy
              can help manage the practical details at the hospital.
            </p>
          </div>

          <div className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {[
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
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#082747] p-8 transition-colors duration-300 hover:bg-[#10395a] md:p-9"
                >
                  <Icon size={25} strokeWidth={1.5} className="text-[#72d0c6]" />
                  <h3 className="mt-8 text-lg font-semibold text-white">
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

      {/* HOSPITAL JOURNEY */}
      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1350px]">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.28em] text-[#079f9d]">
              FROM HOME TO HOSPITAL AND BACK HOME
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#082747] md:text-5xl">
              Support across your hospital journey.
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#71808d] md:text-base">
              A clear process that helps you plan the assistance around your
              hospital stay.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="group border border-[#e3eae6] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#079f9d] hover:shadow-xl md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.2em] text-[#079f9d]">
                      {item.number}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center bg-[#eaf5f3] text-[#079f9d] transition-colors group-hover:bg-[#082747] group-hover:text-white">
                      <Icon size={21} strokeWidth={1.5} />
                    </div>
                  </div>
                  <h3 className="mt-9 text-xl font-semibold text-[#082747]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#71808d]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-start gap-3 border border-[#dcebe7] bg-[#eaf5f3] p-5">
            <Info size={19} className="mt-0.5 shrink-0 text-[#079f9d]" />
            <p className="text-xs leading-6 text-[#536b6a]">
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
        className="scroll-mt-24 bg-[#edf5f2] px-6 py-24 md:px-12 md:py-32 lg:px-20"
      >
        <div className="mx-auto max-w-[1350px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.28em] text-[#079f9d]">
                CHOOSE YOUR SUPPORT
              </p>
              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#082747] md:text-5xl">
                The right support for your hospital stay.
              </h2>
              <p className="mt-6 text-sm leading-8 text-[#71808d] md:text-base">
                Choose between 3-day and 5-day packages, with 8 or 12 hours
                of CareBuddy assistance each day.
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs text-[#60746f]">
              <Clock3 size={17} className="text-[#079f9d]" />
              Minimum 4 hours&apos; advance notice
            </div>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {packages.map((item) => (
              <article
                key={item.name}
                className={`relative flex flex-col border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8 ${
                  item.featured
                    ? "border-[#079f9d] bg-[#082747] text-white shadow-[0_20px_55px_rgba(8,39,71,0.12)]"
                    : "border-[#dce7e1] bg-white text-[#082747]"
                }`}
              >
                {item.featured && (
                  <span className="absolute right-5 top-5 bg-[#079f9d] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-white">
                    Extended hours
                  </span>
                )}

                <p
                  className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                    item.featured ? "text-[#72d0c6]" : "text-[#079f9d]"
                  }`}
                >
                  {item.days}
                </p>

                <h3 className="mt-5 min-h-[58px] pr-2 text-xl font-semibold leading-snug">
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
                        item.featured ? "text-white/60" : "text-[#71808d]"
                      }`}
                    >
                      Daily assistance
                    </span>
                    <span className="text-sm font-semibold">{item.hours}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-xs ${
                        item.featured ? "text-white/60" : "text-[#71808d]"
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
                      item.featured ? "text-white/55" : "text-[#71808d]"
                    }`}
                  >
                    Assistance fee
                  </p>
                  <p className="mt-2 text-4xl font-semibold tracking-[-0.05em]">
                    {item.price}
                  </p>
                  <p
                    className={`mt-2 text-[11px] ${
                      item.featured ? "text-white/55" : "text-[#71808d]"
                    }`}
                  >
                    + 18% GST at checkout
                  </p>
                </div>

                <Link
                  href={bookingUrl}
                  className={`mt-8 inline-flex min-h-[52px] items-center justify-center gap-3 px-5 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors ${
                    item.featured
                      ? "bg-[#079f9d] text-white hover:bg-white hover:text-[#082747]"
                      : "bg-[#082747] text-white hover:bg-[#079f9d]"
                  }`}
                >
                  Book This Package
                  <ArrowUpRight size={15} />
                </Link>
              </article>
            ))}
          </div>

          <p className="mt-7 text-xs leading-6 text-[#71808d]">
            All prices shown are Samay Care assistance fees before GST.
            18% GST is added at checkout. Hospital charges are paid directly
            to the hospital.
          </p>
        </div>
      </section>

      {/* GOODIE BAG */}
      <section className="px-6 py-24 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="relative aspect-[5/4] overflow-hidden bg-[#eaf5f3]">
            <Image
              src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=85&w=1400&auto=format&fit=crop"
              alt="A thoughtful welcome gift arrangement"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>

          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#079f9d]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#079f9d]">
                A LITTLE EXTRA CARE
              </p>
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#082747] md:text-5xl">
              Your complimentary Goodie Bag.
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#71808d] md:text-base">
              Every 3-day and 5-day Surgery Care package comes with the same
              complimentary Goodie Bag.
            </p>

            <div className="mt-9 space-y-6">
              {[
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
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-5">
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

      {/* INCLUDED / NOT INCLUDED */}
      <section className="bg-[#082747] px-6 py-24 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto max-w-[1350px]">
          <div className="max-w-2xl">
            <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.28em] text-[#72d0c6]">
              CLEAR FROM THE START
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-white md:text-5xl">
              Know exactly what your package covers.
            </h2>
            <p className="mt-6 text-sm leading-8 text-white/60 md:text-base">
              We believe good assistance starts with clear expectations.
              Here is what is included and what remains outside the service.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <div className="border border-white/10 bg-white/[0.04] p-8 md:p-10">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center bg-[#079f9d] text-white">
                  <Check size={21} />
                </div>
                <h3 className="text-2xl font-semibold text-white">
                  Included
                </h3>
              </div>
              <ul className="mt-9 space-y-5">
                {included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-6 text-white/75"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#72d0c6]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-white/10 bg-white/[0.04] p-8 md:p-10">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center bg-white/10 text-[#72d0c6]">
                  <Info size={21} />
                </div>
                <h3 className="text-2xl font-semibold text-white">
                  Not included
                </h3>
              </div>
              <ul className="mt-9 space-y-5">
                {excluded.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-6 text-white/65"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#72d0c6]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-8 text-xs leading-7 text-white/45">
            CareBuddies provide non-clinical assistance only. All clinical
            care and medical decisions remain with the hospital&apos;s doctors and
            nurses. Samay Care does not guarantee outcomes controlled by the
            hospital or insurer.
          </p>
        </div>
      </section>

      {/* WHY SAMAY CARE */}
      <section className="px-6 py-24 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto max-w-[1350px]">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.28em] text-[#079f9d]">
              WHY SAMAY CARE
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#082747] md:text-5xl">
              Human assistance. Structured support.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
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
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border border-[#e3eae6] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#079f9d] hover:shadow-lg"
                >
                  <Icon size={24} className="text-[#079f9d]" strokeWidth={1.5} />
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
        </div>
      </section>

      {/* BOOKING PROCESS */}
      <section className="bg-[#eaf5f3] px-6 py-24 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.28em] text-[#079f9d]">
              HOW BOOKING WORKS
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#082747] md:text-5xl">
              Four simple steps to arrange assistance.
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#71808d] md:text-base">
              The website explains the service. All booking and payment
              happen on the Samay Care booking portal.
            </p>
            <Link
              href={bookingUrl}
              className="mt-9 inline-flex min-h-[56px] items-center gap-5 bg-[#082747] px-7 text-[10px] font-bold uppercase tracking-[0.17em] text-white transition-colors hover:bg-[#079f9d]"
            >
              Go to Booking Portal
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="border-t border-[#cbded8]">
            {[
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
            ].map((item) => (
              <div
                key={item.number}
                className="grid grid-cols-[48px_1fr] gap-5 border-b border-[#cbded8] py-7 md:grid-cols-[65px_1fr] md:gap-7"
              >
                <span className="pt-1 text-sm font-bold tracking-wider text-[#079f9d]">
                  {item.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[#082747] md:text-xl">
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
      </section>

      {/* SERVICE AREA */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1350px] flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#079f9d]">
              CURRENT AVAILABILITY
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[#082747] md:text-4xl">
              Now available across Delhi NCR.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#71808d] md:text-base">
              Premium Surgery Care is currently available at hospitals
              across Delhi NCR. No other region is live yet. Bookings need
              at least 4 hours&apos; notice.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:min-w-[440px]">
            {["Delhi", "Gurugram", "Noida", "Faridabad"].map((city) => (
              <div
                key={city}
                className="border border-[#e3eae6] bg-[#f8faf8] px-4 py-5 text-center"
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
      <section className="bg-white px-6 py-24 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.28em] text-[#079f9d]">
              HAVE QUESTIONS?
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#082747] md:text-5xl">
              Everything you need to know.
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#71808d]">
              Find answers about packages, assistance, booking, availability
              and what to expect from Premium Surgery Care.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#079f9d] transition-colors hover:text-[#082747]"
            >
              Still have questions?
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="border-t border-[#e4eae6]">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group border-b border-[#e4eae6]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-left text-sm font-semibold text-[#082747] marker:hidden md:text-base [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#dce8e3] text-[#079f9d] transition-all group-open:rotate-45 group-open:bg-[#079f9d] group-open:text-white">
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
      <section className="relative overflow-hidden bg-[#082747] px-6 py-24 md:px-12 md:py-28 lg:px-20">
        <div className="absolute -right-28 -top-40 h-[440px] w-[440px] rounded-full border border-white/[0.07]" />
        <div className="absolute -right-12 -top-24 h-[280px] w-[280px] rounded-full border border-white/[0.07]" />

        <div className="relative mx-auto max-w-[1100px] text-center">
          <p className="mb-7 text-[10px] font-bold uppercase tracking-[0.3em] text-[#72d0c6]">
            PREMIUM SURGERY CARE
          </p>
          <h2 className="mx-auto max-w-4xl text-4xl font-semibold leading-[1.15] tracking-[-0.045em] text-white md:text-6xl">
            Your Surgery Journey,
            <span className="block font-normal text-[#72d0c6]">
              Supported at Every Step.
            </span>
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/60 md:text-base">
            We coordinate the hospital hassles, so you can focus on your
            loved one.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href={bookingUrl}
              className="inline-flex min-h-[58px] items-center justify-center gap-4 bg-[#079f9d] px-8 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-[#082747]"
            >
              Book Now
              <ArrowUpRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[58px] items-center justify-center gap-4 border border-white/30 px-8 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-[#72d0c6] hover:text-[#72d0c6]"
            >
              Talk to Us
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
