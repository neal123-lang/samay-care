export default function SectionHeading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return <div className="max-w-3xl">
    <p className={`mb-5 text-[10px] font-extrabold tracking-[.25em] ${light ? "text-[#65d1c7]" : "text-samay-teal"}`}>{eyebrow}</p>
    <h2 className={`text-3xl font-medium leading-[1.12] tracking-[-.045em] md:text-5xl ${light ? "text-white" : "text-samay-navy"}`}>{title}</h2>
    {text && <p className={`mt-6 max-w-2xl text-base leading-8 ${light ? "text-white/65" : "text-slate-600"}`}>{text}</p>}
  </div>;
}
