import React, { useState } from "react";
import { Sliders, Sparkles, HelpCircle, AlertCircle, ShieldAlert, Loader2, ClipboardCheck, ArrowRight, CheckCircle2, Copy } from "lucide-react";
import { PolicyAuditResult } from "../types";

interface PolicyReviewerProps {
  onOpenBookModal: (service?: string, diagnostic?: any) => void;
}

export default function PolicyReviewer({ onOpenBookModal }: PolicyReviewerProps) {
  const [policyTitle, setPolicyTitle] = useState("");
  const [focusAreas, setFocusAreas] = useState("General Legal Compliance");
  const [policyText, setPolicyText] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PolicyAuditResult | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const sampleTemplate = () => {
    setPolicyTitle("Hybrid & Remote Working Guidelines");
    setPolicyText(`All staff members are approved to work from home three days a week. Employees must remain online on Slack or Teams between 9 AM and 5 PM and reply to internal pings within 15 minutes. Staff are expected to maintain their own home internet connections. The business is not liable for electricity bills or home office ergonomic furniture, and staff must retrieve authorization to take remote work device rigs out of state. Unapproved hours or overtime worked remotely will not be paid under any circumstances.`);
    setFocusAreas("Wage Gaps & FLSA Overtime Guidelines");
  };

  const handleAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!policyText) {
      setErrorText("Please insert policy draft text to evaluate compliance.");
      return;
    }

    setLoading(true);
    setErrorText(null);

    try {
      const response = await fetch("/api/policy-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          policyTitle: policyTitle || "Employee Policy Draft",
          policyText,
          focusAreas
        })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to process compliance audit.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setErrorText(err.message || "Failed to finalize compliance audit. Verify connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyDraft = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.improvedDraft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getRiskColor = (level?: string) => {
    switch (level) {
      case "LOW": return "bg-emerald-50 text-emerald-800 border-emerald-100";
      case "MEDIUM": return "bg-amber-50 text-amber-800 border-amber-100";
      case "HIGH": return "bg-rose-50 text-rose-800 border-rose-100";
      case "CRITICAL": return "bg-purple-50 text-purple-800 border-purple-100 animate-pulse";
      default: return "bg-slate-50 text-slate-800 border-slate-100";
    }
  };

  return (
    <section className="py-20 bg-slate-50/50 border-t border-slate-100" id="policy-reviewer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-900 border border-red-100/60 rounded-full text-xs font-bold font-display uppercase tracking-wider">
            <ShieldAlert className="w-3.5 h-3.5 text-red-600" /> Compliance Safeguard Tool
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            Evaluate Policy compliance & Risk Gaps
          </h2>
          <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
            Drafting policies without proper regulatory counsel ruins employer defense, invites state class-actions, and breaks morale. Review your handbook sections instantly.
          </p>
        </div>

        {/* Workspace Columns split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Controls Input Form */}
          <div className="lg:col-span-5 flex flex-col justify-between" id="policy-auditor-form-container">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 md:p-8 space-y-5 shadow-sm h-full flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-extrabold text-slate-950 text-base font-display">Policy Input Draft</h3>
                  </div>
                  <button
                    type="button"
                    onClick={sampleTemplate}
                    className="text-xs text-sky-700 hover:text-sky-900 font-semibold border border-sky-100 bg-sky-50/40 px-2 rounded-lg py-1 transition-colors cursor-pointer"
                    id="btn-load-policy-sample"
                  >
                    Load Risk Sample
                  </button>
                </div>

                <form onSubmit={handleAudit} className="space-y-4" id="policy-reviewer-form">
                  {errorText && (
                    <div className="p-3 bg-rose-50 border border-rose-100 text-xs text-rose-800 rounded-xl">
                      {errorText}
                    </div>
                  )}

                  {/* Policy Title */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Policy Title / Handbook Section</label>
                    <input
                      type="text"
                      value={policyTitle}
                      onChange={(e) => setPolicyTitle(e.target.value)}
                      placeholder="e.g. Remote/Overtime Work Rule"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm placeholder:text-slate-400 focus:border-slate-400 focus:outline-none transition-colors"
                      id="input-policy-title"
                    />
                  </div>

                  {/* Focus Areas */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Audit Focus</label>
                    <select
                      value={focusAreas}
                      onChange={(e) => setFocusAreas(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-slate-400 focus:outline-none"
                      id="select-policy-audit-focus"
                    >
                      <option value="General Legal Compliance">General Statutory Alignment (State + Federal)</option>
                      <option value="Wage Gaps & FLSA Overtime Guidelines">FLSA Overtime Classification Rules</option>
                      <option value="NLRB Protected Activities & Moral Code">NLRB Work-Chat & Social Restrictions</option>
                      <option value="Harassment, Grievance and Whistleblower Safety">Harassment & Internal Complaints</option>
                    </select>
                  </div>

                  {/* Content Draft */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Paste Handbook Draft Text Here</label>
                    <textarea
                      rows={6}
                      value={policyText}
                      onChange={(e) => setPolicyText(e.target.value)}
                      placeholder="Paste guidelines on remote work, overtime approval requirements, performance benchmarks, expense reimbursements, or social guidelines..."
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs placeholder:text-slate-400 focus:border-slate-400 focus:outline-none font-mono resize-none leading-relaxed"
                      id="input-policy-text"
                    />
                  </div>

                  {/* Execute audit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-slate-900 hover:bg-slate-850 text-white font-semibold text-sm py-3 px-4 transition-all flex items-center justify-center gap-2 cursor-pointer pt-3"
                    id="btn-run-policy-audit"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Auditing Regulatory Gaps...</span>
                      </>
                    ) : (
                      <>
                        <ClipboardCheck className="w-4 h-4" />
                        <span>Analyze compliance Gaps</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-400 leading-normal">
                This platform is backed by JER HR Group statutory rules engines. No inputs are stored or shared externally. Use for draft optimization only.
              </div>
            </div>
          </div>

          {/* Diagnostic Outputs Splitting Panel */}
          <div className="lg:col-span-7 flex" id="policy-auditor-result-card">
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 md:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 h-40 w-40 bg-[radial-gradient(circle_at_top_right,rgba(224,231,255,0.1),transparent)]" />
              
              {/* No result template empty status */}
              {!result && !loading && (
                <div className="my-auto py-12 text-center max-w-sm mx-auto space-y-4" id="policy-reviewer-empty">
                  <div className="h-12 w-12 rounded-full bg-slate-50 flex items-center justify-center mx-auto border border-slate-150 text-slate-400">
                    <ShieldAlert className="w-6 h-6 text-slate-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 font-display text-base">Vulnerability Report Awaiting</h4>
                    <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                      Insert standard sections on the left or try our "Load Risk Sample" model to examine NLRB compliance, DOL vulnerability ratings, and optimized drafting.
                    </p>
                  </div>
                </div>
              )}

              {/* Loading progress indicator */}
              {loading && (
                <div className="my-auto py-12 text-center space-y-4 max-w-xs mx-auto" id="policy-reviewer-loading">
                  <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mx-auto" />
                  <div>
                    <h4 className="font-bold text-slate-800 font-display text-sm">Evaluating Statutory Directives</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-normal italic">
                      Cross-referencing NLRB case-law precedents, FLSA safe-harbor definitions, and regional rest-break protocols...
                    </p>
                  </div>
                </div>
              )}

              {result && !loading && (
                <div className="space-y-6 text-left" id="policy-reviewer-result-active">
                  
                  {/* Status header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-indigo-700 tracking-wider">Compliance Audit Summary</span>
                      <h4 className="text-lg font-black font-display text-slate-950 mt-0.5">{result.policyTitle}</h4>
                    </div>
                    <div className={`px-3 py-1 font-extrabold text-xs border rounded-full flex items-center gap-1.5 ${getRiskColor(result.riskLevel)}`}>
                      <span className="h-2 w-2 rounded-full bg-current" />
                      <span>RISK: {result.riskLevel}</span>
                    </div>
                  </div>

                  {/* Compliance Executive Overview */}
                  <div className="p-4 bg-slate-50 border border-slate-150/60 rounded-xl">
                    <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" /> Executive Diagnosis
                    </h5>
                    <p className="text-xs text-slate-600 leading-relaxed">{result.riskSummary}</p>
                  </div>

                  {/* Detected compliance gaps split list */}
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-slate-700 block uppercase tracking-wider">Detected Compliance Vulnerabilities</span>
                    <div className="grid grid-cols-1 gap-3 max-h-[160px] overflow-y-auto pr-1">
                      {result.detectedGaps.map((gap, idx) => (
                        <div key={idx} className="p-3 bg-red-50/30 border border-red-100/50 rounded-xl space-y-1">
                          <span className="text-xs font-black text-rose-900 block">{idx + 1}. {gap.area}</span>
                          <p className="text-[11px] text-slate-500 leading-relaxed">{gap.description}</p>
                          <div className="text-[11px] text-slate-700 mt-1 pt-1 border-t border-red-100/30">
                            <strong className="text-emerald-800">Operational Remedy:</strong> {gap.remedy}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Premium optimized Draft replacement box */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Recommended Compliant Wording</span>
                      <button
                        onClick={copyDraft}
                        className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                      >
                        {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? "Copied Wording" : "Copy Revision"}</span>
                      </button>
                    </div>
                    <div className="p-3.5 bg-slate-950 text-slate-100 rounded-xl font-mono text-[10.5px] leading-relaxed max-h-[140px] overflow-y-auto border border-slate-900 whitespace-pre-wrap select-all">
                      {result.improvedDraft}
                    </div>
                  </div>

                  {/* Audited checklists rollout */}
                  <div className="space-y-2.5 pt-1">
                    <span className="text-xs font-bold text-slate-700 block uppercase tracking-wider">Advisory Rollout Checklists</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {result.complianceChecklists.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="p-2.5 bg-teal-50/30 border border-teal-100/40 rounded-xl flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 mt-0.5 shrink-0" />
                          <span className="text-[10.5px] text-slate-600 leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Final booking trigger callback binding consultation and diagnostic findings */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-indigo-50/50 p-3 rounded-xl border border-indigo-100/30 mt-3">
                    <div className="text-left">
                      <h5 className="text-xs font-extrabold text-indigo-950">Review Entire Handbook Safely</h5>
                      <span className="text-[10px] text-slate-500 block">Deploy customized guides under attorney client safeguards.</span>
                    </div>
                    <button
                      onClick={() => onOpenBookModal("HR Consulting", result)}
                      className="w-full sm:w-auto rounded-lg bg-indigo-950 hover:bg-slate-900 text-white font-bold text-xs py-2 px-3.5 flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                      id="save-policy-model-btn"
                    >
                      Lock In Legal Review Session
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
