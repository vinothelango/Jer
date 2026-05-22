import React, { useState, useEffect } from "react";
import { Sparkles, Phone, MessageSquare, Menu, X, ArrowRight, ShieldCheck } from "lucide-react";

interface NavigationProps {
  onOpenBookModal: (service?: string) => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navigation({ onOpenBookModal, activeSection, onNavigate }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "services", label: "Core Services" },
    { id: "comp-estimator", label: "Compensation Estimator", badge: "Interactive AI" },
    { id: "policy-reviewer", label: "Policy Compliance Audit", badge: "New Tool" },
    { id: "reports-downloads", label: "Resource Library" },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100 py-3"
          : "bg-transparent py-5"
      }`}
      id="top-navigation-bar"
    >
      {/* Top micro-bar for trust signals */}
      {!scrolled && (
        <div className="hidden md:block bg-slate-900 text-slate-300 text-xs py-2 px-6 border-b border-slate-800/20" id="micro-header-bar">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                SHRM Recertification Provider
              </span>
              <span className="h-3 w-[1px] bg-slate-700" />
              <span>Compensation, Organization Development & Compliance Consulting</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="tel:1-800-JER-GROUP" className="hover:text-white flex items-center gap-1 transition-colors">
                <Phone className="w-3.5 h-3.5 text-sky-400" /> +1 (800) JER-GROUP
              </a>
              <span className="h-3 w-[1px] bg-slate-700" />
              <button onClick={() => onOpenBookModal("General Consultation")} className="hover:text-white flex items-center gap-1 transition-colors">
                <MessageSquare className="w-3.5 h-3.5 text-sky-400" /> Live HR Helpdesk
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-1 md:mt-0">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => handleItemClick("hero")}
            className="flex items-center gap-2.5 cursor-pointer group"
            id="brand-logo-container"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform">
              J
            </div>
            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="text-lg font-extrabold tracking-tight font-display text-slate-950">JER HR Group</span>
                <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-1.5 py-0.5 rounded-full border border-slate-200">
                  Premium
                </span>
              </div>
              <span className="text-[10px] tracking-wider text-slate-400 uppercase font-medium mt-0.5 block">
                Since 1984 • Leader in Human Capital
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8" id="desktop-links">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`text-sm font-medium tracking-wide transition-all relative py-1.5 flex items-center gap-1.5 ${
                  activeSection === item.id
                    ? "text-slate-950 font-semibold"
                    : "text-slate-600 hover:text-slate-950"
                }`}
                id={`nav-item-${item.id}`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-slate-950 rounded-full" />
                )}
                {item.badge && (
                  <span className="text-[9px] font-bold bg-sky-50 text-sky-700 border border-sky-200/55 px-1.5 py-0.5 rounded-md animate-pulse">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Call to action & Mobile menu trigger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenBookModal("General Consultation")}
              className="hidden sm:flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 shadow-sm transition-colors group"
              id="nav-consultation-btn"
            >
              Consult an Expert
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-700 transition-colors"
              aria-label="Toggle Menu"
              id="mobile-menu-trigger"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-100 py-4 px-6 space-y-4 shadow-xl" id="mobile-menu-drawer">
          <div className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium transition-all flex justify-between items-center ${
                  activeSection === item.id
                    ? "bg-slate-50 text-slate-950 font-bold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                }`}
                id={`mobile-nav-item-${item.id}`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="text-[9px] font-bold bg-sky-50 text-sky-700 border border-sky-200 px-1.5 py-0.5 rounded-md">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-3">
            <a
              href="tel:1-800-JER-GROUP"
              className="flex items-center justify-center gap-2 text-xs font-bold text-slate-700 py-2 border border-slate-200 rounded-lg hover:bg-slate-50"
            >
              <Phone className="w-4 h-4 text-sky-600" /> +1 (800) JER-GROUP
            </a>
            <button
              onClick={() => {
                onOpenBookModal("General Consultation");
                setMobileMenuOpen(false);
              }}
              className="w-full text-center py-2.5 rounded-lg bg-slate-900 text-white font-semibold text-xs shadow-sm hover:bg-slate-800 transition-colors"
            >
              Schedule Free Advisory Session
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
