import React from "react";
import { MapPin, Phone, Mail, Clock, Globe, Shield, Scale, HelpCircle } from "lucide-react";

interface ContactFooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenBookModal: (service?: string) => void;
}

export default function ContactFooter({ onNavigate, onOpenBookModal }: ContactFooterProps) {
  const offices = [
    {
      city: "New York HQ",
      address: "2 Wall Street, 10th Floor",
      zip: "New York, NY 10005",
      phone: "+1 (212) 785-8400"
    },
    {
      city: "North Carolina Office",
      address: "4208 Six Forks Road, Suite 1000",
      zip: "Raleigh, NC 27609",
      phone: "+1 (919) 571-0020"
    },
    {
      city: "Arkansas Office",
      address: "Fort Smith Corporate Center",
      zip: "Fort Smith, AR 72901",
      phone: "+1 (479) 478-6880"
    },
    {
      city: "Texas Consulting Center",
      address: "100 Crescent Court, Suite 700",
      zip: "Dallas, TX 75201",
      phone: "+1 (214) 220-3343"
    }
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900" id="contact-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper multi-office grid row split */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-slate-900 text-left">
          {offices.map((office, idx) => (
            <div key={idx} className="space-y-3.5" id={`office-card-${idx}`}>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-sky-500" />
                <h4 className="font-extrabold text-white text-sm tracking-wide font-display">{office.city}</h4>
              </div>
              <div className="space-y-1.5 text-xs text-slate-400 leading-relaxed">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                  <span>{office.address}<br />{office.zip}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-600 shrink-0" />
                  <a href={`tel:${office.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-white transition-colors">
                    {office.phone}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mid Row: Navigation + Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 text-left" id="footer-mid-row">
          
          {/* Brand block */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-950 font-black text-base shadow-lg">
                J
              </div>
              <h3 className="text-white font-black text-md font-display leading-none">JER HR Group</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Established in 1984, JER HR Group remains a leading national human resources and wage structure consultancy. Assisting over 12,000 mid-to-enterprise organizations nationwide in achieving sustainable growth, compliance, and compensation parity.
            </p>
            <div className="flex items-center gap-4 text-slate-500 text-xs">
              <span className="flex items-center gap-1">
                <Shield className="w-4 h-4 text-sky-500" /> Secure Data Safe
              </span>
              <span className="flex items-center gap-1">
                <Scale className="w-4 h-4 text-emerald-500" /> Equal Opportunity Agency
              </span>
            </div>
          </div>

          {/* Quick-links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white font-extrabold text-xs uppercase tracking-widest font-display">System Tools</h4>
            <div className="flex flex-col gap-2.5 text-xs">
              <button onClick={() => onNavigate("comp-estimator")} className="text-slate-400 hover:text-white transition-colors text-left">
                Market Wage Estimator
              </button>
              <button onClick={() => onNavigate("policy-reviewer")} className="text-slate-400 hover:text-white transition-colors text-left">
                Handbook Policy Compliance Audit
              </button>
              <button onClick={() => onNavigate("services")} className="text-slate-400 hover:text-white transition-colors text-left">
                Core Capabilities Dashboard
              </button>
              <button onClick={() => onNavigate("reports-downloads")} className="text-slate-400 hover:text-white transition-colors text-left">
                Gated Whitepaper Publications
              </button>
            </div>
          </div>

          {/* Core Areas */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white font-extrabold text-xs uppercase tracking-widest font-display">Practice Groups</h4>
            <div className="flex flex-col gap-2.5 text-xs text-slate-500">
              <span>National Salary Grading & Compensation Structures</span>
              <span>DOL, EEOC, FLSA & Affirmative Action Compliance</span>
              <span>Talent Alignment & Leadership Benchmarking</span>
              <span>Respectful Resizing & Outplacement Advisory</span>
              <span>Trainery LMS Platform Integrations</span>
            </div>
          </div>

          {/* Support hotlines */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-white font-extrabold text-xs uppercase tracking-widest font-display">Advisory Support</h4>
            <div className="space-y-3.5 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-700 shrink-0" />
                <span>Mon - Fri • 9:00 - 6:00 EST</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-700 shrink-0" />
                <a href="mailto:consult@jerhrgroup.com" className="hover:text-white transition-colors">
                  consult@jerhrgroup.com
                </a>
              </div>
              <button
                onClick={() => onOpenBookModal("General Consultation")}
                className="w-full text-center py-2 bg-sky-950 hover:bg-sky-900 border border-sky-800/40 rounded-lg text-white font-bold text-[11px] transition-all cursor-pointer"
              >
                Schedule Callback Request
              </button>
            </div>
          </div>

        </div>

        {/* Lower Micro-copy info */}
        <div className="pt-8 border-t border-slate-900 text-[10px] text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <span>© {new Date().getFullYear()} JER HR Group LLC. All Rights Reserved. Trainery is a registered trademark of JER HR Group.</span>
            <div className="mt-1 flex flex-wrap justify-center sm:justify-start gap-x-3 gap-y-1">
              <a href="#" className="hover:underline">Privacy Charter</a>
              <span>•</span>
              <a href="#" className="hover:underline">Terms of Service Code</a>
              <span>•</span>
              <a href="#" className="hover:underline">SHRM Approved Guidelines</a>
            </div>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-slate-700 bg-slate-900/40 p-1.5 px-2.5 rounded-lg border border-slate-900/60 shrink-0">
            <Globe className="w-3.5 h-3.5 text-slate-600" />
            <span>GLOBAL STATUS: SYSTEM SECURED</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
