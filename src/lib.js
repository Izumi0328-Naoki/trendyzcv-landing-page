export const getStored = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const setStored = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can fail in privacy mode. UI still works without persistence.
  }
};

export const scoreCV = ({ title = "", skills = "", summary = "" }) => {
  const text = `${title} ${skills} ${summary}`.toLowerCase();
  const keywords = ["leadership", "react", "communication", "analytics", "project", "customer", "management", "strategy", "sales", "design", "api", "cloud"];
  const matched = keywords.filter((keyword) => text.includes(keyword));
  const keywordScore = Math.min(100, matched.length * 9 + 28);
  const formattingScore = title && skills && summary ? 92 : 68;
  const experienceScore = summary.length > 140 ? 88 : 72;
  const semanticScore = Math.min(95, 70 + matched.length * 3);
  const total = Math.round(keywordScore * 0.35 + 85 * 0.25 + experienceScore * 0.2 + formattingScore * 0.1 + semanticScore * 0.1);
  return {
    total,
    breakdown: [
      ["Keyword Match", keywordScore],
      ["Skills Match", 85],
      ["Experience Match", experienceScore],
      ["ATS Formatting", formattingScore],
      ["Semantic Match", semanticScore],
    ],
    suggestions: [
      matched.length < 5 ? "Add more role-specific keywords from the target job description." : "Strong keyword coverage for the selected role.",
      summary.length < 140 ? "Add measurable achievements and outcomes to your professional summary." : "Summary has enough depth for a strong first review.",
      "Keep headings simple: Summary, Skills, Experience, Education and Certifications.",
      "Avoid heavy tables or image-only CV layouts when ATS compatibility is important.",
    ],
  };
};

export const createCV = (form) => {
  const skills = (form.skills || "Communication, Teamwork, Project Management").split(",").map((s) => s.trim()).filter(Boolean);
  return {
    name: form.name || "Sarah Johnson",
    title: form.title || "Frontend Developer",
    summary: form.summary || "Results-driven professional with experience delivering reliable, user-focused solutions and collaborating across teams to improve business outcomes.",
    skills,
    experience: [
      `Improved ${form.industry || "business"} workflow quality by building clear processes and measurable deliverables.`,
      "Collaborated with cross-functional teams to deliver work on time and improve stakeholder satisfaction.",
      "Prepared professional documentation, reports and user-friendly outputs for internal and external teams.",
    ],
    education: form.education || "Bachelor's Degree / Professional Certification",
  };
};

export const downloadCVHtml = (cv, score) => {
  const html = `<!doctype html><html><head><title>${cv.name} CV</title><style>body{font-family:Arial;line-height:1.55;margin:40px;color:#111827}h1{margin-bottom:0;color:#0f172a}h2{border-bottom:2px solid #06b6d4;padding-bottom:6px;margin-top:26px}.tag{display:inline-block;background:#e0f2fe;padding:6px 10px;margin:4px;border-radius:999px}.score{background:#ecfeff;border:1px solid #67e8f9;padding:14px;border-radius:12px}</style></head><body><h1>${cv.name}</h1><p><strong>${cv.title}</strong></p><div class="score">ATS Compatibility Score: <strong>${score}%</strong></div><h2>Professional Summary</h2><p>${cv.summary}</p><h2>Core Skills</h2>${cv.skills.map((s)=>`<span class="tag">${s}</span>`).join("")}<h2>Experience</h2><ul>${cv.experience.map((e)=>`<li>${e}</li>`).join("")}</ul><h2>Education</h2><p>${cv.education}</p></body></html>`;
  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${cv.name.replace(/\s+/g, "_")}_TRENDYZCV.html`;
  a.click();
  URL.revokeObjectURL(url);
};
