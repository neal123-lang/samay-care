 "use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/lib/site";

export default function FAQList() {
  const [active, setActive] = useState<number | null>(0);
  return <div className="divide-y divide-slate-200 border-y border-slate-200">{faqs.map(([q, a], i) => <div key={q} className="py-5"><button onClick={() => setActive(active === i ? null : i)} className="flex w-full items-center justify-between gap-5 text-left"><span className="text-base font-semibold text-samay-navy md:text-lg">{q}</span>{active === i ? <Minus className="shrink-0 text-samay-teal"/> : <Plus className="shrink-0 text-samay-teal"/>}</button>{active === i && <p className="max-w-3xl pt-4 text-sm leading-7 text-slate-600">{a}</p>}</div>)}</div>;
}
