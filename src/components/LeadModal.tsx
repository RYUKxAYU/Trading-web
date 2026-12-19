'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Lock, MessageCircle, PhoneCall, ShieldCheck, X } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { submitLead, validateIndianPhone, type LeadSubmitResult } from '@/lib/forms';
import { useLeadModal } from '@/components/LeadContext';

export function LeadModal() {
  const { isModalOpen, preselectedPackage, modalHeadline, closeLeadModal, showToast } =
    useLeadModal();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedPackage, setSelectedPackage] = useState(preselectedPackage);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<LeadSubmitResult | null>(null);

  useEffect(() => {
    setSelectedPackage(preselectedPackage);
  }, [preselectedPackage]);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLeadModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen, closeLeadModal]);

  if (!isModalOpen) return null;

  const handleResetAndClose = () => {
    setResult(null);
    setError(null);
    closeLeadModal();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const phoneError = validateIndianPhone(phone);
    if (phoneError) {
      setError(phoneError);
      return;
    }

    setSubmitting(true);
    const response = await submitLead({
      fullName,
      phone,
      selectedPackage,
      source: 'popup-modal',
    });
    setSubmitting(false);

    if (!response.ok) {
      setError(response.message);
      return;
    }

    setResult(response);
    setFullName('');
    setPhone('');
    showToast(response.message);
    window.open(response.whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-elevated">
        {/* Top Institutional Header */}
        <div className="bg-[#0f172a] px-6 py-5 text-white">
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close enquiry modal"
            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            <span>MCX Research Desk</span>
          </div>
          <h2 id="lead-modal-title" className="mt-1.5 font-display text-xl font-bold text-white">
            {modalHeadline}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            Share your preferred MCX segment to connect with our research desk via email and WhatsApp.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {result ? (
            <div className="py-3 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
                Request Confirmed
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-amber-700">
                Reference: {result.referenceId}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{result.message}</p>
              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#15803d] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send on WhatsApp ({siteConfig.contact.whatsappDisplay})</span>
                </a>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="w-full rounded-lg bg-[#0f172a] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e293b]"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="modal-full-name"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
                >
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="modal-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Vikramaditya Mehta"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-phone"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
                >
                  10-Digit Mobile Number <span className="text-red-500">*</span>
                </label>
                <div className="mt-1.5 flex">
                  <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-300 bg-slate-50 px-3 text-sm font-medium text-slate-600">
                    +91
                  </span>
                  <input
                    id="modal-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="Enter 10-digit mobile number"
                    className="w-full rounded-r-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-package"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
                >
                  Preferred Segment / Package
                </label>
                <select
                  id="modal-package"
                  value={selectedPackage}
                  onChange={(e) => setSelectedPackage(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                >
                  {siteConfig.packages.map((pkg) => (
                    <option key={pkg.id} value={pkg.name}>
                      {pkg.name} ({pkg.pricing[0].price} / 1 Month)
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                id="modal-submit-btn"
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#d97706] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#b45309] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Submitting Enquiry...</span>
                  </>
                ) : (
                  <span>Submit Enquiry &amp; Connect on WhatsApp</span>
                )}
              </button>

              <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5 text-slate-400" />
                  <span>No spam. Strictly confidential.</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-600" />
                  <span>Market risks apply.</span>
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
