
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Phone,
  ChevronDown,
  HeartPulse,
  CalendarCheck,
  Hospital,
} from "lucide-react";
import { navigation, site } from "@/lib/site";

const serviceItems = [
  {
    label: "Surgery Care",
    href: "/services/surgery-care",
    description: "Thoughtful assistance around surgery journeys.",
    icon: HeartPulse,
    number: "01",
  },
  {
    label: "OPD Assistance",
    href: "/services/opd-assistance",
    description: "Practical support for outpatient visits.",
    icon: CalendarCheck,
    number: "02",
  },
  {
    label: "IPD Assistance",
    href: "/services/ipd-assistance",
    description: "Support through hospital admission journeys.",
    icon: Hospital,
    number: "03",
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMobileMenu = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  const regularNavigation = navigation.filter(
    (item) => item.label.toLowerCase() !== "services",
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/95 backdrop-blur-2xl">

     {/* TOP ANNOUNCEMENT STRIP */}
<div className="hidden border-b border-white/10 bg-[#082747] lg:block">
  <div className="mx-auto flex max-w-[1480px] items-center justify-between px-8 py-2 lg:px-14">
    <p className="text-[9px] font-medium tracking-[0.13em] text-white/75">
      BETTER HOSPITAL EXPERIENCES BEGIN WITH THE RIGHT SUPPORT.
    </p>

    <div className="flex items-center gap-6">
      <span className="flex items-center gap-2 text-[9px] font-semibold tracking-[0.13em] text-white/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#70d2c5]" />
        CURRENTLY SERVING DELHI NCR
      </span>

      <a
        href={`tel:${site.phoneLink}`}
        className="flex items-center gap-2 text-[10px] font-semibold tracking-wide text-white/85 transition hover:text-[#70d2c5]"
      >
        <Phone size={12} />
        {site.phone}
      </a>
    </div>
  </div>
</div>

      {/* MAIN NAVIGATION */}
      <div className="mx-auto flex max-w-[1480px] items-center justify-between px-5 py-4 md:px-10 lg:px-14 lg:py-5">

        {/* LOGO */}
        <Link
          href="/"
          aria-label="Samay Care home"
          className="group relative shrink-0"
          onClick={closeMobileMenu}
        >
          <Image
            src="/images/samaycare-logo.webp"
            alt="Samay Care — Making Healthcare Convenient"
            width={220}
            height={54}
            priority
            className="h-auto w-[155px] transition-opacity duration-300 group-hover:opacity-80 md:w-[185px] lg:w-[205px]"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 xl:flex">

          {regularNavigation.slice(0, 2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative py-3 text-[12px] font-semibold tracking-[0.045em] text-samay-ink/75 transition-colors duration-300 hover:text-samay-teal"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-samay-teal transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          {/* SERVICES DROPDOWN */}
          <div
            className="group relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              onFocus={() => setServicesOpen(true)}
              className="flex items-center gap-2 py-3 text-[12px] font-semibold tracking-[0.045em] text-samay-ink/75 transition-colors duration-300 hover:text-samay-teal"
            >
              Services
              <ChevronDown
                size={13}
                className={`transition-transform duration-300 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </Link>

            {/* DROPDOWN PANEL */}
            <div
              className={`absolute left-1/2 top-full w-[390px] -translate-x-1/2 pt-5 transition-all duration-300 ${
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-3 opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-3 shadow-[0_20px_70px_rgba(8,39,71,0.14)]">

                <div className="px-4 pb-4 pt-3">
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-samay-teal">
                    OUR SERVICES
                  </p>
                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    Thoughtful assistance for every stage of your hospital journey.
                  </p>
                </div>

                <div className="space-y-1">
                  {serviceItems.map((service) => {
                    const Icon = service.icon;

                    return (
                      <Link
                        key={service.href}
                        href={service.href}
                        onClick={() => setServicesOpen(false)}
                        className="group/item flex items-center gap-4 rounded-xl p-4 transition-all duration-300 hover:bg-samay-mint"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-white text-samay-teal transition-all duration-300 group-hover/item:border-samay-teal/20 group-hover/item:bg-samay-teal group-hover/item:text-white">
                          <Icon size={19} strokeWidth={1.5} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[13px] font-bold text-samay-navy transition-colors group-hover/item:text-samay-teal">
                              {service.label}
                            </span>
                            <span className="text-[8px] tracking-widest text-samay-gold">
                              {service.number}
                            </span>
                          </div>
                          <p className="mt-1 text-[10px] leading-5 text-slate-500">
                            {service.description}
                          </p>
                        </div>

                        <ArrowUpRight
                          size={15}
                          className="shrink-0 text-slate-300 transition-all duration-300 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-samay-teal"
                        />
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-2 border-t border-slate-100 px-4 py-4">
                  <Link
                    href="/services"
                    onClick={() => setServicesOpen(false)}
                    className="group flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.16em] text-samay-navy transition-colors hover:text-samay-teal"
                  >
                    Explore All Services
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {regularNavigation.slice(2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative py-3 text-[12px] font-semibold tracking-[0.045em] text-samay-ink/75 transition-colors duration-300 hover:text-samay-teal"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-samay-teal transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-6 xl:flex">
          <a
            href={`tel:${site.phoneLink}`}
            aria-label={`Call Samay Care ${site.phone}`}
            className="group flex items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white transition-all duration-300 group-hover:border-samay-teal group-hover:bg-samay-mint">
              <Phone
                size={15}
                strokeWidth={1.6}
                className="text-samay-navy transition-colors group-hover:text-samay-teal"
              />
            </span>

            <span className="flex flex-col gap-1">
              <span className="text-[8px] font-bold uppercase tracking-[0.19em] text-slate-400">
                Speak with us
              </span>
              <span className="text-[12px] font-bold tracking-wide text-samay-navy">
                {site.phone}
              </span>
            </span>
          </a>

          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="group relative inline-flex min-h-[49px] items-center justify-center gap-5 overflow-hidden rounded-full bg-samay-navy px-6 text-[9px] font-extrabold uppercase tracking-[0.16em] text-white shadow-lg shadow-samay-navy/10 transition-all duration-500 hover:-translate-y-0.5 hover:bg-samay-teal hover:shadow-xl hover:shadow-samay-teal/15"
          >
            <span className="relative z-10">Book a CareBuddy</span>
            <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover:rotate-45 group-hover:bg-white/25">
              <ArrowUpRight size={15} />
            </span>
          </a>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-samay-navy transition-all duration-300 hover:border-samay-teal hover:bg-samay-mint xl:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? (
            <X size={21} strokeWidth={1.6} />
          ) : (
            <Menu size={21} strokeWidth={1.6} />
          )}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-500 ease-in-out xl:hidden ${
          open
            ? "max-h-[900px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="px-6 pb-8 pt-5 md:px-10">

          <div className="mb-5">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.25em] text-samay-teal">
              EXPLORE SAMAY CARE
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Thoughtful assistance for every healthcare journey.
            </p>
          </div>

          <nav className="flex flex-col">

            {regularNavigation.slice(0, 2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="group flex items-center justify-between border-b border-slate-100 py-4 text-[13px] font-semibold text-samay-navy transition-colors hover:text-samay-teal"
              >
                {item.label}
                <ArrowUpRight size={15} className="text-slate-300" />
              </Link>
            ))}

            {/* MOBILE SERVICES ACCORDION */}
            <div className="border-b border-slate-100">
              <div className="flex items-center justify-between py-4">
                <Link
                  href="/services"
                  onClick={closeMobileMenu}
                  className="text-[13px] font-semibold text-samay-navy transition-colors hover:text-samay-teal"
                >
                  Services
                </Link>

                <button
                  type="button"
                  onClick={() => setServicesOpen(!servicesOpen)}
                  aria-label="Toggle services submenu"
                  aria-expanded={servicesOpen}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-samay-mint text-samay-teal"
                >
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              <div
                className={`grid transition-all duration-300 ${
                  servicesOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="space-y-1 pb-4 pl-3">
                    {serviceItems.map((service) => {
                      const Icon = service.icon;

                      return (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={closeMobileMenu}
                          className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-samay-mint"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-samay-mint text-samay-teal">
                            <Icon size={17} />
                          </span>

                          <span className="flex-1">
                            <span className="block text-xs font-bold text-samay-navy">
                              {service.label}
                            </span>
                            <span className="mt-1 block text-[10px] text-slate-500">
                              {service.description}
                            </span>
                          </span>

                          <ArrowUpRight size={14} className="text-slate-300" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {regularNavigation.slice(2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="group flex items-center justify-between border-b border-slate-100 py-4 text-[13px] font-semibold text-samay-navy transition-colors hover:text-samay-teal"
              >
                {item.label}
                <ArrowUpRight size={15} className="text-slate-300" />
              </Link>
            ))}
          </nav>

          {/* MOBILE ACTIONS */}
          <div className="mt-7 grid grid-cols-2 gap-3">
            <a
              href={`tel:${site.phoneLink}`}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-slate-200 px-3 text-[10px] font-bold text-samay-navy transition hover:border-samay-teal"
            >
              <Phone size={14} />
              Call Us
            </a>

            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-samay-navy px-3 text-[10px] font-extrabold uppercase tracking-wider text-white transition hover:bg-samay-teal"
            >
              Book Now
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-samay-teal" />
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Currently serving Delhi NCR
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
