
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  ShieldCheck,
  MessageCircle,
  HeartHandshake,
  MapPin,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Samay Care",
  description:
    "Find answers to frequently asked questions about Samay Care, CareBuddy hospital companions, booking, services, patient assistance and Delhi NCR availability.",
  keywords: [
    "Samay Care FAQs",
    "CareBuddy frequently asked questions",
    "hospital companion service FAQs",
    "hospital assistance Delhi NCR",
    "patient assistance questions",
    "non-clinical hospital support",
  ],
};

const faqGroups = [
  {
    id: "general",
    number: "01",
    title: "Getting to know Samay Care",
    subtitle: "Understanding our approach to hospital assistance.",
    icon: HeartHandshake,
    questions: [
      {
        q: "What is Samay Care?",
        a: "Samay Care provides non-clinical hospital companion assistance to patients and families. Through our CareBuddy service, we help with practical aspects of a hospital visit, making the experience easier to navigate.",
      },
      {
        q: "What is a CareBuddy?",
        a: "A CareBuddy is a trained and verified, non-clinical human assistant who provides practical, on-ground support during a hospital visit. They can help patients and families navigate everyday hospital processes.",
      },
      {
        q: "Who can use Samay Care?",
        a: "Samay Care is designed for patients and families who would appreciate additional practical assistance during a hospital visit. It can be particularly helpful when a family member cannot be physically present to assist.",
      },
      {
        q: "Is Samay Care a healthcare or medical service?",
        a: "No. Samay Care provides non-clinical assistance. CareBuddies do not diagnose conditions, prescribe medication, provide treatment or perform clinical procedures. Medical decisions and treatment remain the responsibility of qualified healthcare professionals.",
      },
    ],
  },
  {
    id: "services",
    number: "02",
    title: "CareBuddy services",
    subtitle: "What your CareBuddy can help you with.",
    icon: ShieldCheck,
    questions: [
      {
        q: "What can a CareBuddy help with at the hospital?",
        a: "Depending on the booked service, a CareBuddy can help with practical hospital processes such as registration, tokens, queues, navigating departments, diagnostics and pharmacy coordination.",
      },
      {
        q: "Can a CareBuddy accompany someone from home?",
        a: "Yes. Samay Care offers options for a CareBuddy to meet the patient at the hospital or accompany them from home, depending on the booking and service availability.",
      },
      {
        q: "Can a CareBuddy help with OPD visits?",
        a: "A CareBuddy can provide practical, non-clinical assistance during an OPD visit, including help navigating registration, queues and hospital departments.",
      },
      {
        q: "Can a CareBuddy help during an IPD journey?",
        a: "CareBuddy assistance may support practical aspects of an IPD-related hospital journey. The specific assistance depends on the booking and service availability. Clinical care and medical decisions remain with the hospital's qualified professionals.",
      },
      {
        q: "Can a CareBuddy make medical decisions?",
        a: "No. CareBuddies do not make medical decisions, interpret diagnoses, recommend treatments or replace doctors, nurses or other qualified healthcare professionals.",
      },
    ],
  },
  {
    id: "booking",
    number: "03",
    title: "Bookings & availability",
    subtitle: "Everything you need to know before booking.",
    icon: MapPin,
    questions: [
      {
        q: "Where is Samay Care currently available?",
        a: "Samay Care is currently live in Delhi NCR, covering Delhi, Gurugram (Gurgaon), Noida and Faridabad. Other cities and states are part of our future expansion plans and are not currently live.",
      },
      {
        q: "How can I book a CareBuddy?",
        a: "You can visit the Samay Care booking platform at care.samaycare.com to explore the available CareBuddy booking options.",
      },
      {
        q: "Can I book a CareBuddy for a family member?",
        a: "Samay Care is designed to support both patients and their families. You can explore the available booking options for the hospital assistance your family member needs.",
      },
      {
        q: "Is a CareBuddy available at every hospital?",
        a: "Availability depends on the service area and booking arrangements. Please check the booking platform for the available options relevant to your hospital visit.",
      },
      {
        q: "Is Samay Care available outside Delhi NCR?",
        a: "Not at present. Delhi NCR is our current live service area. We plan to expand into other cities and states in the future, and availability will be announced as those locations become operational.",
      },
    ],
  },
  {
    id: "family",
    number: "04",
    title: "Patients & families",
    subtitle: "A little more clarity for the people who matter.",
    icon: MessageCircle,
    questions: [
      {
        q: "Can family members receive updates during the hospital visit?",
        a: "CareBuddy assistance may include helping family members stay informed about relevant points in the journey, subject to the patient's consent and the features available with the booked service.",
      },
      {
        q: "Can a CareBuddy replace a family member or caregiver?",
        a: "A CareBuddy provides practical, non-clinical assistance, but does not replace a family caregiver, medical professional or hospital staff. The service is intended to offer an additional helping hand during the hospital journey.",
      },
      {
        q: "What if the patient needs medical attention during the visit?",
        a: "The patient should seek assistance from the hospital's qualified medical professionals immediately. A CareBuddy is not a medical responder and cannot provide emergency treatment or clinical care.",
      },
      {
        q: "What should I consider before booking?",
        a: "Consider the patient's hospital visit requirements, whether assistance is needed from home or at the hospital, and the available booking options. For medical or emergency needs, contact the appropriate healthcare professionals directly.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <main className="overflow-hidden bg-[#f8faf8]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#edf5f3]">
        <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border border-samay-teal/10" />
        <div className="absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-samay-teal/10" />

        <div className="relative mx-auto grid max-w-[1480px] items-center gap-14 px-6 py-20 md:px-14 md:py-28 lg:grid-cols-[1fr_0.85fr] lg:gap-20">

          <div className="relative z-10 max-w-[680px]">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-samay-teal">
                Frequently Asked Questions
              </p>
            </div>

            <h1 className="text-[46px] font-medium leading-[1.1] tracking-[-0.045em] text-samay-navy sm:text-5xl md:text-6xl lg:text-[72px]">
              A little clarity
              <span className="block font-semibold text-samay-teal">
                goes a long way.
              </span>
            </h1>

            <p className="mt-8 max-w-[540px] text-base leading-[2] text-slate-600 md:text-lg">
              We understand that arranging hospital assistance comes with
              questions. Here are some answers to help you understand Samay
              Care, our CareBuddy service and how we support patients and
              families.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link
                href="https://care.samaycare.com"
                className="group inline-flex min-h-[58px] items-center gap-5 bg-samay-navy px-7 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-500 hover:bg-samay-teal"
              >
                Explore CareBuddy
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <a
                href="#faq-content"
                className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-samay-navy transition-colors hover:text-samay-teal"
              >
                Browse questions
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="mt-14 flex items-center gap-4 border-t border-samay-navy/10 pt-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-samay-gold/50 text-samay-gold">
                <Sparkles size={19} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-samay-navy">
                  Here to make things clearer
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Helpful answers for a more informed experience.
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[530px]">
            <div className="absolute -right-5 -top-5 h-full w-full border border-samay-gold/50 md:-right-7 md:-top-7" />

            <div className="relative aspect-[4/5] overflow-hidden bg-[#dce9e5]">
              <Image
                src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1200&q=85"
                alt="Thoughtful healthcare assistance"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-samay-navy/55 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/70">
                  Samay Care
                </p>
                <p className="mt-3 max-w-[350px] text-2xl font-medium leading-snug text-white md:text-3xl">
                  Because feeling informed is part of feeling supported.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ CONTENT */}
      <section id="faq-content" className="px-6 py-24 md:px-14 md:py-32">
        <div className="mx-auto max-w-[1350px]">

          <div className="max-w-[680px]">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-samay-teal">
                Everything You Need to Know
              </p>
            </div>

            <h2 className="mt-7 text-4xl font-medium leading-tight tracking-[-0.04em] text-samay-navy md:text-5xl">
              Your questions, thoughtfully answered.
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-500">
              Explore answers by topic. From understanding our CareBuddy
              service to bookings and availability, find the information
              you&apos;re looking for.
            </p>
          </div>

          <div className="mt-16 space-y-16">
            {faqGroups.map((group) => {
              const Icon = group.icon;

              return (
                <div
                  key={group.id}
                  className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20"
                >
                  {/* CATEGORY INTRO */}
                  <div className="lg:sticky lg:top-28 lg:self-start">
                    <div className="flex items-center justify-between lg:justify-start lg:gap-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-samay-mint text-samay-teal">
                        <Icon size={21} strokeWidth={1.5} />
                      </div>

                      <span className="text-xs tracking-[0.2em] text-samay-gold lg:hidden">
                        {group.number}
                      </span>
                    </div>

                    <p className="mt-6 hidden text-[10px] font-bold uppercase tracking-[0.25em] text-samay-gold lg:block">
                      Section {group.number}
                    </p>

                    <h3 className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-samay-navy md:text-3xl">
                      {group.title}
                    </h3>

                    <p className="mt-4 max-w-[300px] text-sm leading-7 text-slate-500">
                      {group.subtitle}
                    </p>
                  </div>

                  {/* ACCORDION */}
                  <div className="border-t border-slate-200">
                    {group.questions.map((item, index) => (
                      <details
                        key={item.q}
                        className="group border-b border-slate-200"
                        open={index === 0 && group.id === "general"}
                      >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 marker:hidden [&::-webkit-details-marker]:hidden">
                          <span className="flex items-start gap-5">
                            <span className="mt-1 text-[10px] font-bold tracking-[0.12em] text-samay-gold">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <span className="text-[15px] font-semibold leading-7 text-samay-navy transition-colors duration-300 group-hover:text-samay-teal md:text-base">
                              {item.q}
                            </span>
                          </span>

                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-samay-teal transition-all duration-300 group-open:rotate-45 group-open:border-samay-teal group-open:bg-samay-teal group-open:text-white">
                            <Plus size={17} strokeWidth={1.5} />
                          </span>
                        </summary>

                        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 group-open:grid-rows-[1fr]">
                          <div className="overflow-hidden">
                            <p className="max-w-[650px] pb-7 pl-9 text-sm leading-8 text-slate-500 md:pl-10">
                              {item.a}
                            </p>
                          </div>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REASSURANCE */}
      <section className="bg-samay-navy px-6 py-20 text-white md:px-14 md:py-24">
        <div className="mx-auto grid max-w-[1150px] items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-samay-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-samay-gold">
                Care with Clarity
              </p>
            </div>

            <h2 className="mt-6 max-w-[650px] text-3xl font-medium leading-tight tracking-[-0.03em] md:text-4xl">
              Still have something on your mind?
            </h2>

            <p className="mt-5 max-w-[550px] text-sm leading-8 text-white/55">
              Explore our CareBuddy services and discover the practical
              assistance available for your hospital journey.
            </p>
          </div>

          <Link
            href="https://care.samaycare.com"
            className="group inline-flex min-h-[58px] items-center justify-center gap-5 border border-samay-gold/60 px-7 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-samay-gold hover:text-samay-navy"
          >
            Explore Services
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#edf5f3] px-6 py-24 md:px-14 md:py-28">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full border border-samay-teal/10" />

        <div className="relative mx-auto max-w-[850px] text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-samay-gold/60 text-samay-gold">
            <HeartHandshake size={25} strokeWidth={1.4} />
          </div>

          <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.3em] text-samay-teal">
            Your Journey, Our Support
          </p>

          <h2 className="mt-6 text-4xl font-medium leading-tight tracking-[-0.04em] text-samay-navy md:text-6xl">
            A little more support can make a difference.
          </h2>

          <p className="mx-auto mt-6 max-w-[560px] text-sm leading-8 text-slate-500">
            Discover how Samay Care can help you navigate the practical side
            of your next hospital visit.
          </p>

          <Link
            href="https://care.samaycare.com"
            className="group mt-10 inline-flex min-h-[60px] items-center gap-5 bg-samay-navy px-9 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-500 hover:bg-samay-teal"
          >
            Book a CareBuddy
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}
