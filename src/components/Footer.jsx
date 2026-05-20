import { Link } from "react-router-dom";
import { brand } from "../data";
import { BriefcaseBusiness, Mail, Phone } from "lucide-react";

export default function Footer() {
  const cols = [
    ["Platform", [["Free CV Review", "/free-cv-review"], ["CV Designs", "/premium-cv"], ["Job Portal", "/job-portal"], ["Pricing", "/pricing"]]],
    ["Services", [["Professional CV Writing", "/our-speciality"], ["LinkedIn Optimization", "/linkedin-optimization"], ["Reviews", "/reviews"], ["Dashboard", "/dashboard"]]],
    ["Company", [["Login", "/login"], ["Privacy Policy", "/privacy"], ["Terms of Service", "/terms"], ["Contact", "/free-cv-review"]]],
  ];

  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-cyan-300/10 p-3 text-cyan-300"><BriefcaseBusiness /></div>
              <div>
                <p className="text-xl font-black tracking-widest text-cyan-300">{brand.name}</p>
                <p className="text-xs text-slate-500">{brand.tagline}</p>
              </div>
            </div>
            <p className="mt-6 max-w-md leading-7 text-slate-400">
              A modern AI-powered employment platform for CV building, ATS scoring, premium CV templates, job portal workflows and professional career services.
            </p>
            <div className="mt-6 space-y-2 text-slate-400">
              <p><Mail className="mr-2 inline" size={16} />{brand.email}</p>
              <p><Phone className="mr-2 inline" size={16} />{brand.phone}</p>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {cols.map(([title, links]) => (
              <div key={title}>
                <h3 className="font-black text-white">{title}</h3>
                <div className="mt-4 space-y-3">
                  {links.map(([label, href]) => <Link key={label} to={href} className="block text-slate-400 hover:text-cyan-300">{label}</Link>)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-slate-500">© 2026 TRENDYZCV.COM. All rights reserved.</div>
      </div>
    </footer>
  );
}
