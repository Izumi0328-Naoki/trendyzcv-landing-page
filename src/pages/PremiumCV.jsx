import { templates } from "../data";
import { Check, CreditCard, Palette } from "lucide-react";

export default function PremiumCV() {
  return (
    <main className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-bold text-cyan-300">CV Designs</p>
        <h1 className="mt-4 text-4xl font-black sm:text-6xl">Professional resume templates with free and premium options.</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">Choose a clean ATS-safe layout, start with a free template, or order a premium design for a stronger visual presentation.</p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((tpl, i) => <div key={tpl.name} className="rounded-[34px] border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-2 hover:border-cyan-300/50"><div className="overflow-hidden rounded-3xl bg-white p-3 text-slate-950"><img src={`/visuals/cv-template-${i + 1}.svg`} alt={`${tpl.name} preview`} className="h-72 w-full rounded-2xl object-cover" /></div><div className="mt-5 flex items-center justify-between"><div><h2 className="text-xl font-black">{tpl.name}</h2><p className="text-sm text-slate-400">{tpl.tone} · ATS-safe layout</p></div><span className={`rounded-full px-3 py-1 text-sm font-black ${tpl.price === 0 ? "bg-emerald-400/10 text-emerald-300" : "bg-cyan-300 text-slate-950"}`}>{tpl.price === 0 ? "0.00 / Free" : `$${tpl.price}`}</span></div><button className={`mt-5 w-full rounded-2xl px-5 py-3 font-black ${tpl.price === 0 ? "bg-white text-slate-950" : "bg-cyan-300 text-slate-950"}`}>{tpl.price === 0 ? <><Check className="mr-2 inline" />Use Free Template</> : <><CreditCard className="mr-2 inline" />Buy and Order</>}</button></div>)}
        </div>
      </div>
    </main>
  );
}
