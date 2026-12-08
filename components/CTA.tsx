import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function CTA({ title = "A little more support can make the journey feel different.", text = "Arrange a CareBuddy for yourself or someone you love. We're here to help simplify the practical side of the hospital journey." }: { title?: string; text?: string }) {
  return <section className="px-5 py-16 md:px-10 md:py-24">
    <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[2rem] bg-samay-navy px-7 py-12 md:px-16 md:py-16">
      <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" /><div className="absolute -right-5 -top-16 h-64 w-64 rounded-full border border-white/10" />
      <div className="relative max-w-3xl"><p className="text-[10px] font-extrabold tracking-[.25em] text-[#65d1c7]">TIME. CARE. ALWAYS.</p><h2 className="mt-5 text-3xl font-medium leading-tight tracking-[-.04em] text-white md:text-5xl">{title}</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 md:text-base">{text}</p><div className="mt-9 flex flex-wrap gap-3"><a href={site.bookingUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-samay-teal px-6 py-4 text-xs font-bold text-white transition hover:bg-[#078c8b]">Book a CareBuddy <ArrowUpRight size={16}/></a><a href={`tel:${site.phoneLink}`} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-4 text-xs font-bold text-white"><Phone size={15}/> Speak to our team</a></div></div>
    </div>
  </section>;
}
