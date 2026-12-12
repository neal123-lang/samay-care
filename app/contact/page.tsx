
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  Building2,
  Clock3,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ContactForm } from "@/components/site/ContactForm";

const socialImage = {
  url: "/images/samay-care-social-share.jpg",
  alt: "Samay Care — Thoughtful healthcare assistance for patients and families.",
};

export const metadata: Metadata = {
  title: {
    absolute: "Contact Samay Care | Hospital Assistance in Delhi NCR",
  },
  description:
    "Get in touch with Samay Care for non-clinical hospital assistance, CareBuddy bookings and patient coordination support across Delhi NCR.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: "/contact",
    title: "Contact Samay Care | Hospital Assistance in Delhi NCR",
    description:
      "Connect with Samay Care for thoughtful hospital assistance and CareBuddy support across Delhi NCR.",
    images: [{ ...socialImage, width: 1536, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Samay Care | Hospital Assistance in Delhi NCR",
    description:
      "Connect with Samay Care for thoughtful hospital assistance and CareBuddy support across Delhi NCR.",
    images: [socialImage],
  },
};

const contactOptions = [
  {
    icon: Phone,
    eyebrow: "SPEAK WITH OUR TEAM",
    title: "Give us a call",
    value: "+91 70650 00703",
    href: "tel:+917065000703",
    description: "For enquiries and assistance with your requirements.",
  },
  {
    icon: Mail,
    eyebrow: "WRITE TO US",
    title: "Send us an email",
    value: "hello@samaycare.com",
    href: "mailto:hello@samaycare.com",
    description: "Share your questions and we will get back to you.",
  },
];

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-[#f8faf8] text-[#203244]">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#082747]">
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-40 h-[560px] w-[560px] rounded-full border border-white/[0.07]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-24 h-[420px] w-[420px] rounded-full border border-white/[0.07]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 left-[38%] h-[430px] w-[430px] rounded-full bg-[#079f9d]/10 blur-[100px]"
        />

        <Container className="relative max-w-[1480px] px-6 pb-20 pt-8 md:px-12 md:pb-28 lg:px-16 lg:pt-10">
          {/* <div className="text-white/55 [&_a]:text-white/65 [&_a:hover]:text-white [&_span]:text-white/85">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Contact Us" },
              ]}
            />
          </div> */}

          <div className="mt-16 grid items-end gap-12 lg:mt-24 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5">
                <span className="h-2 w-2 rounded-full bg-[#70d2c5]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">
                  We are here to help
                </span>
              </div>

             

              <h1 className="mt-6 max-w-4xl text-[clamp(3.2rem,7vw,6.6rem)] font-medium leading-[0.99] tracking-[-0.065em] text-white">
                A little help can
                <br />
                <span className="text-[#70d2c5]">
                  make a difference.
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-white/65 md:text-lg">
                Whether you are planning a hospital visit, arranging support
                for a loved one or simply have a question, we would be glad
                to hear from you.
              </p>
            </div>

            <div className="relative lg:pb-3 lg:pl-8">
              <div className="border-l border-white/20 pl-6 md:pl-8">
                <Sparkles
                  size={22}
                  strokeWidth={1.4}
                  className="text-[#70d2c5]"
                />
                <p className="mt-5 text-2xl font-medium leading-relaxed tracking-tight text-white md:text-3xl">
                  Thoughtful assistance.
                  <br />
                  A more considered
                  <br />
                  healthcare journey.
                </p>
                <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
                  Human support for the practical steps around hospital care,
                  for patients and the people who care about them.
                </p>
              </div>

              <div className="mt-9 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">
                <ArrowDownRight size={17} className="text-[#70d2c5]" />
                LET&apos;S START A CONVERSATION
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-white/15 pt-6 md:mt-20">
            <div className="flex flex-col gap-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-white/55 sm:flex-row sm:items-center sm:justify-between">
              <span>Samay Invotech Private Limited</span>
              <span className="flex items-center gap-2">
                <MapPin size={13} className="text-[#70d2c5]" />
                Currently serving Delhi NCR
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* CONTACT SECTION */}
      <section className="relative px-6 py-20 md:px-12 md:py-28 lg:px-16">
        <Container className="max-w-[1380px]">
          <div className="grid items-start gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            {/* LEFT CONTACT INFORMATION */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#079f9d]">
                GET IN TOUCH
              </p>

              <h2 className="mt-5 max-w-md text-4xl font-medium leading-[1.13] tracking-[-0.045em] text-[#082747] md:text-5xl">
                Let&apos;s make your next step easier.
              </h2>

              <p className="mt-6 max-w-md text-sm leading-8 text-[#647482] md:text-base">
                Tell us what you need. Our team can help you understand how
                Samay Care works and whether our CareBuddy assistance is
                suitable for your hospital journey.
              </p>

              {/* CONTACT CARDS */}
              <div className="mt-12 space-y-4">
                {contactOptions.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.title}
                      href={item.href}
                      className="group flex items-start gap-5 rounded-2xl border border-[#e4ebe8] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#079f9d]/40 hover:shadow-[0_18px_45px_rgba(8,39,71,0.07)] md:p-7"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eaf5f3] text-[#079f9d] transition-colors group-hover:bg-[#079f9d] group-hover:text-white">
                        <Icon size={20} strokeWidth={1.7} />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-[9px] font-bold uppercase tracking-[0.19em] text-[#079f9d]">
                          {item.eyebrow}
                        </span>

                        <span className="mt-2 block text-lg font-semibold tracking-tight text-[#082747]">
                          {item.title}
                        </span>

                        <span className="mt-1 block break-words text-sm font-medium text-[#203244]">
                          {item.value}
                        </span>

                        <span className="mt-2 block text-xs leading-6 text-[#788691]">
                          {item.description}
                        </span>
                      </span>

                      <ArrowRight
                        size={18}
                        className="mt-1 shrink-0 text-[#a7b6b4] transition-all group-hover:translate-x-1 group-hover:text-[#079f9d]"
                      />
                    </a>
                  );
                })}
              </div>

              {/* SERVICE AREA */}
              <div className="mt-5 rounded-2xl border border-[#e4ebe8] bg-[#edf5f3] p-6 md:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#079f9d]">
                    <MapPin size={19} />
                  </span>

                  <div>
                    <p className="text-sm font-semibold text-[#082747]">
                      Our current service area
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[#647482]">
                      Samay Care is currently serving Delhi NCR, including
                      Delhi, Gurugram, Noida and Faridabad.
                    </p>
                    <Link
                      href="/locations"
                      className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#087f7e] transition hover:gap-3"
                    >
                      Explore service locations
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* COMPANY DETAILS */}
              <div className="mt-8 flex items-start gap-3 border-t border-[#e4ebe8] pt-7">
                <Building2
                  size={18}
                  className="mt-0.5 shrink-0 text-[#079f9d]"
                />
                <div>
                  <p className="text-xs font-bold text-[#082747]">
                    Operated by Samay Invotech Private Limited
                  </p>
                  <p className="mt-1 text-xs leading-6 text-[#82909a]">
                    Samay Care is a healthcare convenience and coordination
                    platform offering non-clinical assistance.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT CONTACT FORM */}
            <div className="relative">
              <div className="absolute -inset-3 rounded-[30px] bg-[#eaf5f3] md:-inset-5" />

              <div className="relative overflow-hidden rounded-[24px] border border-[#e5ece9] bg-white shadow-[0_24px_80px_rgba(8,39,71,0.08)]">
                <div className="bg-[#082747] px-7 py-8 text-white md:px-10 md:py-10">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.23em] text-[#70d2c5]">
                      SEND AN ENQUIRY
                    </p>
                    
                  </div>

                  <h2 className="mt-5 text-3xl font-medium tracking-[-0.04em] md:text-4xl">
                    How can we help?
                  </h2>

                  <p className="mt-3 max-w-md text-sm leading-7 text-white/60">
                    Share a few details and tell us what kind of assistance
                    you are looking for.
                  </p>
                </div>

                <div className="p-6 md:p-10">
                  <ContactForm />
                </div>
              </div>

              <div className="relative mt-7 flex items-start gap-3 px-2">
                <ShieldCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-[#079f9d]"
                />
                <p className="text-xs leading-6 text-[#77858f]">
                  Please share only the information necessary for your
                  enquiry. Avoid submitting sensitive medical records or
                  personal medical information through this form.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* BOOKING SUPPORT */}
      <section className="px-6 pb-20 md:px-12 md:pb-28 lg:px-16">
        <Container className="max-w-[1380px]">
          <div className="relative overflow-hidden rounded-[28px] bg-[#edf5f3] px-7 py-10 md:px-12 md:py-14 lg:px-16">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-[#079f9d]/10"
            />
            <div
              aria-hidden="true"
              className="absolute -right-5 -top-20 h-64 w-64 rounded-full border border-[#079f9d]/10"
            />

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#079f9d]">
                  <Clock3 size={14} />
                  ALREADY HAVE A BOOKING?
                </div>

                <h2 className="mt-5 text-3xl font-medium leading-tight tracking-[-0.045em] text-[#082747] md:text-4xl">
                  Your CareBuddy journey starts here.
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-[#647482]">
                  Manage an existing booking or explore CareBuddy assistance
                  through the Samay Care booking platform.
                </p>
              </div>

              <a
                href="https://care.samaycare.com"
                className="group inline-flex shrink-0 items-center justify-center gap-4 rounded-full bg-[#082747] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-lg shadow-[#082747]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#079f9d]"
              >
                Visit Booking Platform
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-1">
                  <ArrowRight size={16} />
                </span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* IMPORTANT NOTICE */}
      <section className="border-t border-[#e5ece9] bg-white px-6 py-9 md:px-12 lg:px-16">
        <Container className="max-w-[1380px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
            <ShieldCheck
              size={20}
              className="shrink-0 text-[#079f9d]"
            />

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#082747]">
                An important note about our service
              </p>
              <p className="mt-2 max-w-5xl text-xs leading-7 text-[#788691]">
                Samay Care provides non-clinical healthcare assistance and
                coordination. CareBuddies do not provide medical advice,
                diagnosis, treatment or emergency medical services. For
                medical emergencies, contact emergency medical services or
                your hospital immediately. Please do not wait for a response
                to an enquiry submitted through this website.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
