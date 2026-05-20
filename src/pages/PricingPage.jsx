import { pricing } from "../data";
import { Check, CreditCard, MailCheck, Star } from "lucide-react";

export default function PricingPage() {
  const services = ["Professional CV Writing", "Cover Letter", "LinkedIn Profile", "CV + Cover Letter Bundle", "Employer Job Post", "Bulk HR Outreach"];
  return (
    <main className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-bold text-cyan-300">Prices</p>
        <h1 className="mt-4 text-4xl font-black sm:text-6xl">Clear packages for CV tools, expert services and hiring workflows.</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">Choose a free starting point, unlock advanced CV features, or order expert career services when you want professional support.</p>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricing.map(plan => <div key={plan.name} className={`rounded-[36px] border p-7 ${plan.featured ? "border-cyan-300 bg-cyan-300 text-slate-950" : "border-white/10 bg-white/[.04]"}`}><div className="flex items-center justify-between"><h2 className="text-2xl font-black">{plan.name}</h2>{plan.featured && <Star fill="currentColor" />}</div><p className={`mt-3 ${plan.featured ? "text-slate-700" : "text-slate-400"}`}>{plan.desc}</p><p className="mt-6 text-5xl font-black">{plan.price}</p><ul className="mt-6 space-y-3">{plan.features.map(f => <li key={f} className="flex gap-3"><Check /> {f}</li>)}</ul><button className={`mt-7 w-full rounded-2xl px-5 py-3 font-black ${plan.featured ? "bg-slate-950 text-white" : "bg-white text-slate-950"}`}><CreditCard className="mr-2 inline" />Select Package</button></div>)}
        </div>
        <section className="mt-16 rounded-[36px] border border-white/10 bg-white/[.04] p-7">
          <h2 className="text-3xl font-black">Career service packages</h2>
          <p className="mt-3 max-w-3xl text-slate-400">Order one-time professional support for CV writing, cover letters, LinkedIn optimization and employer visibility.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => <div key={s} className="rounded-3xl bg-white p-5 text-slate-950 shadow-xl"><p className="font-black">{s}</p><p className="mt-2 text-sm text-slate-500">Professional review and service delivery</p><p className="mt-5 text-3xl font-black">${[50, 35, 69, 95, 50, 140][i]}</p><button className="mt-5 w-full rounded-2xl bg-slate-950 px-4 py-3 font-black text-white">Order Service</button></div>)}
          </div>
        </section>
        <section className="mt-10 rounded-[36px] border border-cyan-300/20 bg-cyan-300/10 p-7">
          <MailCheck className="text-cyan-300" /><h2 className="mt-4 text-2xl font-black">Bulk outreach packages</h2><p className="mt-3 text-slate-400">Reach HR contacts through package-based outreach with tracking, reporting and compliance controls.</p>
        </section>
      </div>
    </main>
  );
}
