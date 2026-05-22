import React, { useState } from "react";
import { DollarSign, Landmark, Sparkles, Sliders, MapPin, Briefcase, HelpCircle, Loader2, ArrowRight, ShieldCheck, Download, CalendarCheck } from "lucide-react";
import { CompensationResult } from "../types";

interface CompEstimatorProps {
  onOpenBookModal: (service?: string, diagnostic?: any) => void;
}

export default function CompEstimator({ onOpenBookModal }: CompEstimatorProps) {
  // Input states
  const [jobTitle, setJobTitle] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Senior");
  const [industry, setIndustry] = useState("Technology & SaaS");
  const [locations, setLocations] = useState("National Average / Remote");
  const [specialRequirements, setSpecialRequirements] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CompensationResult | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleEstimate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle) {
      setErrorText("Please state a target job title or role category.");
      return;
    }

    setLoading(true);
    setErrorText(null);

    try {
      const response = await fetch("/api/compensation-estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle,
          experienceLevel,
          industry,
          locations,
          specialRequirements
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to analyze salaries.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setErrorText(err.message || "Something went wrong during evaluation.");
    } finally {
      setLoading(false);
    }
  };

  // Helper to format currency
  const formatShorthand = (val: number, curr = "USD") => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: curr,
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <section className="py-20 bg-white border-t border-slate-100" id="comp-estimator">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-900 border border-amber-100/60 rounded-full text-xs font-bold font-display uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-spin" /> Interactive Pay Scale Architect
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            Evaluate Market Compensation & Salary Overlap Risks
          </h2>
          <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
            Instantly formulate tailored pay ranges matching competitive standard benchmarks. Guard against compensation litigation while assuring your recruitment metrics.
          </p>
        </div>

        {/* Major Columns split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Controls Form Grid */}
          <div className="lg:col-span-5 flex flex-col justify-between" id="comp-estimator-form-container">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-6 md:p-8 space-y-5 shadow-sm">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <Sliders className="w-5 h-5 text-sky-600" />
                <h3 className="font-extrabold text-slate-950 text-base font-display">Compensation Parameters</h3>
              </div>

              <form onSubmit={handleEstimate} className="space-y-4" id="salary-estimator-html-form">
                {errorText && (
                  <div className="p-3 bg-rose-50 border border-rose-100 text-xs text-rose-800 rounded-xl">
                    {errorText}
                  </div>
                )}

                {/* Job Title */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5 text-slate-400" /> Job Category or Title
                  </label>
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Director of Client Engineering"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm placeholder:text-slate-400 focus:border-slate-400 focus:outline-none transition-colors"
                    id="input-comp-jobTitle"
                  />
                  <span className="text-[10px] text-slate-400 block italic">We map your title across 12,000 corporate frameworks.</span>
                </div>

                {/* Experience & Location */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Target Level</label>
                    <select
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-slate-400 focus:outline-none"
                      id="select-comp-experience"
                    >
                      <option value="Associate / Boarding">Entry / Junior</option>
                      <option value="Mid-Level">Mid-Level</option>
                      <option value="Senior">Senior Specialist</option>
                      <option value="Executive Lead">Director / VP Lead</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Industry Sector</label>
                    <select
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-slate-400 focus:outline-none"
                      id="select-comp-industry"
                    >
                      <option value="Technology & SaaS">Technology & SaaS</option>
                      <option value="Healthcare & MedTech">Healthcare & MedTech</option>
                      <option value="Banking & Finance">Banking & Finance</option>
                      <option value="Professional Services">Professional Services</option>
                      <option value="Manufacturing & Logistics">Logistics / Operations</option>
                    </select>
                  </div>
                </div>

                {/* Locations / Jurisdictions */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> Target Metro Area
                  </label>
                  <select
                    value={locations}
                    onChange={(e) => setLocations(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-slate-400 focus:outline-none"
                    id="select-comp-locations"
                  >
                    <option value="National Average / Remote">National Average / Fully Remote</option>
                    <option value="New York Metro Area">New York / Triborough (High Cost - Zone A)</option>
                    <option value="San Francisco / Bay Area">Bay Area / Silicon Valley (Zone A)</option>
                    <option value="Raleigh-Durham / Research Triangle">Raleigh-Durham (Mid Cost - Zone B)</option>
                    <option value="Dallas-Fort Worth Metro">Dallas-Fort Worth / Texas (Zone B)</option>
                    <option value="General Midwest / Plains">General Midwest Region (Zone C)</option>
                  </select>
                </div>

                {/* Special Requirements */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Additional Perks or Targets (Optional)</label>
                  <input
                    type="text"
                    value={specialRequirements}
                    onChange={(e) => setSpecialRequirements(e.target.value)}
                    placeholder="e.g. 15% targeted sales commission or stock grants"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
                    id="input-comp-special"
                  />
                </div>

                {/* Submit action */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-semibold text-sm py-3 px-4 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                  id="btn-run-estimate"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Synthesizing Market Scales...</span>
                    </>
                  ) : (
                    <>
                      <span>Generate Salary Structure Plan</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Result Visualization Display Card */}
          <div className="lg:col-span-7 flex" id="comp-estimator-result-card">
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 md:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 h-40 w-40 bg-[radial-gradient(circle_at_top_right,rgba(14,116,144,0.03),transparent)]" />
              
              {/* No result empty state */}
              {!result && !loading && (
                <div className="my-auto py-12 text-center max-w-sm mx-auto space-y-4" id="estimator-empty-state">
                  <div className="h-12 w-12 rounded-full bg-slate-50 flex items-center justify-center mx-auto border border-slate-150 text-slate-400">
                    <DollarSign className="w-6 h-6 text-slate-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 font-display text-base">Awaiting System Generation</h4>
                    <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                      Enter job features on the left to structure standard wage scales, regional midpoints, and litigation risk assessments instantly.
                    </p>
                  </div>
                </div>
              )}

              {/* Loading State */}
              {loading && (
                <div className="my-auto py-12 text-center space-y-4 max-w-xs mx-auto" id="estimator-loading-state">
                  <Loader2 className="w-8 h-8 animate-spin text-sky-600 mx-auto" />
                  <div>
                    <h4 className="font-bold text-slate-800 font-display text-sm">Querying Human Capital Surveys</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-normal italic">
                      Matching local cost of labor indexes, regulatory guidelines, and standard pay transparent pay gaps...
                    </p>
                  </div>
                </div>
              )}

              {result && !loading && (
                <div className="space-y-6 text-left" id="estimator-result-active">
                  
                  {/* Result Header */}
                  <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-sky-700 tracking-wider">Advisory Output Report</span>
                      <h4 className="text-xl font-black font-display text-slate-900 mt-0.5">{result.jobTitle}</h4>
                      <p className="text-xs text-slate-400 mt-1">Sector: {industry} • Scope: {locations}</p>
                    </div>
                    <div className="px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-full font-mono text-[10px] font-bold">
                      Confidence High
                    </div>
                  </div>

                  {/* Market Landscape summary paragraph */}
                  <div className="text-xs text-slate-600 leading-relaxed bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                    {result.marketContext}
                  </div>

                  {/* Thermometer Slider pay scale viz */}
                  <div className="space-y-4">
                    <h5 className="text-xs font-bold text-slate-700 tracking-wide uppercase">Structured Pay-Scale Ranges (Annual)</h5>
                    
                    {/* Linear range graphics */}
                    <div className="relative pt-6 pb-2">
                      <div className="h-2 w-full bg-slate-100 rounded-full relative">
                        <div className="absolute h-2 bg-gradient-to-r from-sky-400 via-sky-600 to-indigo-500 rounded-full left-[20%] right-[10%]" />
                        
                        {/* Minimum dot */}
                        <div className="absolute h-4 w-4 bg-white border-2 border-sky-400 rounded-full top-1/2 -mt-2 -translate-x-1/2 left-[20%] flex items-center justify-center shadow-sm">
                          <span className="absolute -top-6 text-[10px] font-extrabold text-slate-500">Min</span>
                        </div>

                        {/* Midpoint dot */}
                        <div className="absolute h-5 w-5 bg-slate-900 border-2 border-white rounded-full top-1/2 -mt-2.5 -translate-x-1/2 left-[55%] flex items-center justify-center shadow-md">
                          <span className="absolute -top-6 text-[10px] font-extrabold text-slate-900">Midpoint</span>
                        </div>

                        {/* Maximum dot */}
                        <div className="absolute h-4 w-4 bg-white border-2 border-indigo-500 rounded-full top-1/2 -mt-2 -translate-x-1/2 left-[90%] flex items-center justify-center shadow-sm">
                          <span className="absolute -top-6 text-[10px] font-extrabold text-slate-500">Max</span>
                        </div>
                      </div>
                    </div>

                    {/* Monetary readouts */}
                    <div className="grid grid-cols-3 gap-2 text-center pt-3 border-b border-slate-50 pb-4">
                      <div>
                        <div className="text-[10px] font-bold text-slate-400">MIN BASE</div>
                        <div className="text-sm sm:text-base font-extrabold text-slate-700 mt-0.5">
                          {formatShorthand(result.payStructure.minimum, result.payStructure.currency)}
                        </div>
                      </div>
                      <div className="p-1 px-2.5 bg-slate-900 text-white rounded-xl">
                        <div className="text-[9px] font-bold text-slate-400">MID VAL</div>
                        <div className="text-sm sm:text-base font-black text-white mt-0.5">
                          {formatShorthand(result.payStructure.midpoint, result.payStructure.currency)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-slate-400">MAX BASE</div>
                        <div className="text-sm sm:text-base font-extrabold text-slate-700 mt-0.5">
                          {formatShorthand(result.payStructure.maximum, result.payStructure.currency)}
                        </div>
                      </div>
                    </div>

                    {/* Supplemental bonus details */}
                    <div className="space-y-1 text-xs">
                      <span className="font-bold text-slate-700 block">Suggested Incentive Overlap:</span>
                      <p className="text-slate-500 leading-normal">{result.payStructure.incentiveStructure}</p>
                    </div>
                  </div>

                  {/* Risks and Action plan splits */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-slate-700 block uppercase tracking-wide">Litigation Compliance Caveats</span>
                      <ul className="space-y-1.5 text-xs text-slate-500 list-disc list-inside">
                        {result.equityRisks.map((risk, idx) => (
                          <li key={idx} className="leading-snug">{risk}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-bold text-slate-700 block uppercase tracking-wide">Deployment Roadmaps</span>
                      <ul className="space-y-1.5 text-xs text-slate-500 list-decimal list-inside">
                        {result.strategicActionPlan.map((action, idx) => (
                          <li key={idx} className="leading-snug">{action}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Custom Quote callout banner */}
                  <div className="py-2.5 px-3 bg-teal-50/50 border border-teal-100 rounded-xl text-teal-920 text-[11px] italic leading-relaxed">
                    "{result.interactiveQuote}"
                  </div>

                  {/* Lock In Lead conversion button */}
                  <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50/70 p-3 rounded-xl">
                    <div className="text-left">
                      <h5 className="text-xs font-extrabold text-slate-800">Want full audit report files?</h5>
                      <span className="text-[10px] text-slate-400 mt-0.5 block">Schedule a session to solidify this range custom.</span>
                    </div>
                    <button
                      onClick={() => onOpenBookModal("Compensation Consulting", result)}
                      className="w-full sm:w-auto rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2 px-3.5 flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                      id="save-estimated-model-btn"
                    >
                      <CalendarCheck className="w-3.5 h-3.5" /> Set Up Advisory Customization
                    </button>
                  </div>

                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
