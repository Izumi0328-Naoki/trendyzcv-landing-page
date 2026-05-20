import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Briefcase, User, LockKeyhole, ArrowRight } from "lucide-react";
import { setStored } from "../lib";

export default function LoginPage() {
  const [role, setRole] = useState("candidate");
  const nav = useNavigate();

  const login = () => {
    setStored("trendyz_user", {
      name: role === "employer" ? "Employer Account" : "Candidate User",
      role,
    });
    nav("/dashboard");
  };

  const roles = [
    { key: "candidate", label: "Candidate", desc: "Create CVs, check ATS score, save applications.", Icon: User },
    { key: "employer", label: "Employer", desc: "Post jobs, review applicants and manage hiring activity.", Icon: Briefcase },
  ];

  return (
    <main className="bg-slate-950 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="font-bold text-cyan-300">Secure Login</p>
          <h1 className="mt-4 text-4xl font-black sm:text-6xl">Access your career or hiring workspace.</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-400">
            Choose the workspace that matches your goal. Candidates can build and optimize CVs, while employers can manage jobs and applicants.
          </p>
          <div className="mt-8 rounded-[32px] border border-white/10 bg-white/[0.04] p-6">
            <LockKeyhole className="text-cyan-300" />
            <h2 className="mt-4 text-2xl font-black">Private workspace access</h2>
            <p className="mt-3 leading-7 text-slate-400">Account data, CVs and applications are separated by user role for a clean professional experience.</p>
          </div>
        </div>
        <div className="rounded-[36px] border border-white/10 bg-white p-6 text-slate-950 shadow-2xl">
          <h2 className="text-2xl font-black">Continue as</h2>
          <div className="mt-6 grid gap-3">
            {roles.map(({ key, Icon, label, desc }) => (
              <button key={key} onClick={() => setRole(key)} className={`rounded-2xl border p-5 text-left transition ${role === key ? "border-cyan-400 bg-cyan-50 shadow-lg" : "border-slate-200 hover:border-cyan-200"}`}>
                <div className="flex items-start gap-4">
                  <Icon className="mt-1" />
                  <div><p className="font-black">{label}</p><p className="mt-1 text-sm text-slate-500">{desc}</p></div>
                </div>
              </button>
            ))}
          </div>
          <button onClick={login} className="mt-6 w-full rounded-2xl bg-cyan-400 px-5 py-4 font-black text-slate-950 hover:bg-cyan-300">
            Continue <ArrowRight className="ml-2 inline" size={18} />
          </button>
        </div>
      </div>
    </main>
  );
}
