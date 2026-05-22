import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Play, Server, ShieldCheck, Sparkles, Trophy } from "lucide-react";

interface HeroProps {
  onOpenBookModal: (service?: string) => void;
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onOpenBookModal, onNavigate }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28 bg-[radial-gradient(circle_at_top_right,rgba(14,116,144,0.06),transparent_50%)]" id="hero-section">
      {/* Decorative organic gradient grids */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[radial-gradient(circle,rgba(2,132,199,0.04),transparent_60%)] -z-10 blur-xl" />
      <div className="absolute bottom-10 right-20 w-80 h-80 bg-[radial-gradient(circle,rgba(13,148,136,0.03),transparent_60%)] -z-10 blur-xl" />

      {/* Hero content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text and Primary CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left" id="hero-headlines">
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 text-sky-900 rounded-full border border-sky-100/60 text-xs font-semibold"
            >
              <Trophy className="w-3.5 h-3.5 text-sky-600" />
              <span>40+ Years of Client Confidence • JER HR Group</span>
            </motion.div>

            {/* Display Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.05] tracking-tight font-display"
            >
              The Modern Era of <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-950 via-slate-800 to-teal-700"> Compensation & HR Consulting</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed"
            >
              Establish legally compliant, high-converting salary scales, employee handbooks, and human capital architectures. We empower organizations to recruit, retain, and inspire elite talent.
            </motion.p>

            {/* Bullet Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-700 font-medium"
            >
              <div className="flex items-center gap-2.5">
                <div className="h-5 w-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <span>Strategic Salary Range Planning</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="h-5 w-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <span>Employee Handbook Compliance Review</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="h-5 w-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <span>Affirmative Action Planning</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="h-5 w-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <span>Leadership Pipeline Mentoring</span>
              </div>
            </motion.div>

            {/* Actions CTA */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-4"
              id="hero-cta-buttons"
            >
              <button
                onClick={() => onNavigate("comp-estimator")}
                className="rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm px-6 py-3.5 transition-all flex items-center gap-2 shadow-lg shadow-slate-900/10 cursor-pointer group"
              >
                Access Salary Estimator
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate("policy-reviewer")}
                className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm px-6 py-3.5 transition-all flex items-center gap-2 cursor-pointer"
              >
                Launch Policy Audit Tool
              </button>
            </motion.div>
          </div>

          {/* Graphical Trust Widget */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative mt-6 lg:mt-0"
            id="hero-graphic-card"
          >
            {/* Interactive Workspace visualizer mock */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-500 via-sky-600 to-slate-900" />
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500" />
                </div>
                <div className="text-xs font-mono text-slate-400 font-medium">JER_COMP_WIDGET_v3.5</div>
              </div>

              {/* Mini Interactive Statistics Display */}
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Talent Retention Standard</span>
                    <span className="text-emerald-600 font-bold">+28% YoY</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full w-4/5 bg-emerald-500 rounded-full" />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Legal Compliance Margin</span>
                    <span className="text-sky-600 font-bold">100% Secure</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full w-full bg-sky-500 rounded-full" />
                  </div>
                </div>

                {/* Testimonial preview */}
                <div className="pt-2">
                  <div className="text-xs text-slate-500 italic leading-relaxed">
                    "JER HR Group designed our entire grade system. Their compensation surveys saved us thousands and made our recruiting process transparent and delightful."
                  </div>
                  <div className="mt-3 flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-slate-600 border border-slate-200 shrink-0">
                      CH
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 leading-none">Chief HR Officer</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">Enterprise Health systems</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual trust badge */}
              <div className="absolute -bottom-2 -right-2 bg-slate-900 text-white rounded-2xl py-2 px-3 text-left shadow-lg flex items-center gap-2 max-w-[200px] border border-slate-800 scale-90">
                <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-medium">TRUST SCORE</div>
                  <div className="text-xs font-bold text-slate-200">5.0/5.0 Rated Agency</div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
