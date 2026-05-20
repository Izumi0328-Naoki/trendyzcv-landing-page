import { Briefcase, Download, FileText, Send, Star, Target, UserRound } from "lucide-react";
import { getStored } from "../lib";

export default function DashboardPage() {
  const user = getStored("trendyz_user", { name: "Candidate User", role: "candidate" });
  const saved = getStored("trendyz_last_cv", null);
  const applications = getStored("trendyz_applications", []);
  const postedJobs = getStored("trendyz_jobs", []);
  const isEmployer = user.role === "employer";
  const cards = isEmployer
    ? [["Active Jobs", postedJobs.length, Briefcase], ["Applicants", applications.length, UserRound], ["Shortlist", 4, Star], ["Match Avg", "86%", Target]]
    : [["Saved CVs", saved ? 1 : 0, FileText], ["ATS Score", saved?.score || 92, Target], ["Applications", applications.length, Send], ["Plan", "Free", Star]];

  return (
    <main className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-bold text-cyan-300">{isEmployer ? "Employer Workspace" : "Candidate Workspace"}</p>
            <h1 className="mt-4 text-4xl font-black sm:text-6xl">Welcome, {user.name}</h1>
            <p className="mt-4 text-slate-400">{isEmployer ? "Manage job posts, review applicants and track candidate interest." : "Manage your CV, ATS score, templates and job applications from one place."}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 capitalize"><UserRound className="mr-2 inline text-cyan-300" /> {user.role}</div>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(([label, value, Icon]) => <div key={label} className="rounded-[30px] border border-white/10 bg-white/[.04] p-6 transition hover:-translate-y-1 hover:border-cyan-300/40"><Icon className="text-cyan-300" /><p className="mt-4 text-sm text-slate-400">{label}</p><p className="mt-2 text-3xl font-black">{value}</p></div>)}
        </div>
        {isEmployer ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <section className="rounded-[34px] border border-white/10 bg-white/[.04] p-6"><h2 className="text-2xl font-black">Job posts</h2><div className="mt-5 space-y-3">{postedJobs.length ? postedJobs.map(job => <div key={job.id} className="rounded-3xl bg-white p-5 text-slate-950"><p className="font-black">{job.title}</p><p className="text-sm text-slate-500">{job.company} · {job.location}</p></div>) : <p className="text-slate-400">Post your first role from the Job Portal page.</p>}</div></section>
            <section className="rounded-[34px] border border-white/10 bg-white/[.04] p-6"><h2 className="text-2xl font-black">Recent applicants</h2><div className="mt-5 space-y-3">{applications.length ? applications.map(app => <div key={app.id} className="rounded-3xl bg-white p-5 text-slate-950"><p className="font-black">{app.job}</p><p className="text-sm text-slate-500">{app.status} · {app.match}% match</p></div>) : <p className="text-slate-400">Applicant activity will appear here.</p>}</div></section>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <section className="rounded-[34px] border border-white/10 bg-white/[.04] p-6"><h2 className="text-2xl font-black">Latest CV</h2>{saved ? <div className="mt-5 rounded-3xl bg-white p-5 text-slate-950"><h3 className="text-xl font-black">{saved.cv.name}</h3><p className="text-slate-500">{saved.cv.title}</p><p className="mt-4 w-fit rounded-full bg-emerald-100 px-4 py-2 text-sm font-black text-emerald-700">ATS {saved.score}%</p><button onClick={() => window.print()} className="mt-5 rounded-2xl bg-slate-950 px-5 py-3 font-black text-white"><Download className="mr-2 inline" />Print / Download</button></div> : <p className="mt-5 text-slate-400">No CV yet. Create one from Free CV Review.</p>}</section>
            <section className="rounded-[34px] border border-white/10 bg-white/[.04] p-6"><h2 className="text-2xl font-black">Applications</h2><div className="mt-5 space-y-3">{applications.length ? applications.map(app => <div key={app.id} className="rounded-3xl bg-white p-5 text-slate-950"><p className="font-black">{app.job}</p><p className="text-sm text-slate-500">{app.company} · {app.status} · {app.match}% match</p></div>) : <p className="text-slate-400">No applications submitted yet.</p>}</div></section>
          </div>
        )}
      </div>
    </main>
  );
}
