
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  MoveUpRight,
} from "lucide-react";
import { site } from "@/lib/site";
import { LiaLinkedin } from "react-icons/lia";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

const exploreLinks = [
  { label: "Why Samay Care", href: "/why-samay-care" },
  { label: "Meet your CareBuddy", href: "/carebuddy" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Our Story", href: "/about" },
  { label: "Frequently Asked Questions", href: "/faq" },
];

const serviceLinks = [
  { label: "Surgery Care", href: "/services/surgery-care" },
  { label: "OPD Assistance", href: "/services/opd-assistance" },
  { label: "IPD Assistance", href: "/services/ipd-assistance" },
  { label: "All Services", href: "/services" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/refund-policy" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#061D35] text-white">
      {/* Ambient background details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-[340px] w-[340px] rounded-full border border-white/[0.04]"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">

        {/* Premium booking banner */}
        {/* <div className="relative -top-px border-b border-white/10 py-12 md:py-16">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-[#64D2C8]">
                A little more support. A lot more peace of mind.
              </p>

              <h2 className="max-w-xl text-3xl font-medium leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-[46px]">
                Because no one should have to navigate a hospital journey alone.
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-white/55">
                Thoughtful, non-clinical assistance for patients and families
                across Delhi NCR.
              </p>
            </div>

            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit shrink-0 items-center gap-5 rounded-full bg-[#079F9D] py-2 pl-7 pr-2 text-xs font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-[#08B3AF]"
            >
              Book a CareBuddy
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#061D35] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={19} />
              </span>
            </a>
          </div>
        </div> */}

        {/* Main footer */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] lg:gap-10 lg:py-20">

          {/* Brand */}
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="Samay Care home"
              className="inline-flex rounded-xl bg-white px-4 py-3"
            >
              <Image
                src="/images/samaycare-logo.webp"
                alt="Samay Care"
                width={205}
                height={50}
                className="h-auto w-[175px] object-contain"
              />
            </Link>

            <p className="mt-7 text-[13px] leading-7 text-white/60">
              Making healthcare journeys simpler, more supported and more
              considered. A trusted human presence when the hospital journey
              needs a little extra help.
            </p>

            <div className="mt-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#64D2C8]">
                Our philosophy
              </p>
              <p className="mt-2 text-sm font-medium tracking-[0.18em] text-white">
                TIME. CARE. ALWAYS.
              </p>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#64D2C8]">
              Discover
            </h3>

            <ul className="mt-7 space-y-4">
              {exploreLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[13px] text-white/65 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                    <MoveUpRight
                      size={12}
                      className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#64D2C8]">
              Our Services
            </h3>

            <ul className="mt-7 space-y-4">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[13px] text-white/65 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                    <MoveUpRight
                      size={12}
                      className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#64D2C8]">
              Legal & Policies
            </h3>

            <ul className="mt-7 space-y-4">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[13px] text-white/65 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                    <MoveUpRight
                      size={12}
                      className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#64D2C8]">
              Get in Touch
            </h3>

            <div className="mt-7 space-y-5">
              <a
                href={`tel:${site.phoneLink}`}
                className="group flex items-start gap-3 text-[13px] text-white/65 transition-colors hover:text-white"
              >
                <Phone size={16} className="mt-0.5 shrink-0 text-[#64D2C8]" />
                <span>{site.phone}</span>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="group flex items-start gap-3 break-all text-[13px] text-white/65 transition-colors hover:text-white"
              >
                <Mail size={16} className="mt-0.5 shrink-0 text-[#64D2C8]" />
                <span>{site.email}</span>
              </a>

              <div className="flex items-start gap-3 text-[13px] leading-6 text-white/65">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#64D2C8]" />
                <span>
                  Currently serving
                  <span className="block font-medium text-white">
                    Delhi NCR, India
                  </span>
                </span>
              </div>
            </div>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-[#64D2C8] transition-colors hover:text-white"
            >
              Contact our team
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        {/* Company identity */}
        <div className="border-t border-white/10 py-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
            Operated by
          </p>
          <p className="mt-2 text-sm font-medium tracking-wide text-white/80">
            Samay Invotech Private Limited
          </p>
        </div>

        {/* Bottom legal and disclaimer */}
        <div className="border-t border-white/10 py-7">
          <div className="flex flex-col justify-between gap-4 text-[11px] text-white/40 md:flex-row md:items-center">
            <p>
              © {new Date().getFullYear()} Samay Invotech Private Limited.
              All rights reserved.
            </p>

           
<div className="flex flex-wrap items-center gap-x-6 gap-y-4">
 

  <span className="hidden h-4 w-px bg-white/15 sm:block" />

  <div className="flex items-center gap-4">
    <a
      href="https://www.instagram.com/samaycare/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram"
      className="text-white/50 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#64D2C8]"
    >
      <FaInstagram size={17} />
    </a>

    <a
      href="https://www.facebook.com/profile.php?id=61596852765916"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Facebook"
      className="text-white/50 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#64D2C8]"
    >
      <FaFacebook size={17} />
    </a>

    {/* <a
      href="YOUR_YOUTUBE_URL"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="YouTube"
      className="text-white/50 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#64D2C8]"
    >
      <FaYoutube size={18} />
    </a> */}

    <a
      href="https://www.linkedin.com/company/samay-care/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
      className="text-white/50 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#64D2C8]"
    >
      <FaLinkedin size={17} />
    </a>
  </div>
</div>

          </div>

          <p className="mt-6 max-w-5xl text-[11px] leading-6 text-white/35">
            Samay Care provides non-clinical assistance and coordination
            support. CareBuddies do not provide medical advice, diagnosis,
            treatment or nursing care. Samay Care is not an emergency medical
            service. For medical emergencies, contact emergency medical
            services or your hospital immediately.
          </p>
        </div>
      </div>
    </footer>
  );
}
