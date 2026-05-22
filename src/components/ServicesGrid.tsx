import React, { useState } from "react";
import { SERVICES_DATA } from "../data";
import { ShieldCheck, ArrowRight, DollarSign, ShieldAlert, TrendingUp, HeartHandshake, CheckCircle2 } from "lucide-react";

interface ServicesGridProps {
  onOpenBookModal: (service?: string) => void;
  onNavigate: (sectionId: string) => void;
}

export default function ServicesGrid({ onOpenBookModal, onNavigate }: ServicesGridProps) {
  const [activeTab, setActiveTab] = useState(SERVICES_DATA[0].id);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "DollarSign": return <DollarSign className="w-5 h-5 text-sky-600" />;
      case "ShieldAlert": return <ShieldAlert className="w-5 h-5 text-indigo-600" />;
      case "TrendingUp": return <TrendingUp className="w-5 h-5 text-emerald-600" />;
      case "HeartHandshake": return <HeartHandshake className="w-5 h-5 text-rose-600" />;
      default: return <ShieldCheck className="w-5 h-5 text-slate-600" />;
    }
  };

  const selectedService = SERVICES_DATA.find(s => s.id === activeTab) || SERVICES_DATA[0];

  return (
    <section className="py-20 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-xs uppercase tracking-wider font-extrabold text-sky-700 block">Solutions Architecture</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            A Better Human Capital Core For Modern Enterprises
          </h2>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            From regulatory audits to salary range benchmarking, JER HR Group provides executive-tier consulting and tools designed to secure and retain your core infrastructure.
          </p>
        </div>

        {/* Tab Controls Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 pb-2 border-b border-slate-100" id="services-tabs-toggle">
          {SERVICES_DATA.map((service) => (
            <button
              key={service.id}
              onClick={() => setActiveTab(service.id)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold font-display tracking-wide transition-all ${
                activeTab === service.id
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/5 scale-102"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/40"
              }`}
              id={`service-tab-btn-${service.id}`}
            >
              <div className="flex items-center gap-2">
                {getIcon(service.iconName)}
                <span>{service.title}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Tab Content Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center" id="services-tab-content-grid">
          
          {/* Specific Narrative copy */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white font-mono text-sm font-bold">
              0{SERVICES_DATA.findIndex(s => s.id === activeTab) + 1}
            </div>
            
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight font-display">
                {selectedService.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {selectedService.longDescription}
              </p>
            </div>

            {/* Bullets mapping */}
            <div className="space-y-3 pt-2">
              <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Core Deliverable Scope</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="service-bullets-grid">
                {selectedService.bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 leading-snug font-medium">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive CTAs linking back to interactive tools or booking */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenBookModal(selectedService.title)}
                className="rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-5 py-3 transition-colors flex items-center gap-2 group"
                id={`services-direct-book-${selectedService.id}`}
              >
                {selectedService.callToAction}
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>

              {selectedService.id === "compensation" && (
                <button
                  onClick={() => onNavigate("comp-estimator")}
                  className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs px-5 py-3 transition-colors"
                >
                  Try Active Estimator
                </button>
              )}

              {selectedService.id === "hr-consulting" && (
                <button
                  onClick={() => onNavigate("policy-reviewer")}
                  className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs px-5 py-3 transition-colors"
                >
                  Try compliance Review
                </button>
              )}
            </div>
          </div>

          {/* Premium Abstract Mock Graphics Box */}
          <div className="lg:col-span-6 relative" id="services-bento-visualizer">
            <div className="aspect-video sm:aspect-square w-full rounded-3xl bg-slate-900 overflow-hidden relative shadow-xl border border-slate-800 flex items-center justify-center p-6 sm:p-12">
              {/* Complex circular wireframe pattern background */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,var(--color-sky-500)_1px,transparent_1px)] bg-[size:16px_16px]" />
              <div className="absolute h-[80%] w-[80%] rounded-full border border-slate-800/60 flex items-center justify-center">
                <div className="h-[70%] w-[70%] rounded-full border border-dashed border-slate-800 flex items-center justify-center">
                  <div className="h-[50%] w-[50%] rounded-full bg-slate-800/10 border border-slate-700" />
                </div>
              </div>

              {/* Float Cards */}
              <div className="absolute top-[10%] left-[10%] bg-slate-800/80 backdrop-blur-md rounded-2xl p-3.5 border border-slate-700 text-left shadow-lg flex items-center gap-2 max-w-[190px]">
                <div className="h-7 w-7 rounded-lg bg-sky-500/15 text-sky-400 flex items-center justify-center text-xs font-bold">2.5M+</div>
                <div>
                  <div className="text-[9px] text-slate-400 leading-none">WAGE RECORDS MAPS</div>
                  <span className="text-[10px] text-white font-bold block mt-0.5">Real-Time Surveying</span>
                </div>
              </div>

              <div className="absolute bottom-[10%] right-[10%] bg-slate-800/80 backdrop-blur-md rounded-2xl p-3.5 border border-slate-700 text-left shadow-lg flex items-center gap-2 max-w-[190px]">
                <div className="h-7 w-7 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-[9px] text-slate-400 leading-none">STATUTORY SHIELD</div>
                  <span className="text-[10px] text-white font-bold block mt-0.5">NLRB / DOL Verified</span>
                </div>
              </div>

              {/* Centered Graphic Symbol */}
              <div className="z-10 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-slate-100 text-slate-900 shadow-2xl animate-bounce">
                  {getIcon(selectedService.iconName)}
                </div>
                <div>
                  <h4 className="text-white font-extrabold text-sm sm:text-base tracking-wide font-display">{selectedService.title}</h4>
                  <p className="text-slate-400 text-xs mt-1 max-w-xs leading-relaxed">{selectedService.shortDescription}</p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
