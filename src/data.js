export const brand = {
  name: "TRENDYZCV.COM",
  tagline: "ONE STOP SHOP FOR YOUR EMPLOYMENT",
  email: "nozah123@gmail.com",
  phone: "+91 9686193192",
};

export const heroFeatures = [
  {
    title: "Free AI CV Builder",
    label: "Create CV",
    subtitle: "4-step guided builder with AI-ready content structure.",
    accent: "cyan",
    type: "builder",
  },
  {
    title: "ATS Score Review",
    label: "92% Match",
    subtitle: "Score breakdown, keyword gaps and formatting guidance.",
    accent: "emerald",
    type: "ats",
  },
  {
    title: "Premium CV Designs",
    label: "0.00 / Paid",
    subtitle: "Free and premium ATS-safe templates with order flow.",
    accent: "violet",
    type: "templates",
  },
  {
    title: "Job Portal Upload",
    label: "Apply Faster",
    subtitle: "Find jobs, submit CVs and connect with employers.",
    accent: "blue",
    type: "jobs",
  },
];

export const specialityItems = [
  { title: "Professional CV Writing", desc: "Recruiter-ready CVs with clear positioning, achievements and ATS-safe structure." },
  { title: "Cover Letter", desc: "Role-specific letters that connect the CV to the target employer." },
  { title: "LinkedIn Profile", desc: "Headline, About section, skills and recruiter-search optimization." },
  { title: "Canadian & European CVs", desc: "International CV formats aligned with regional expectations." },
  { title: "Personal Statement", desc: "Clear academic and professional statements for applications." },
  { title: "Research Writing & Thesis Guidance", desc: "Structured writing support for assignments and thesis direction." },
];

export const templates = [
  { name: "ATS Minimal", price: 0, tag: "Free", tone: "Clean" },
  { name: "Executive Pro", price: 9.99, tag: "Premium", tone: "Leadership" },
  { name: "Modern Classic", price: 0, tag: "Free", tone: "Professional" },
  { name: "Corporate Blue", price: 9.99, tag: "Premium", tone: "Business" },
  { name: "European Style", price: 9.99, tag: "Premium", tone: "International" },
  { name: "Graduate Clean", price: 0, tag: "Free", tone: "Entry Level" },
];

export const jobs = [
  { id: 1, title: "Frontend Developer", company: "TalentBridge Tech", location: "Remote", type: "Full Time", skills: ["React", "JavaScript", "UI"], match: 94 },
  { id: 2, title: "Digital Marketing Specialist", company: "GrowthStack", location: "Hybrid", type: "Full Time", skills: ["SEO", "Content", "Analytics"], match: 88 },
  { id: 3, title: "HR Coordinator", company: "PeopleWorks", location: "On Site", type: "Contract", skills: ["Recruiting", "ATS", "Communication"], match: 83 },
  { id: 4, title: "Business Analyst", company: "NorthPeak Consulting", location: "Remote", type: "Full Time", skills: ["Research", "Reporting", "Stakeholders"], match: 79 },
];

export const reviews = [
  { name: "Tony Munroe", role: "Operations Manager", quote: "The CV review flow is easy to understand and feels professional from the first screen.", rating: 5 },
  { name: "Shalini N.", role: "Job Seeker", quote: "The ATS preview made the improvement process clear instead of confusing.", rating: 5 },
  { name: "Ameer Hamza", role: "Graduate Candidate", quote: "The template gallery and builder flow look modern and trustworthy.", rating: 5 },
  { name: "Trishana H.", role: "Career Switcher", quote: "This feels like a real employment platform, not only a landing page.", rating: 5 },
];

export const pricing = [
  { name: "Free", price: "$0", desc: "Start building and reviewing your CV.", features: ["Basic AI CV Builder", "ATS Score Preview", "Free templates", "Job portal preview"] },
  { name: "Professional", price: "$29", desc: "Advanced CV and application tools.", features: ["AI optimization", "Premium templates", "PDF/DOCX export", "Cover letter builder", "Job applications"] , featured: true},
  { name: "Enterprise", price: "$99", desc: "Employer tools and outreach automation.", features: ["Employer dashboard", "Candidate matching", "Bulk HR outreach", "Analytics", "Priority support"] },
];
