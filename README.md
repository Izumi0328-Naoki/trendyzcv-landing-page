# TRENDYZCV.COM Phase 1 Production-Facing UI

This project is a Vite + React frontend for the TRENDYZCV.COM AI-powered employment platform. It is built as a polished Phase 1 UI foundation: user-facing, responsive, attractive, and ready for backend integration.

## What is included

- Public marketing website with polished SaaS-style hero
- Animated feature carousel for Free CV Builder, ATS Score Review, Premium CV Designs, and Job Portal Upload
- Free CV Review form with CV preview and ATS-style score breakdown
- CV Builder section with local preview and HTML/print export flow
- Premium CV templates with free and paid labels
- Pricing and career service packages
- Job Portal with user-type-aware experience:
  - Candidate: find jobs, apply with CV, track applications
  - Employer: post jobs, review applicant activity
  - Guest: sees clean candidate/employer entry points
- Login page for Candidate and Employer only
- Hidden admin route: `/admin-login`
- Candidate/Employer dashboard
- Admin console for private operational view
- Reviews, Our Speciality, LinkedIn Optimization, Privacy and Terms pages
- Custom SVG product visuals in `/public/visuals`
- Integration-ready structure for DB, OpenAI, Stripe, auth, file uploads and email outreach

## Run locally

```bash
npm install
npm run dev -- --host 127.0.0.1
```

Open:

```text
http://127.0.0.1:5173/
```

## Build

```bash
npm run build
```

## Important routes

```text
/
/free-cv-review
/premium-cv
/pricing
/reviews
/our-speciality
/linkedin-optimization
/job-portal
/login
/dashboard
/admin-login
/admin
/privacy
/terms
```

## Integration notes

This is the finalized Phase 1 UI foundation. For production functionality, connect:

- Authentication/session provider
- PostgreSQL/Supabase or similar DB
- OpenAI or equivalent AI APIs
- PDF/DOCX parsing and export service
- Stripe payment checkout and webhooks
- Secure file storage for private CVs
- Email provider for outreach campaigns
- Admin RBAC and audit logs

Do not expose `/admin-login` in public navigation. It is intentionally not linked from the navbar or footer.
