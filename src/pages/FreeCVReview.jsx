import { useState } from "react";
import { motion } from "framer-motion";
import { FileUp, WandSparkles, Check, Download } from "lucide-react";
import { createCV, scoreCV, downloadCVHtml, setStored } from "../lib";

export default function FreeCVReview() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", title: "", skills: "", summary: "" });
  const [result, setResult] = useState(null);
  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const runReview = () => {
    const cv = createCV({ ...form, industry: "Professional Services" });
    const score = scoreCV(cv);
    const next = { cv, score: score.total, breakdown: score };
    setResult(next);
    setStored("trendyz_last_cv", next);
  };

  return (
    <main className="bg-slate-950 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <section>
          <p className="font-bold text-cyan-300">Free CV Review</p>
          <h1 className="mt-4 text-4xl font-black sm:text-6xl">Upload your CV and see how strong it looks to recruiters.</h1>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            Add your details or upload an existing CV to receive an ATS-style score preview, improvement guidance and a cleaner application-ready CV structure.
          </p>
          <div className="mt-8 rounded-[34px] border border-white/10 bg-white/[0.04] p-6">
            <h2 className="text-2xl font-black">What the review checks</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {["ATS formatting", "Keyword clarity", "Skills alignment", "Recruiter readability"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-slate-300"><Check className="text-cyan-300" size={18} /> {item}</div>
              ))}
            </div>
          </div>
        </section>
        <section className="rounded-[36px] border border-white/10 bg-white p-6 text-slate-950 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-cyan-100 p-3 text-cyan-700"><FileUp /></div>
            <div><h2 className="text-2xl font-black">Get Your Free CV Review</h2><p className="text-sm text-slate-500">Receive a clear score and improvement plan.</p></div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <input className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Name" value={form.name} onChange={(e) => update("name", e.target.value)} />
            <input className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Email" value={form.email} onChange={(e) => update("email", e.target.value)} />
            <input className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Phone" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
            <input className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Target job title" value={form.title} onChange={(e) => update("title", e.target.value)} />
          </div>
          <input className="mt-4 w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Skills separated by commas" value={form.skills} onChange={(e) => update("skills", e.target.value)} />
          <textarea className="mt-4 min-h-28 w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Paste CV summary or achievements" value={form.summary} onChange={(e) => update("summary", e.target.value)} />
          <label className="mt-4 flex cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-cyan-200 bg-cyan-50 px-4 py-6 text-center font-bold text-cyan-700">
            Upload old CV PDF/DOCX
            <input type="file" accept=".pdf,.doc,.docx" className="hidden" />
          </label>
          <button onClick={runReview} className="mt-5 w-full rounded-2xl bg-cyan-400 px-5 py-4 font-black text-slate-950 hover:bg-cyan-300"><WandSparkles className="mr-2 inline" />Review My CV</button>
          {result && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-7 rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between"><h3 className="text-2xl font-black">ATS Score</h3><span className="rounded-full bg-emerald-100 px-4 py-2 font-black text-emerald-700">{result.score}%</span></div>
              <div className="mt-5 space-y-3">
                {Object.entries(result.breakdown.breakdown).map(([label, value]) => (
                  <div key={label}><div className="mb-1 flex justify-between text-sm font-bold"><span>{label}</span><span>{value}%</span></div><div className="h-3 rounded-full bg-slate-200"><motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} className="h-3 rounded-full bg-cyan-400" /></div></div>
                ))}
              </div>
              <button onClick={() => downloadCVHtml(result.cv, result.score)} className="mt-5 rounded-2xl bg-slate-950 px-5 py-3 font-black text-white"><Download className="mr-2 inline" />Download Review CV</button>
            </motion.div>
          )}
        </section>
      </div>
    </main>
  );
}
