import React from "react";
import { Award, ShieldCheck, HeartHandshake, Users } from "lucide-react";

export default function BrandTrust() {
  const corporateLogos = [
    { name: "SHRM Partner", label: "SHRM Approved Recertification" },
    { name: "DOL Certified", label: "Wage & Hour Audit Standard" },
    { name: "AACSB Allied", label: "Organizational Alignment Board" },
    { name: "Salary.com Enterprise", label: "Authorized Integration Agent" }
  ];

  return (
    <section className="bg-slate-50 py-10 border-y border-slate-100" id="trust-bar-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-center">
          
          <div className="flex items-center justify-center gap-3 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
            <Award className="w-8 h-8 text-slate-800 shrink-0" />
            <div className="text-left font-display">
              <div className="text-sm font-extrabold text-slate-800 leading-none">SHRM R.P.</div>
              <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">Approved Provider</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
            <ShieldCheck className="w-8 h-8 text-slate-800 shrink-0" />
            <div className="text-left font-display">
              <div className="text-sm font-extrabold text-slate-800 leading-none">DOL STANDARDS</div>
              <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">Compliant Pay Architecture</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
            <HeartHandshake className="w-8 h-8 text-slate-800 shrink-0" />
            <div className="text-left font-display">
              <div className="text-sm font-extrabold text-slate-800 leading-none">40+ YRS HISTORIC</div>
              <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">Consultative Success</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
            <Users className="w-8 h-8 text-slate-800 shrink-0" />
            <div className="text-left font-display">
              <div className="text-sm font-extrabold text-slate-800 leading-none">12,500+ AUDITS</div>
              <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">Corporate Implementations</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
