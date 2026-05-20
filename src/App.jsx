import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import FreeCVReview from "./pages/FreeCVReview";
import PremiumCV from "./pages/PremiumCV";
import PricingPage from "./pages/PricingPage";
import ReviewsPage from "./pages/ReviewsPage";
import LinkedInPage from "./pages/LinkedInPage";
import JobPortalPage from "./pages/JobPortalPage";
import OurSpecialityPage from "./pages/OurSpecialityPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import AdminPage from "./pages/AdminPage";
import AdminLoginPage from "./pages/AdminLoginPage";

function SimplePage({ title, text }) {
  return (
    <main className="bg-slate-950 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-bold text-cyan-300">TRENDYZCV.COM</p>
        <h1 className="mt-4 text-4xl font-black sm:text-6xl">{title}</h1>
        <p className="mt-6 text-lg leading-8 text-slate-400">{text}</p>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden pt-20 lg:pt-28">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/free-cv-review" element={<FreeCVReview />} />
          <Route path="/premium-cv" element={<PremiumCV />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/our-speciality" element={<OurSpecialityPage />} />
          <Route path="/linkedin-optimization" element={<LinkedInPage />} />
          <Route path="/job-portal" element={<JobPortalPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/admin-login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/privacy" element={<SimplePage title="Privacy Policy" text="TRENDYZCV.COM is designed to protect candidate CV data, employer activity and account information. Full production privacy terms can be connected before launch with consent, data export and deletion workflows." />} />
          <Route path="/terms" element={<SimplePage title="Terms of Service" text="These terms will describe acceptable use, payments, CV template access, employer posting rules and service limitations for TRENDYZCV.COM customers." />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
