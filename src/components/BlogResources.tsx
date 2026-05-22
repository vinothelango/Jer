import React, { useState } from "react";
import { BLOGS_DATA, DOWNLOADABLE_RESOURCES } from "../data";
import { Download, Mail, ArrowRight, BookOpen, Sparkles, AlertCircle, CheckCircle2, Lock } from "lucide-react";

interface BlogResourcesProps {
  onOpenBookModal: (service?: string) => void;
}

export default function BlogResources({ onOpenBookModal }: BlogResourcesProps) {
  // Gated PDF states
  const [downloadingResourceId, setDownloadingResourceId] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState("");
  const [submittedEmails, setSubmittedEmails] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleUnlockPdfSubmit = async (e: React.FormEvent, resourceId: string) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes("@")) {
      setErrorText("Please state a legitimate business email address.");
      return;
    }

    setLoading(true);
    setErrorText(null);

    const matchedResource = DOWNLOADABLE_RESOURCES.find(r => r.id === resourceId);

    try {
      // Treat this as a real lead capture event by sending a consultation booking with custom notes
      const response = await fetch("/api/book-consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: "PDF Subscriber",
          email: emailInput,
          company: "Gated Resource Request",
          serviceInterested: "General Consultation",
          consultationDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
          consultationTime: "12:00",
          message: `Lead downloaded PDF publication: ${matchedResource?.title || resourceId}`
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to process download link.");
      }

      setSubmittedEmails(prev => ({ ...prev, [resourceId]: true }));
      setEmailInput("");
      setDownloadingResourceId(null);
    } catch (err: any) {
      setErrorText(err.message || "Failed to register publication unlock.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-slate-50/40 border-t border-slate-100" id="reports-downloads">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-wider font-extrabold text-indigo-700 block">Intellectual Core</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            Strategic HR Insights & Gated Publications
          </h2>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            Acquire tactical advice from senior compensation analysts. Download vetted guides designed to align management scales and sustain core growth.
          </p>
        </div>

        {/* Content Splits: Left: Gated PDFs; Right: Articles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Downloadable Manuals */}
          <div className="lg:col-span-4 space-y-6" id="publications-container">
            <h3 className="font-extrabold text-slate-950 text-lg font-display flex items-center gap-2 border-b border-slate-100 pb-3">
              <Download className="w-5 h-5 text-indigo-600 animate-bounce" /> Unlocked Handbooks
            </h3>

            <div className="space-y-4">
              {DOWNLOADABLE_RESOURCES.map((resource) => {
                const isUnlocked = submittedEmails[resource.id];
                const isConfiguringOpen = downloadingResourceId === resource.id;

                return (
                  <div
                    key={resource.id}
                    className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition-all shadow-sm space-y-3 text-left relative overflow-hidden"
                  >
                    {!isUnlocked && (
                      <div className="absolute right-3 top-3 h-6 w-6 rounded-full bg-slate-50 flex items-center justify-center border border-slate-150">
                        <Lock className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    )}

                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-sky-700 uppercase tracking-widest block">{resource.category}</span>
                      <h4 className="font-bold text-slate-950 font-display text-sm sm:text-base">{resource.title}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">{resource.subtitle}</p>
                    </div>

                    {isUnlocked ? (
                      <div className="p-2 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <div>
                          <span className="text-[10.5px] font-bold text-emerald-900 block leading-none">Manual Unlocked</span>
                          <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); alert("Your premium PDF handbook is downloading to local cache."); }}
                            className="text-[10px] text-sky-700 hover:underline font-semibold block mt-1"
                          >
                            Click to download PDF (3.8MB)
                          </a>
                        </div>
                      </div>
                    ) : isConfiguringOpen ? (
                      <form onSubmit={(e) => handleUnlockPdfSubmit(e, resource.id)} className="space-y-2 pt-2 border-t border-slate-50">
                        {errorText && (
                          <div className="p-2 gap-1 rounded bg-rose-50 text-[10px] text-rose-800 border border-rose-100 flex items-center">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errorText}</span>
                          </div>
                        )}
                        <label className="text-[10px] font-bold text-slate-600 block">Provide Business Email to Access</label>
                        <div className="flex gap-2">
                          <input
                            type="email"
                            required
                            value={emailInput}
                            onChange={(e) => setEmailInput(e.target.value)}
                            placeholder="you@company.com"
                            className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-slate-400 flex-1"
                            id={`input-resource-email-${resource.id}`}
                          />
                          <button
                            type="submit"
                            disabled={loading}
                            className="bg-slate-900 hover:bg-slate-800 text-white rounded-lg px-3 py-1 text-xs font-bold shrink-0 cursor-pointer disabled:bg-slate-300"
                          >
                            {loading ? "Unlocking..." : "Send PDF"}
                          </button>
                        </div>
                      </form>
                    ) : (
                      <button
                        onClick={() => { setDownloadingResourceId(resource.id); setErrorText(null); }}
                        className="w-full py-2 bg-slate-50 hover:bg-slate-100 border border-slate-150 rounded-xl text-xs font-bold text-slate-700 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        id={`btn-unlock-${resource.id}`}
                      >
                        <Lock className="w-3.5 h-3.5 text-slate-400" />
                        <span>Unlock Free Manual</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Premium Insights Feed list */}
          <div className="lg:col-span-8 space-y-6" id="insights-container">
            <h3 className="font-extrabold text-slate-950 text-lg font-display flex items-center gap-2 border-b border-slate-100 pb-3">
              <BookOpen className="w-5 h-5 text-indigo-600" /> Executive Intelligence Benchmarks
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {BLOGS_DATA.map((blog) => (
                <div
                  key={blog.id}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden hover:shadow-md transition-all text-left flex flex-col justify-between"
                  id={`blog-card-${blog.id}`}
                >
                  <div className="aspect-video w-full overflow-hidden relative">
                    <img
                      referrerPolicy="no-referrer"
                      src={blog.imageUrl}
                      alt={blog.title}
                      className="object-cover w-full h-full hover:scale-103 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 text-[9px] font-black text-white rounded-full tracking-wider uppercase">
                      {blog.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-slate-400 block">{blog.date} • {blog.author}</span>
                      <h4 className="font-extrabold text-slate-950 text-sm sm:text-base leading-snug font-display hover:text-sky-800 transition-colors">
                        {blog.title}
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        {blog.excerpt}
                      </p>
                    </div>

                    <div className="pt-2 flex justify-between items-center">
                      <button
                        onClick={() => onOpenBookModal("General Consultation")}
                        className="text-xs font-bold text-slate-800 hover:text-sky-800 flex items-center gap-1 cursor-pointer"
                      >
                        Read Complete Briefing
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
