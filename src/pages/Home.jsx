import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Briefcase, Check, Download, FileText, MailCheck, Search, ShieldCheck, Sparkles, Star, Target, Upload, WandSparkles } from "lucide-react";
import { createCV, downloadCVHtml, scoreCV, getStored, setStored } from "../lib";
import { heroFeatures, jobs, pricing, reviews, templates } from "../data";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: "easeOut" },
};

function FeatureVisual({ feature }) {
  const accent = {
    cyan: "bg-cyan-400 border-cyan-200",
    emerald: "bg-emerald-400 border-emerald-200",
    violet: "bg-violet-400 border-violet-200",
    blue: "bg-blue-400 border-blue-200",
  }[feature.accent];

  if (feature.type === "ats") {
    return (
      <div className="mt-5">
        <div className="flex justify-center py-3">
          <div className="flex h-28 w-28 items-center justify-center rounded-full border-[10px] border-emerald-400 bg-emerald-50">
            <div className="text-center"><p className="text-3xl font-black">92%</p><p className="text-xs text-slate-500">ATS</p></div>
          </div>
        </div>
        {["Keywords", "Formatting", "Skills Match"].map((label, i) => (
          <div key={label} className="mt-3">
            <div className="mb-1 flex justify-between text-xs font-bold"><span>{label}</span><span>{[95, 88, 91][i]}%</span></div>
            <div className="h-2.5 rounded-full bg-slate-200"><div className={`${["w-[95%]", "w-[88%]", "w-[91%]"][i]} h-2.5 rounded-full ${i === 0 ? "bg-cyan-400" : i === 1 ? "bg-emerald-400" : "bg-violet-400"}`}></div></div>
          </div>
        ))}
      </div>
    );
  }

  if (feature.type === "templates") {
    return (
      <div className="mt-5 grid grid-cols-3 gap-3">
        {["Free", "Pro", "Exec"].map((name, idx) => (
          <div key={name} className="h-36 rounded-2xl bg-slate-100 p-3 shadow-inner">
            <div className={`mb-3 h-5 w-14 rounded ${idx === 0 ? "bg-cyan-400" : idx === 1 ? "bg-violet-400" : "bg-slate-800"}`}></div>
            <div className="mb-2 h-2 w-full rounded bg-slate-300"></div>
            <div className="mb-4 h-2 w-9/12 rounded bg-slate-300"></div>
            <div className="mb-2 h-2 w-full rounded bg-slate-300"></div>
            <div className="mb-2 h-2 w-7/12 rounded bg-slate-300"></div>
            <p className="mt-4 text-[10px] font-black text-slate-500">{name}</p>
          </div>
        ))}
      </div>
    );
  }

  if (feature.type === "jobs") {
    return (
      <div className="mt-5 space-y-3">
        {jobs.slice(0, 3).map((job) => (
          <div key={job.id} className="flex items-center justify-between rounded-2xl border border-slate-200 p-3">
            <div><p className="text-sm font-black">{job.title}</p><p className="text-xs text-slate-500">{job.location} - {job.match}% match</p></div>
            <span className="rounded-xl bg-blue-400 px-3 py-1.5 text-xs font-black text-slate-950">Apply</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-5">
      <div className="rounded-2xl bg-slate-100 p-5">
        <div className="mb-5 h-5 w-40 rounded bg-slate-800"></div>
        <div className="mb-2 h-3 w-full rounded bg-slate-300"></div>
        <div className="mb-5 h-3 w-10/12 rounded bg-slate-300"></div>
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-2"><div className="h-3 rounded bg-cyan-400"></div><div className="h-3 rounded bg-slate-300"></div><div className="h-3 rounded bg-slate-300"></div></div>
          <div className="col-span-2 space-y-2"><div className="h-3 rounded bg-slate-800"></div><div className="h-3 rounded bg-slate-300"></div><div className="h-3 rounded bg-slate-300"></div></div>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3"><span className="rounded-xl bg-cyan-400 py-3 text-center text-sm font-black">Create CV</span><span className="rounded-xl bg-slate-900 py-3 text-center text-sm font-black text-white">Upload CV</span></div>
    </div>
  );
}

function HeroCarousel() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setActive((v) => (v + 1) % heroFeatures.length), 3100);
    return () => clearInterval(timer);
  }, []);
  const slot = (index) => (index - active + heroFeatures.length) % heroFeatures.length;
  const positions = {
    0: { x: 0, y: 0, scale: 1, opacity: 1, rotate: -2, zIndex: 40 },
    1: { x: 78, y: 90, scale: 0.94, opacity: 0.82, rotate: 2, zIndex: 30 },
    2: { x: 150, y: 178, scale: 0.88, opacity: 0.45, rotate: 6, zIndex: 20 },
    3: { x: 40, y: 318, scale: 0.82, opacity: 0, rotate: 8, zIndex: 10 },
  };

  return (
    <div className="relative min-h-[500px] overflow-hidden lg:min-h-[610px]">
      <div className="absolute inset-0 rounded-full bg-cyan-400/10 blur-3xl"></div>
      <div className="absolute left-6 right-2 top-8 h-[430px] rounded-[42px] border border-white/10 bg-gradient-to-br from-white/10 to-cyan-400/10"></div>
      <div className="absolute right-6 top-0 hidden rounded-3xl bg-white px-5 py-3 text-sm font-black text-slate-950 shadow-xl md:block">AI-powered CV workflow</div>
      <div className="absolute bottom-12 left-5 hidden rounded-3xl bg-cyan-300 px-5 py-3 text-sm font-black text-slate-950 shadow-xl md:block">PDF / DOCX ready</div>
      {heroFeatures.map((feature, index) => (
        <motion.div key={feature.title} animate={positions[slot(index)]} transition={{ type: "spring", stiffness: 82, damping: 18, mass: 0.95 }} className="absolute left-0 top-10 w-[285px] rounded-[32px] border border-cyan-100 bg-white p-6 text-black shadow-2xl sm:left-6 sm:w-[360px] lg:left-4 lg:w-[430px]">
          <div className="flex items-start justify-between gap-4">
            <div><p className="text-sm font-bold text-slate-500">{feature.label}</p><h3 className="mt-1 text-2xl font-black">{feature.title}</h3><p className="mt-1 text-sm text-slate-500">{feature.subtitle}</p></div>
            <div className={`h-14 w-14 shrink-0 rounded-2xl border ${feature.accent === "cyan" ? "bg-cyan-400 border-cyan-200" : feature.accent === "emerald" ? "bg-emerald-400 border-emerald-200" : feature.accent === "violet" ? "bg-violet-400 border-violet-200" : "bg-blue-400 border-blue-200"}`}></div>
          </div>
          <FeatureVisual feature={feature} />
        </motion.div>
      ))}
      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-2">
        {heroFeatures.map((_, index) => <span key={index} className={`h-3 rounded-full transition-all duration-500 ${index === active ? "w-9 bg-cyan-300" : "w-3 bg-white/30"}`} />)}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(79,70,229,0.18),transparent_38%)]"></div>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent"></div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
        <motion.div {...fadeUp}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-200"><Sparkles size={16} /> AI CV Builder - ATS Review - Job Portal</div>
          <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">{/*Create a job-ready*/} Hello, This is Khrystyna, My freelancer.com account was dead, So I can not keep in touch with you. My telegram is @khrystyna0721. Please ping me.<span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">{/*CV in minutes.*/}</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Build an ATS-optimized CV, upload an old CV for review, choose premium templates, and connect it to a job portal in one polished employment platform.</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row"><Link to="/free-cv-review" className="group rounded-2xl bg-cyan-300 px-7 py-4 text-center font-black text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.25)] hover:bg-white">Create My CV With AI <ArrowRight className="ml-2 inline transition group-hover:translate-x-1" size={18} /></Link><Link to="/free-cv-review" className="rounded-2xl border border-cyan-300/40 px-7 py-4 text-center font-black text-white hover:bg-cyan-300/10">Upload Old CV</Link></div>
          <div className="mt-8 grid max-w-xl grid-cols-3 gap-4 text-center"><div className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-2xl font-black text-cyan-300">4</p><p className="text-xs text-slate-400">Core modules</p></div><div className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-2xl font-black text-cyan-300">98%</p><p className="text-xs text-slate-400">ATS target</p></div><div className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-2xl font-black text-cyan-300">0.00</p><p className="text-xs text-slate-400">Free templates</p></div></div>
        </motion.div>
        <HeroCarousel />
      </div>
    </section>
  );
}

function MarketingVisual() {
  return <div className="relative min-h-[420px] rounded-[42px] border border-white/10 bg-slate-900/70 p-5 shadow-2xl overflow-hidden"><div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.20),transparent_28%),radial-gradient(circle_at_80%_60%,rgba(99,102,241,0.18),transparent_35%)]"></div><div className="relative grid h-full grid-cols-2 gap-4"><div className="space-y-4"><div className="rounded-3xl bg-white p-5 text-slate-950 shadow-xl"><p className="text-sm font-black text-cyan-600">ATS Report</p><p className="mt-3 text-4xl font-black">92%</p><div className="mt-4 h-2 rounded-full bg-slate-200"><div className="h-2 w-[92%] rounded-full bg-cyan-400"></div></div></div><div className="rounded-3xl bg-cyan-300 p-5 text-slate-950 shadow-xl"><p className="font-black">AI Recommendations</p><p className="mt-2 text-sm">Add keywords, quantify impact, improve summary.</p></div></div><div className="mt-8 rounded-3xl bg-white p-5 text-slate-950 shadow-xl"><div className="mb-5 h-8 w-32 rounded bg-slate-900"></div><div className="space-y-2"><div className="h-3 rounded bg-slate-200"></div><div className="h-3 w-10/12 rounded bg-slate-200"></div><div className="h-3 w-8/12 rounded bg-slate-200"></div></div><div className="mt-8 grid grid-cols-3 gap-2"><div className="h-28 rounded-xl bg-slate-100"></div><div className="h-28 rounded-xl bg-cyan-100"></div><div className="h-28 rounded-xl bg-slate-100"></div></div></div></div></div>;
}

function FeatureSection() {
  const items = [
    [WandSparkles, "AI CV Builder", "Guided four-step builder with AI-ready content structure and clean preview."],
    [Target, "ATS Score Checker", "Weighted score breakdown for keywords, skills, experience, formatting and semantic match."],
    [FileText, "Premium CV Designs", "Free 0.00 templates plus premium CV designs with payment-ready CTAs."],
    [Briefcase, "Job Portal", "Find jobs, submit CV, employer post job, view applicants and match candidates."],
    [MailCheck, "HR Outreach", "Campaign-ready architecture for bulk CV sending, tracking and reporting."],
    [ShieldCheck, "Secure SaaS", "Secure accounts, role-based workspaces and privacy-focused CV handling for candidates and employers."],
  ];
  return <section className="bg-slate-950 py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><motion.div {...fadeUp} className="mx-auto max-w-3xl text-center"><p className="font-bold text-cyan-300">Platform features</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">Built around visual product storytelling, guided CV workflows and clear job-search actions.</h2><p className="mt-5 text-lg leading-8 text-slate-400">Animated product visuals, CV previews, ATS graphics and job portal cards help visitors understand the platform within seconds.</p></motion.div><div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map(([Icon,title,desc],i)=><motion.div key={title} {...fadeUp} transition={{delay:i*0.04,duration:0.55}} className="group rounded-[30px] border border-white/10 bg-white/[0.04] p-6 hover:-translate-y-2 hover:border-cyan-300/50 hover:bg-white/[0.07] transition"><div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-300 group-hover:bg-cyan-300 group-hover:text-slate-950"><Icon size={25}/></div><h3 className="text-xl font-black">{title}</h3><p className="mt-3 leading-7 text-slate-400">{desc}</p></motion.div>)}</div></div></section>;
}

function CVBuilderSection() {
  const [form, setForm] = useState({ name: "", title: "", industry: "", skills: "", summary: "" });
  const [cv, setCv] = useState(null);
  const [score, setScore] = useState(null);
  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));
  const generate = () => { const nextCV = createCV(form); const nextScore = scoreCV(form); setCv(nextCV); setScore(nextScore); setStored("trendyz_last_cv", { cv: nextCV, score: nextScore.total }); };
  return <section id="free-cv" className="bg-gradient-to-b from-slate-950 to-slate-900 py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]"><motion.div {...fadeUp}><p className="font-bold text-cyan-300">Free AI CV Generator</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">Build, score and preview your CV in one guided flow.</h2><p className="mt-5 text-lg leading-8 text-slate-400">Enter your details, upload an existing CV, preview an improved version and continue toward ATS scoring or export.</p><div className="mt-8 grid grid-cols-2 gap-4">{["Your Details","Work Experience","Qualifications","Additional Info"].map((step,i)=><div key={step} className="rounded-3xl border border-white/10 bg-white/5 p-5"><span className="text-2xl font-black text-cyan-300">0{i+1}</span><p className="mt-2 font-bold">{step}</p></div>)}</div></motion.div><motion.div {...fadeUp} className="rounded-[34px] border border-white/10 bg-white p-5 text-slate-950 shadow-2xl sm:p-7"><div className="grid gap-4 sm:grid-cols-2"><input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-400" placeholder="Full Name" value={form.name} onChange={(e)=>update("name", e.target.value)}/><input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-400" placeholder="Target Job Title" value={form.title} onChange={(e)=>update("title", e.target.value)}/><select className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-400" value={form.industry} onChange={(e)=>update("industry", e.target.value)}><option value="">Select Industry</option><option>Technology</option><option>Finance</option><option>Healthcare</option><option>Marketing</option><option>Human Resources</option></select><input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-400" placeholder="Skills: React, Leadership, Analytics" value={form.skills} onChange={(e)=>update("skills", e.target.value)}/></div><textarea className="mt-4 min-h-32 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-400" placeholder="Paste experience, achievements or current CV summary" value={form.summary} onChange={(e)=>update("summary", e.target.value)}></textarea><div className="mt-5 grid gap-3 sm:grid-cols-2"><button onClick={generate} className="rounded-2xl bg-cyan-400 px-5 py-4 font-black text-slate-950 hover:bg-cyan-300"><WandSparkles className="mr-2 inline" size={18}/>Generate AI CV</button><label className="cursor-pointer rounded-2xl bg-slate-900 px-5 py-4 text-center font-black text-white hover:bg-slate-800"><Upload className="mr-2 inline" size={18}/>Upload Old CV<input type="file" accept=".pdf,.doc,.docx" className="hidden" /></label></div>{cv && <div className="mt-7 rounded-3xl border border-slate-200 bg-slate-50 p-5"><div className="flex items-center justify-between gap-4"><div><h3 className="text-2xl font-black">{cv.name}</h3><p className="text-slate-500">{cv.title}</p></div><span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-black text-emerald-700">ATS {score.total}%</span></div><p className="mt-5 leading-7 text-slate-600">{cv.summary}</p><div className="mt-4 flex flex-wrap gap-2">{cv.skills.map(skill=><span key={skill} className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-bold text-cyan-800">{skill}</span>)}</div><div className="mt-5 grid gap-3 sm:grid-cols-3"><button onClick={()=>downloadCVHtml(cv, score.total)} className="rounded-2xl bg-slate-950 px-4 py-3 font-bold text-white"><Download className="mr-2 inline" size={16}/>HTML CV</button><button onClick={()=>window.print()} className="rounded-2xl border border-slate-300 px-4 py-3 font-bold">Print / PDF</button><Link to="/dashboard" className="rounded-2xl border border-cyan-300 px-4 py-3 text-center font-bold text-cyan-700">Dashboard</Link></div></div>}</motion.div></div></div></section>;
}

function ATSSection() {
  const saved = getStored("trendyz_last_cv", { score: 92 });
  const rows = [["Keyword Match", 91], ["Skills Match", 87], ["Experience Match", 84], ["ATS Formatting", 95], ["Semantic Fit", 88]];
  return <section className="bg-slate-900 py-20"><div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><motion.div {...fadeUp}><div className="rounded-[38px] border border-white/10 bg-white/[0.04] p-8"><div className="mx-auto flex h-52 w-52 items-center justify-center rounded-full border-[18px] border-cyan-300"><div className="text-center"><p className="text-6xl font-black">{saved.score || 92}%</p><p className="text-slate-400">ATS Score</p></div></div><div className="mt-8 space-y-4">{rows.map(([label, val])=><div key={label}><div className="mb-2 flex justify-between text-sm"><span>{label}</span><span>{val}%</span></div><div className="h-3 rounded-full bg-white/10"><div className="h-3 rounded-full bg-cyan-300" style={{width:`${val}%`}}></div></div></div>)}</div></div></motion.div><motion.div {...fadeUp}><p className="font-bold text-cyan-300">ATS score checker</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">Turn a vague CV review into clear action.</h2><p className="mt-5 text-lg leading-8 text-slate-400">The score area is designed for the PRD weighting model: keywords, skills, experience, formatting and semantic fit. It can later connect to OpenAI embeddings, PDF parsing and a database.</p><div className="mt-8 space-y-4">{["Missing keyword recommendations", "ATS-safe formatting guidance", "Role-specific summary improvement", "CV against job description comparison"].map(item=><div key={item} className="flex gap-3"><Check className="mt-1 text-cyan-300" size={20}/><span className="text-slate-300">{item}</span></div>)}</div></motion.div></div></section>;
}

function TemplateSection() {
  return <section className="bg-slate-950 py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><motion.div {...fadeUp} className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"><div><p className="font-bold text-cyan-300">CV designs</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">Choose free CV layouts or order premium designs for a more polished application.</h2></div><Link to="/premium-cv" className="rounded-2xl border border-cyan-300/40 px-6 py-3 text-center font-black hover:bg-cyan-300/10">View all designs</Link></motion.div><div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{templates.map((tpl,i)=><motion.div key={tpl.name} {...fadeUp} transition={{delay:i*0.04,duration:0.55}} className="group rounded-[32px] border border-white/10 bg-white/[0.04] p-5 hover:-translate-y-2 hover:border-cyan-300/50 transition"><div className="rounded-3xl bg-white p-5 text-slate-950"><div className={`mb-5 h-8 w-28 rounded ${i%3===0 ? "bg-cyan-400" : i%3===1 ? "bg-slate-900" : "bg-violet-400"}`}></div><div className="grid grid-cols-3 gap-3"><div className="space-y-2"><div className="h-3 rounded bg-cyan-300"></div><div className="h-3 rounded bg-slate-200"></div><div className="h-3 rounded bg-slate-200"></div><div className="h-3 rounded bg-slate-200"></div></div><div className="col-span-2 space-y-2"><div className="h-3 rounded bg-slate-800"></div><div className="h-3 rounded bg-slate-200"></div><div className="h-3 rounded bg-slate-200"></div><div className="h-3 rounded bg-slate-200"></div><div className="h-3 rounded bg-slate-200"></div></div></div></div><div className="mt-5 flex items-center justify-between"><div><h3 className="font-black">{tpl.name}</h3><p className="text-sm text-slate-400">{tpl.tone}</p></div><span className={`rounded-full px-3 py-1 text-sm font-black ${tpl.price===0 ? "bg-emerald-400/10 text-emerald-300" : "bg-cyan-300 text-slate-950"}`}>{tpl.price===0 ? "0.00 / Free" : `$${tpl.price}`}</span></div></motion.div>)}</div></div></section>;
}

function JobPortalPreview() {
  return <section className="bg-slate-900 py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]"><motion.div {...fadeUp}><p className="font-bold text-cyan-300">Job portal</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">Find jobs, submit CVs and let employers post roles.</h2><p className="mt-5 text-lg leading-8 text-slate-400">Search roles, apply with a prepared CV, or create a hiring workspace to publish new opportunities.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link to="/job-portal" className="rounded-2xl bg-cyan-300 px-6 py-4 text-center font-black text-slate-950">Open Job Portal</Link><Link to="/job-portal" className="rounded-2xl border border-white/10 px-6 py-4 text-center font-black hover:bg-white/5">Post Job Free</Link></div></motion.div><motion.div {...fadeUp} className="space-y-4 rounded-[36px] border border-white/10 bg-white/[0.04] p-5">{jobs.map(job=><div key={job.id} className="rounded-3xl bg-white p-5 text-slate-950 shadow-xl"><div className="flex items-center justify-between"><div><h3 className="font-black">{job.title}</h3><p className="text-sm text-slate-500">{job.company} - {job.location}</p></div><span className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-black text-cyan-700">{job.match}%</span></div><div className="mt-4 flex flex-wrap gap-2">{job.skills.map(s=><span key={s} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{s}</span>)}</div></div>)}</motion.div></div></div></section>;
}

function PricingPreview() {
  return <section className="bg-slate-950 py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><motion.div {...fadeUp} className="mx-auto max-w-3xl text-center"><p className="font-bold text-cyan-300">Pricing</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">Flexible plans for CV tools, professional writing services and employer hiring workflows.</h2></motion.div><div className="mt-12 grid gap-5 lg:grid-cols-3">{pricing.map(plan=><motion.div key={plan.name} {...fadeUp} className={`rounded-[34px] border p-7 ${plan.featured ? "border-cyan-300 bg-cyan-300 text-slate-950 shadow-[0_0_55px_rgba(34,211,238,0.22)]" : "border-white/10 bg-white/[0.04]"}`}><h3 className="text-2xl font-black">{plan.name}</h3><p className={`mt-2 ${plan.featured ? "text-slate-700" : "text-slate-400"}`}>{plan.desc}</p><p className="mt-6 text-5xl font-black">{plan.price}</p><ul className="mt-6 space-y-3">{plan.features.map(f=><li key={f} className="flex gap-3"><Check size={18} className="mt-1"/><span>{f}</span></li>)}</ul><Link to="/pricing" className={`mt-7 block rounded-2xl px-5 py-3 text-center font-black ${plan.featured ? "bg-slate-950 text-white" : "bg-white text-slate-950"}`}>View Package</Link></motion.div>)}</div></div></section>;
}

function ReviewsPreview() { return <section className="bg-slate-900 py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><motion.div {...fadeUp} className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"><div><p className="font-bold text-cyan-300">Reviews</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">Career success stories and customer feedback.</h2></div><Link to="/reviews" className="rounded-2xl border border-cyan-300/40 px-6 py-3 text-center font-black hover:bg-cyan-300/10">See reviews</Link></motion.div><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{reviews.map(r=><motion.div key={r.name} {...fadeUp} className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6"><div className="flex gap-1 text-yellow-300">{Array.from({length:r.rating}).map((_,i)=><Star key={i} size={16} fill="currentColor" />)}</div><p className="mt-5 leading-7 text-slate-300">“{r.quote}”</p><div className="mt-6"><p className="font-black">{r.name}</p><p className="text-sm text-slate-500">{r.role}</p></div></motion.div>)}</div></div></section>}

export default function Home() { return <main><Hero/><FeatureSection/><CVBuilderSection/><ATSSection/><TemplateSection/><JobPortalPreview/><PricingPreview/><ReviewsPreview/><section className="bg-slate-950 px-4 py-20"><div className="mx-auto max-w-5xl rounded-[40px] border border-cyan-300/20 bg-gradient-to-r from-cyan-300 to-blue-400 p-8 text-center text-slate-950 shadow-[0_0_80px_rgba(34,211,238,0.25)] sm:p-12"><h2 className="text-3xl font-black sm:text-5xl">Start building your career toolkit today.</h2><p className="mx-auto mt-5 max-w-2xl text-lg font-semibold text-slate-800">Create, improve and share your CV through one polished employment platform built for candidates and employers.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/free-cv-review" className="rounded-2xl bg-slate-950 px-7 py-4 font-black text-white">Start Free CV Review</Link><Link to="/job-portal" className="rounded-2xl bg-white px-7 py-4 font-black text-slate-950">Open Job Portal</Link></div></div></section></main>; }
