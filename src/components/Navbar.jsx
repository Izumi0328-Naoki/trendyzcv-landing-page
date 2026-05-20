import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BriefcaseBusiness, Globe2, Mail, Menu, Phone, X } from "lucide-react";
import { brand, specialityItems } from "../data";
import { getStored } from "../lib";

const navClass = ({ isActive }) =>
  `transition hover:text-cyan-300 ${isActive ? "text-cyan-300" : "text-slate-300"}`;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [specialityOpen, setSpecialityOpen] = useState(false);
  const [jobOpen, setJobOpen] = useState(false);
  const user = getStored("trendyz_user", null);
  const close = () => setIsOpen(false);

  const jobLinks = user?.role === "candidate"
    ? [["Find Jobs", "/job-portal"], ["My Applications", "/dashboard"], ["Upload CV", "/free-cv-review"]]
    : user?.role === "employer"
    ? [["Post a Job", "/job-portal"], ["Applicants", "/dashboard"], ["Employer Dashboard", "/dashboard"]]
    : [["For Job Seekers", "/job-portal"], ["For Employers", "/login"], ["Find Jobs", "/job-portal"]];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hidden items-center justify-between border-b border-white/10 py-2 text-xs text-slate-400 lg:flex">
          <div className="flex items-center gap-4">
            <Link to={user ? "/dashboard" : "/login"} className="hover:text-cyan-300">{user ? `${user.role} workspace` : "Log in"}</Link>
            <button className="flex items-center gap-1 hover:text-cyan-300"><Globe2 size={14} /> Country</button>
            <span>{brand.tagline}</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={`mailto:${brand.email}`} className="flex items-center gap-1 hover:text-cyan-300"><Mail size={14} /> {brand.email}</a>
            <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className="flex items-center gap-1 hover:text-cyan-300"><Phone size={14} /> {brand.phone}</a>
            <Link to={user?.role === "employer" ? "/job-portal" : "/login"} className="font-semibold text-white hover:text-cyan-300">Post Job Free</Link>
          </div>
        </div>

        <div className="flex items-center justify-between py-4">
          <Link to="/" onClick={close} className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-300 shadow-[0_0_40px_rgba(34,211,238,0.15)]">
              <BriefcaseBusiness size={21} />
            </div>
            <div>
              <p className="text-lg font-black tracking-[0.16em] text-cyan-300 sm:text-xl">{brand.name}</p>
              <p className="hidden text-[10px] font-semibold tracking-[0.18em] text-slate-500 sm:block">{brand.tagline}</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-semibold xl:flex">
            <NavLink to="/" className={navClass}>Home</NavLink>
            <NavLink to="/free-cv-review" className={navClass}>Free CV Review</NavLink>
            <div className="relative" onMouseEnter={() => setSpecialityOpen(true)} onMouseLeave={() => setSpecialityOpen(false)}>
              <NavLink to="/our-speciality" className={navClass}>Our Speciality</NavLink>
              {specialityOpen && (
                <div className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-5">
                  <div className="rounded-3xl border border-white/10 bg-slate-900/95 p-3 shadow-2xl backdrop-blur-xl">
                    {specialityItems.map((item) => (
                      <Link key={item.title} to={item.title.includes("LinkedIn") ? "/linkedin-optimization" : "/our-speciality"} className="block rounded-2xl px-4 py-3 text-slate-300 hover:bg-cyan-300/10 hover:text-cyan-300">
                        <span className="block font-bold">{item.title}</span>
                        <span className="text-xs text-slate-500">{item.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <NavLink to="/premium-cv" className={navClass}>CV Designs</NavLink>
            <NavLink to="/pricing" className={navClass}>Prices</NavLink>
            <div className="relative" onMouseEnter={() => setJobOpen(true)} onMouseLeave={() => setJobOpen(false)}>
              <NavLink to="/job-portal" className={navClass}>Job Portal</NavLink>
              {jobOpen && (
                <div className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-5">
                  <div className="rounded-3xl border border-white/10 bg-slate-900/95 p-3 shadow-2xl backdrop-blur-xl">
                    {jobLinks.map(([item, href]) => <Link key={item} to={href} className="block rounded-2xl px-4 py-3 text-slate-300 hover:bg-cyan-300/10 hover:text-cyan-300">{item}</Link>)}
                  </div>
                </div>
              )}
            </div>
            <NavLink to="/reviews" className={navClass}>Reviews</NavLink>
            <Link to={user?.role === "employer" ? "/job-portal" : "/login"} className="rounded-2xl bg-cyan-300 px-5 py-2.5 font-black text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.25)] hover:bg-white">Post Job Free</Link>
          </nav>

          <button onClick={() => setIsOpen(!isOpen)} className="rounded-2xl border border-cyan-300/30 bg-cyan-300 px-4 py-2 font-black text-slate-950 xl:hidden">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-slate-950 px-5 py-5 xl:hidden">
          <div className="flex flex-col gap-4 text-slate-300">
            {[["Home", "/"], ["Free CV Review", "/free-cv-review"], ["Our Speciality", "/our-speciality"], ["CV Designs", "/premium-cv"], ["Prices", "/pricing"], ["Job Portal", "/job-portal"], ["Reviews", "/reviews"], [user ? "Dashboard" : "Login", user ? "/dashboard" : "/login"]].map(([label, href]) => <Link key={label} to={href} onClick={close} className="font-semibold hover:text-cyan-300">{label}</Link>)}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-500">
              <p>{brand.email}</p><p>{brand.phone}</p><p className="mt-2 text-cyan-300">Country selector</p>
            </div>
            <Link to={user?.role === "employer" ? "/job-portal" : "/login"} onClick={close} className="rounded-2xl bg-cyan-300 px-5 py-3 text-center font-black text-slate-950">Post Job Free</Link>
          </div>
        </div>
      )}
    </header>
  );
}
