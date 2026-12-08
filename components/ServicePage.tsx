import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import { site } from "@/lib/site";

type Props = { eyebrow: string; title: string; description: string; keyword: string; points: readonly (readonly [string, string])[] };
export default function ServicePage({ eyebrow, title, description, keyword, points }: Props) {
  return <>
    <section className="relative overflow-hidden bg-[#edf5f3]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-20 md:px-12 md:py-28 lg:grid-cols-[1.05fr_.95fr] lg:px-16">
        <div><p className="text-[10px] font-extrabold tracking-[.25em] text-samay-teal">{eyebrow}</p><h1 className="mt-6 max-w-3xl text-4xl font-medium leading-[1.08] tracking-[-.05em] text-samay-navy md:text-6xl">{title}</h1><p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">{description}</p><div className="mt-9 flex flex-wrap gap-3"><a href={site.bookingUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-samay-navy px-6 py-4 text-xs font-bold text-white">Book a CareBuddy <ArrowUpRight size={15}/></a><Link href="/how-it-works" className="rounded-full border border-slate-300 px-6 py-4 text-xs font-bold text-samay-navy">How it works</Link></div><p className="mt-6 text-xs text-slate-500"><ShieldCheck className="mr-2 inline text-samay-teal" size={15}/>Trained and verified, non-clinical assistance</p></div>
        <div className="relative"><div className="aspect-[5/5.3] overflow-hidden rounded-[2rem] bg-slate-200"><img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85" alt="Healthcare professional guiding a patient through a hospital corridor" className="h-full w-full object-cover"/></div><div className="absolute -bottom-5 -left-4 max-w-[250px] rounded-2xl bg-white p-5 shadow-xl md:-left-8"><p className="text-xs font-bold text-samay-teal">A MORE SUPPORTED JOURNEY</p><p className="mt-2 text-sm leading-6 text-samay-navy">A real person on the ground. Your family stays connected.</p></div></div>
      </div>
    </section>
    <section className="px-6 py-20 md:px-12 md:py-28 lg:px-16"><div className="mx-auto max-w-[1320px]"><SectionHeading eyebrow={keyword.toUpperCase()} title="Practical help, thoughtfully coordinated." text="A CareBuddy helps with the non-clinical steps around a hospital visit, so patients and families can spend less energy navigating the process."/><div className="mt-14 grid gap-4 md:grid-cols-2">{points.map(([title, text], i) => <div key={title} className="rounded-3xl border border-slate-200 bg-white p-8 md:p-10"><span className="text-xs font-bold tracking-[.2em] text-samay-teal">0{i+1}</span><h3 className="mt-6 text-2xl font-medium tracking-tight text-samay-navy">{title}</h3><p className="mt-4 text-sm leading-7 text-slate-600">{text}</p><CheckCircle2 className="mt-8 text-samay-teal" size={21}/></div>)}</div></div></section>
    <section className="bg-samay-mint px-6 py-20 md:px-12 md:py-24 lg:px-16"><div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-2"><div><p className="text-[10px] font-extrabold tracking-[.25em] text-samay-teal">THE SAMAY CARE DIFFERENCE</p><h2 className="mt-5 text-3xl font-medium tracking-tight text-samay-navy md:text-4xl">Human presence, supported by thoughtful coordination.</h2></div><div className="space-y-5 text-sm leading-7 text-slate-600"><p>CareBuddies help with practical coordination: registration, queues, navigation, diagnostics, pharmacy-related tasks and family updates where available.</p><p>They do not replace doctors, nurses or other licensed healthcare professionals. Clinical decisions, diagnosis and treatment remain with the treating medical team.</p></div></div></section>
    <CTA/>
  </>;
}
