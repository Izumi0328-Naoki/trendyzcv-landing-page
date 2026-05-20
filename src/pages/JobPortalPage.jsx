import { useState } from "react";
import { jobs } from "../data";
import { Briefcase, Building2, Filter, MapPin, Search, Send, Users } from "lucide-react";
import { getStored, setStored } from "../lib";

export default function JobPortalPage() {
  const user = getStored("trendyz_user", null);
  const role = user?.role || "guest";
  const [query, setQuery] = useState("");
  const [posted, setPosted] = useState(getStored("trendyz_jobs", []));
  const [applications, setApplications] = useState(getStored("trendyz_applications", []));
  const [jobForm, setJobForm] = useState({ title: "", company: "", location: "Remote" });
  const all = [...posted, ...jobs];
  const filtered = all.filter(j => `${j.title} ${j.company} ${j.location}`.toLowerCase().includes(query.toLowerCase()));

  const apply = (job) => {
    const next = [...applications, { id: Date.now(), job: job.title, company: job.company, status: "Submitted", match: job.match || 86 }];
    setApplications(next); setStored("trendyz_applications", next);
  };
  const postJob = () => {
    if (!jobForm.title || !jobForm.company) return;
    const next = [{ id: Date.now(), ...jobForm, type: "Full Time", skills: ["Communication", "ATS", "Hiring"], match: 86 }, ...posted];
    setPosted(next); setStored("trendyz_jobs", next); setJobForm({ title: "", company: "", location: "Remote" });
  };

  const CandidatePanel = () => (
    <section>
      <div className="rounded-[34px] border border-white/10 bg-white/[.04] p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex flex-1 items-center gap-3 rounded-2xl bg-white px-4 py-3 text-slate-950"><Search /><input className="w-full outline-none" placeholder="Search jobs by title, company or location" value={query} onChange={e => setQuery(e.target.value)} /></div>
          <button className="rounded-2xl bg-cyan-300 px-6 py-3 font-black text-slate-950"><Filter className="mr-2 inline" />Filter</button>
        </div>
        <div className="mt-5 space-y-4">
          {filtered.map(job => <div key={job.id} className="rounded-3xl bg-white p-5 text-slate-950 shadow-xl"><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><h2 className="text-xl font-black">{job.title}</h2><p className="mt-1 flex items-center gap-2 text-slate-500"><Building2 size={16} />{job.company}</p><p className="mt-1 flex items-center gap-2 text-slate-500"><MapPin size={16} />{job.location} · {job.type}</p></div><span className="rounded-full bg-cyan-100 px-4 py-2 text-sm font-black text-cyan-700">{job.match || 86}% match</span></div><div className="mt-4 flex flex-wrap gap-2">{job.skills.map(s => <span key={s} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{s}</span>)}</div><div className="mt-5 flex flex-col gap-3 sm:flex-row"><button onClick={() => apply(job)} className="rounded-2xl bg-slate-950 px-5 py-3 font-black text-white"><Send className="mr-2 inline" />Apply With CV</button><button className="rounded-2xl border border-slate-200 px-5 py-3 font-black">View Details</button></div></div>)}
        </div>
      </div>
    </section>
  );

  const EmployerPanel = () => (
    <aside className="space-y-6">
      <div className="rounded-[34px] border border-white/10 bg-cyan-300 p-6 text-slate-950 shadow-2xl"><Briefcase /><h2 className="mt-4 text-2xl font-black">Post a Job</h2><p className="mt-2 text-sm font-semibold text-slate-700">Create a role and start collecting candidate CVs.</p><input className="mt-5 w-full rounded-2xl px-4 py-3" placeholder="Job title" value={jobForm.title} onChange={e => setJobForm({ ...jobForm, title: e.target.value })} /><input className="mt-3 w-full rounded-2xl px-4 py-3" placeholder="Company" value={jobForm.company} onChange={e => setJobForm({ ...jobForm, company: e.target.value })} /><input className="mt-3 w-full rounded-2xl px-4 py-3" placeholder="Location" value={jobForm.location} onChange={e => setJobForm({ ...jobForm, location: e.target.value })} /><button onClick={postJob} className="mt-4 w-full rounded-2xl bg-slate-950 px-5 py-3 font-black text-white">Publish Job</button></div>
      <div className="rounded-[34px] border border-white/10 bg-white/[.04] p-6"><Users className="text-cyan-300" /><h2 className="mt-4 text-2xl font-black">Applicant activity</h2><p className="mt-3 text-slate-400">Review applications and match scores from candidate submissions.</p><div className="mt-5 space-y-3">{applications.length ? applications.map(app => <div key={app.id} className="rounded-2xl bg-white/5 p-4"><p className="font-bold">{app.job}</p><p className="text-sm text-slate-400">{app.status} · {app.match}% match</p></div>) : <p className="text-sm text-slate-500">Applications will appear here after candidates apply.</p>}</div></div>
    </aside>
  );

  return (
    <main className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-bold text-cyan-300">Job Portal</p>
        <h1 className="mt-4 text-4xl font-black sm:text-6xl">A career marketplace for candidates and employers.</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">Candidates can find roles and apply with optimized CVs. Employers can publish jobs and review applicant matches from a dedicated workspace.</p>
        {role === "employer" ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]"><EmployerPanel /><CandidatePanel /></div>
        ) : role === "candidate" ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_.8fr]"><CandidatePanel /><div className="rounded-[34px] border border-white/10 bg-white/[.04] p-6"><h2 className="text-2xl font-black">My applications</h2><div className="mt-5 space-y-3">{applications.length ? applications.map(app => <div key={app.id} className="rounded-2xl bg-white/5 p-4"><p className="font-bold">{app.job}</p><p className="text-sm text-slate-400">{app.company} · {app.status}</p></div>) : <p className="text-slate-400">Apply to a job and your application history will appear here.</p>}</div></div></div>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_.8fr]"><CandidatePanel /><div className="space-y-6"><div className="rounded-[34px] border border-white/10 bg-cyan-300 p-6 text-slate-950"><Briefcase /><h2 className="mt-4 text-2xl font-black">For employers</h2><p className="mt-3 text-slate-700">Create an employer workspace to post jobs, collect CVs and review applicant matches.</p><a href="/login" className="mt-5 block rounded-2xl bg-slate-950 px-5 py-3 text-center font-black text-white">Employer Login</a></div><div className="rounded-[34px] border border-white/10 bg-white/[.04] p-6"><Users className="text-cyan-300" /><h2 className="mt-4 text-2xl font-black">For job seekers</h2><p className="mt-3 text-slate-400">Create a candidate workspace to upload CVs and track applications.</p><a href="/login" className="mt-5 block rounded-2xl bg-white px-5 py-3 text-center font-black text-slate-950">Candidate Login</a></div></div></div>
        )}
      </div>
    </main>
  );
}
