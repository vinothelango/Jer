import React, { useState, useEffect } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import BrandTrust from "./components/BrandTrust";
import ServicesGrid from "./components/ServicesGrid";
import CompEstimator from "./components/CompEstimator";
import PolicyReviewer from "./components/PolicyReviewer";
import BlogResources from "./components/BlogResources";
import LeadBanner from "./components/LeadBanner";
import ContactFooter from "./components/ContactFooter";
import LeadModal from "./components/LeadModal";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState("General Consultation");
  const [attachedDiagnostic, setAttachedDiagnostic] = useState<any | null>(null);

  // Monitor scroll positioning to update active section in header
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "services", "comp-estimator", "policy-reviewer", "reports-downloads"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleOpenBookModal = (serviceName?: string, diagnostic?: any) => {
    setPreselectedService(serviceName || "General Consultation");
    setAttachedDiagnostic(diagnostic || null);
    setIsBookModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans bg-slate-50/20 text-slate-900 overflow-x-hidden antialiased" id="main-app-container">
      {/* Premium Header */}
      <Navigation
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenBookModal={handleOpenBookModal}
      />

      {/* Main Content Layout sections */}
      <main className="flex-1">
        {/* Welcome Hero */}
        <div id="hero">
          <Hero onOpenBookModal={handleOpenBookModal} onNavigate={handleNavigate} />
        </div>

        {/* Corporate Trust signals */}
        <BrandTrust />

        {/* Core Services grid bento catalog */}
        <div id="services">
          <ServicesGrid onOpenBookModal={handleOpenBookModal} onNavigate={handleNavigate} />
        </div>

        {/* Interactive AI Salary Estimator */}
        <div id="comp-estimator">
          <CompEstimator onOpenBookModal={handleOpenBookModal} />
        </div>

        {/* Interactive Compliance Audit Gaps review */}
        <div id="policy-reviewer">
          <PolicyReviewer onOpenBookModal={handleOpenBookModal} />
        </div>

        {/* Insights & PDFs gated manual downloads */}
        <div id="reports-downloads">
          <BlogResources onOpenBookModal={handleOpenBookModal} />
        </div>

        {/* High impact conversion banner */}
        <LeadBanner onOpenBookModal={handleOpenBookModal} />
      </main>

      {/* Structured multi office contacts and link directories */}
      <ContactFooter
        onNavigate={handleNavigate}
        onOpenBookModal={handleOpenBookModal}
      />

      {/* Dedicated consultation scheduling lead portal */}
      <LeadModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
        initialServiceInterested={preselectedService}
        diagnosticContext={attachedDiagnostic}
      />
    </div>
  );
}
