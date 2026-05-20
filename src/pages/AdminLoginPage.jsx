import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { setStored } from "../lib";

export default function AdminLoginPage() {
  const nav = useNavigate();
  const login = () => {
    setStored("trendyz_user", { name: "Admin User", role: "admin" });
    nav("/admin");
  };
  return (
    <main className="bg-slate-950 py-20">
      <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[36px] border border-white/10 bg-white p-7 text-slate-950 shadow-2xl">
          <ShieldCheck className="text-cyan-600" />
          <h1 className="mt-4 text-3xl font-black">Admin access</h1>
          <p className="mt-3 text-slate-500">Restricted operational access for authorized platform managers.</p>
          <input className="mt-6 w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Admin email" />
          <input className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Password" type="password" />
          <button onClick={login} className="mt-5 w-full rounded-2xl bg-slate-950 px-5 py-4 font-black text-white">Enter Admin Console</button>
        </div>
      </div>
    </main>
  );
}
