import React from "react";
import { ArrowRight, Sparkles, Phone, MessageSquare } from "lucide-react";

interface LeadBannerProps {
  onOpenBookModal: (service?: string) => void;
}

export default function LeadBanner({ onOpenBookModal }: LeadBannerProps) {
  return (
    <section className="bg-slate-900 py-16 sm:py-24 relative overflow-hidden text-center" id="lead-convert-banner">
      {/* Visual glowing elements */}
      <div className="absolute right-[-10%] top-[-20%] w-96 h-96 bg-[radial-gradient(circle,rgba(14,116,144,0.15),transparent_60%)] rounded-full" />
      <div className="absolute left-[-5%] bottom-[-10%] w-80 h-80 bg-[radial-gradient(circle,rgba(20,184,166,0.1),transparent_60%)] rounded-full" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-sky-400">
          <Sparkles className="w-3.5 h-3.5" /> Lock In Strategic Benefits
        </div>
        
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-display max-w-2xl mx-auto leading-tight">
          Ready to Bring Clarity & Structure to Your Teams?
        </h2>
        
        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
          Unlock modern, defensible pay scales, compliant multi-state handbook policies, and advanced professional guidance customized completely to your operational targets.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => onOpenBookModal("General Consultation")}
            className="rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-extrabold text-sm px-6 py-3.5 transition-all shadow-md flex items-center gap-2 cursor-pointer group"
          >
            Claim Free HR Consultation Slot
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
          
          <a
            href="tel:1-800-JER-GROUP"
            className="rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-6 py-3.5 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Phone className="w-4 h-4 text-sky-400" /> Dial +1 (800) JER-GROUP
          </a>
        </div>

        <p className="text-[11px] text-slate-400 italic">
          *Offer available to organizations with 15+ headcount. Consultation holds 100% statutory NDA privilege.
        </p>
      </div>
    </section>
  );
}
