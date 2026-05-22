import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Clock, CheckCircle2, AlertCircle, Sparkles, Building, User, Mail, Phone, FileText } from "lucide-react";
import { LeadSubmission } from "../types";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceInterested?: string;
  diagnosticContext?: any;
}

export default function LeadModal({ isOpen, onClose, initialServiceInterested = "General Consultation", diagnosticContext }: LeadModalProps) {
  const [formData, setFormData] = useState<Omit<LeadSubmission, "id" | "timestamp">>({
    fullName: "",
    email: "",
    company: "",
    phone: "",
    serviceInterested: initialServiceInterested,
    consultationDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    consultationTime: "10:00",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [successResponse, setSuccessResponse] = useState<{ bookingId: string; message: string } | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorText(null);

    const submissionData: LeadSubmission = {
      ...formData,
      diagnosticContext: diagnosticContext || null
    };

    try {
      const response = await fetch("/api/book-consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submissionData)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setSuccessResponse(data);
    } catch (err: any) {
      setErrorText(err.message || "Failed to finalize consultation appointment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            id="modal-backdrop"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-100"
            id="lead-modal-content"
          >
            {/* Header branding accents */}
            <div className="bg-slate-900 px-6 py-5 text-white flex justify-between items-center relative">
              <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 bg-[radial-gradient(circle_at_top_right,var(--color-sky-400),transparent)]" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs tracking-wider uppercase font-semibold text-sky-400">JER HR Group</span>
                  <div className="px-1.5 py-0.5 rounded-full bg-sky-500/10 text-[9px] text-sky-300 font-medium flex items-center gap-1">
                    <Sparkles className="w-2 h-2" /> Platinum
                  </div>
                </div>
                <h3 className="text-lg font-bold font-display mt-0.5">Secure Consultation Slot</h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                aria-label="Close"
                id="close-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Success State */}
            {successResponse ? (
              <div className="p-8 text-center" id="booking-success-state">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="text-xl font-bold font-display text-slate-900">Appointment Locked</h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                  {successResponse.message}
                </p>
                <div className="mt-6 rounded-xl bg-slate-50 border border-slate-100 p-4 text-left max-w-sm mx-auto">
                  <div className="text-xs font-mono text-slate-400 mb-2 flex justify-between">
                    <span>BOOKING ID:</span>
                    <span className="font-semibold text-slate-700">{successResponse.bookingId}</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      <span className="font-medium text-slate-800">{formData.fullName}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-slate-400" />
                      <span>{formData.company || "General Professional"}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{formData.consultationDate} at {formData.consultationTime}</span>
                    </div>
                  </div>
                </div>
                {diagnosticContext && (
                  <div className="mt-4 text-xs text-slate-500 italic bg-sky-50 text-sky-800 p-2.5 rounded-lg border border-sky-100 max-w-sm mx-auto">
                    Your interactive compensation diagnostic structure details have been tied to this ticket.
                  </div>
                )}
                <button
                  onClick={onClose}
                  className="mt-6 w-full max-w-xs rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors"
                  id="success-done-btn"
                >
                  Return to Dashboard
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4" id="consultation-form">
                {errorText && (
                  <div className="flex items-start gap-2.5 rounded-xl bg-rose-50 border border-rose-100 p-3 text-xs text-rose-800" id="form-error-banner">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{errorText}</span>
                  </div>
                )}

                {diagnosticContext && (
                  <div className="mb-2 p-3 bg-sky-50 border border-sky-100 rounded-xl text-xs text-slate-700 flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-sky-900 block">Diagnostic Attached</span>
                      <span>Your generated parameters are ready to submit.</span>
                    </div>
                    <span className="px-2 py-1 bg-sky-100 font-mono text-[10px] text-sky-900 rounded-md font-semibold">Ready</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" /> Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm placeholder:text-slate-400 focus:border-slate-400 focus:outline-none transition-colors"
                      id="input-fullName"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-slate-400" /> Business Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm placeholder:text-slate-400 focus:border-slate-400 focus:outline-none transition-colors"
                      id="input-email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                      <Building className="w-3.5 h-3.5 text-slate-400" /> Company Name
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Acme Operations"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm placeholder:text-slate-400 focus:border-slate-400 focus:outline-none transition-colors"
                      id="input-company"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400" /> Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 019-2834"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm placeholder:text-slate-400 focus:border-slate-400 focus:outline-none transition-colors"
                      id="input-phone"
                    />
                  </div>
                </div>

                {/* Service of Interest */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-slate-400" /> Focus Advisory Area
                  </label>
                  <select
                    value={formData.serviceInterested}
                    onChange={(e) => setFormData({ ...formData, serviceInterested: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-slate-400 focus:outline-none transition-colors"
                    id="select-service"
                  >
                    <option value="Compensation Consulting">Compensation Consulting & Pay Ranges</option>
                    <option value="HR Consulting">HR Advisory & Compliance Auditing</option>
                    <option value="Organizational Development">Organizational & Leadership Development</option>
                    <option value="Transition Services">Career Transition & Outplacement</option>
                    <option value="General Consultation">General Consult With Principal Partner</option>
                  </select>
                </div>

                {/* Consultation Date / Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" /> Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.consultationDate}
                      onChange={(e) => setFormData({ ...formData, consultationDate: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-slate-400 focus:outline-none transition-colors"
                      id="input-date"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> Preferred Time (EST)
                    </label>
                    <input
                      type="time"
                      required
                      value={formData.consultationTime}
                      onChange={(e) => setFormData({ ...formData, consultationTime: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-slate-400 focus:outline-none transition-colors"
                      id="input-time"
                    />
                  </div>
                </div>

                {/* Optional Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Additional Context (Optional)</label>
                  <textarea
                    rows={2}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe your team scope, deadlines, or targets..."
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm placeholder:text-slate-400 focus:border-slate-400 focus:outline-none transition-colors resize-none"
                    id="input-message"
                  />
                </div>

                {/* Disclaimer / Secure Banner */}
                <p className="text-[10px] text-slate-500 leading-normal">
                  Your corporate information is 100% encrypted. Under JER HR Group confidentiality practices, no details are shared with external bodies or processed for training public models.
                </p>

                {/* Footer Action */}
                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                    id="cancel-booking-btn"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
                    id="submit-booking-btn"
                  >
                    {loading ? "Locking reservation..." : "Lock Free Advisory Slot"}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
