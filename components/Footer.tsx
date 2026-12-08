import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-[#061f3b] text-white">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-16 md:grid-cols-2 md:px-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-16">
        <div>
          <div className="inline-flex rounded-xl bg-white p-3">
            <Image
              src="/images/samaycare-logo.webp"
              alt="Samay Care"
              width={205}
              height={50}
              className="h-auto w-[190px]"
            />
          </div>
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
            Making healthcare journeys simpler, supported and more considered. A
            real person on the ground, and a family that stays connected.
          </p>
          <p className="mt-5 text-sm font-semibold tracking-[.18em] text-[#64d2c8]">
            TIME. CARE. ALWAYS.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.2em] text-[#64d2c8]">
            Explore
          </h3>
          <div className="mt-6 flex flex-col gap-4 text-sm text-white/70">
            <Link href="/why-samay-care">Why Samay Care</Link>
            <Link href="/carebuddy">Meet your CareBuddy</Link>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/about">Our story</Link>
            <Link href="/faq">FAQs</Link>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.2em] text-[#64d2c8]">
            Services
          </h3>
          <div className="mt-6 flex flex-col gap-4 text-sm text-white/70">
            <Link href="/services/opd-assistance">OPD assistance</Link>
            <Link href="/services/ipd-assistance">IPD assistance</Link>
            <Link href="/services/hospital-companion">Hospital companion</Link>
            <Link href="/services/patient-companion">Patient companion</Link>
            <Link href="/services/premium-surgery-care">
              Surgery journey support
            </Link>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.2em] text-[#64d2c8]">
            Get in touch
          </h3>
          <div className="mt-6 flex flex-col gap-5 text-sm text-white/70">
            <a className="flex gap-3" href={`tel:${site.phoneLink}`}>
              <Phone size={17} />
              {site.phone}
            </a>
            <a className="flex gap-3" href={`mailto:${site.email}`}>
              <Mail size={17} />
              {site.email}
            </a>
            <span className="flex gap-3">
              <MapPin size={17} />
              Currently serving Delhi NCR
            </span>
          </div>
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#079f9d] px-5 py-3 text-xs font-bold text-white"
          >
            Book a CareBuddy <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-6 text-xs leading-6 text-white/45 md:px-12 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 md:flex-row">
          <p>
            © {new Date().getFullYear()} Samay Invotech Private Limited. All
            rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href="/contact">Contact</Link>
            <Link href="/faq">FAQs</Link>
          </div>
        </div>
        <p className="mx-auto mt-4 max-w-[1440px]">
          CareBuddy is a non-clinical assistance service. CareBuddies do not
          provide medical advice, diagnosis, treatment or nursing care. For
          medical emergencies, contact emergency medical services or your
          hospital immediately.
        </p>
      </div>
    </footer>
  );
}
