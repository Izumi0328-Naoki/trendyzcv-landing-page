import { Link } from "react-router-dom";
import { specialityItems } from "../data";
import { ArrowRight, BadgeCheck, FileText, PenLine, Sparkles } from "lucide-react";

export default function OurSpecialityPage() {
  return (
    <main className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-bold text-cyan-300">Our Speciality</p>
        <h1 className="mt-4 text-4xl font-black sm:text-6xl">Professional career services that support every application.</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
          TRENDYZCV combines AI-powered tools with optional expert services for candidates who want stronger CVs, cover letters, LinkedIn profiles and international application documents.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {specialityItems.map((item, i) => (
            <div key={item.title} className="group rounded-[34px] border border-white/10 bg-white/[.04] p-7 transition hover:-translate-y-2 hover:border-cyan-300/50">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-300">{i % 3 === 0 ? <FileText /> : i % 3 === 1 ? <PenLine /> : <BadgeCheck />}</div>
              <h2 className="text-2xl font-black">{item.title}</h2>
              <p className="mt-4 leading-7 text-slate-400">{item.desc}</p>
              <Link to={item.title.includes("LinkedIn") ? "/linkedin-optimization" : "/pricing"} className="mt-6 inline-flex items-center font-black text-cyan-300">View service <ArrowRight className="ml-2" size={18} /></Link>
            </div>
          ))}
        </div>
        <section className="mt-16 grid gap-8 rounded-[40px] border border-white/10 bg-white/[.04] p-7 lg:grid-cols-2">
          <div>
            <Sparkles className="text-cyan-300" />
            <h2 className="mt-4 text-3xl font-black">Expert support, connected to the platform.</h2>
            <p className="mt-4 leading-8 text-slate-400">
              Users can start with free AI tools, then order professional help when they need a stronger document, LinkedIn rewrite, cover letter, personal statement or international CV format.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["CV Review", "Cover Letter", "LinkedIn", "International CV"].map((label, i) => (
              <div key={label} className="rounded-3xl bg-white p-4 text-slate-950 shadow-xl">
                <div className={`h-24 rounded-2xl ${i % 2 ? "bg-gradient-to-br from-violet-100 to-blue-100" : "bg-gradient-to-br from-cyan-100 to-blue-100"}`}></div>
                <div className="mt-4 h-4 w-24 rounded bg-slate-800"></div>
                <p className="mt-3 text-sm font-bold text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
