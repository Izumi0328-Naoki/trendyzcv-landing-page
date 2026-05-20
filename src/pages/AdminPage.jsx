import { BarChart3, Briefcase, CreditCard, FileText, ShieldCheck, Users } from "lucide-react";
export default function AdminPage() {
  const metrics = [["Users", 12430, Users], ["CVs Generated", 38912, FileText], ["Active Jobs", 1245, Briefcase], ["Revenue", "$182K", CreditCard], ["ATS Avg", "86%", BarChart3], ["Audit Logs", 537, ShieldCheck]];
  return (
    <main className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-bold text-cyan-300">Admin Console</p>
        <h1 className="mt-4 text-4xl font-black sm:text-6xl">Operations dashboard for platform managers.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-400">Monitor users, CV activity, job posts, payments, reviews and security events from one private workspace.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map(([label, value, Icon]) => <div key={label} className="rounded-[30px] border border-white/10 bg-white/[.04] p-6"><Icon className="text-cyan-300" /><p className="mt-4 text-sm text-slate-400">{label}</p><p className="mt-2 text-4xl font-black">{value}</p></div>)}
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-[34px] border border-white/10 bg-white/[.04] p-6"><h2 className="text-2xl font-black">Recent activity</h2>{["Candidate generated CV", "Employer posted job", "Premium template unlocked", "ATS score completed"].map(i => <div key={i} className="mt-4 rounded-2xl bg-white/5 p-4 text-slate-300">{i}</div>)}</section>
          <section className="rounded-[34px] border border-white/10 bg-white/[.04] p-6"><h2 className="text-2xl font-black">Platform modules</h2>{["Users and roles", "CV templates", "Payments", "Job portal", "Reviews and content"].map(i => <div key={i} className="mt-4 rounded-2xl bg-cyan-300/10 p-4 text-cyan-200">{i}</div>)}</section>
        </div>
      </div>
    </main>
  );
}
