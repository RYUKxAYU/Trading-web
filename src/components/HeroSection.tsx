'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import {
  submitLead,
  validateEmail,
  validateIndianPhone,
  type LeadSubmitResult,
} from '@/lib/forms';
import { useLeadModal } from '@/components/LeadContext';

export function HeroSection() {
  const { openLeadModal, showToast } = useLeadModal();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedPackage, setSelectedPackage] = useState<string>(
    siteConfig.packages[0].name
  );
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<LeadSubmitResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const emailError = validateEmail(email);
    if (emailError) {
      setError(emailError);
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
      email,
      phone,
      selectedPackage,
      source: 'hero-inline-form',
    });
    setSubmitting(false);

    if (!response.ok) {
      setError(response.message);
      return;
    }

    setResult(response);
    setFullName('');
    setEmail('');
    setPhone('');
    showToast(response.message);
    window.open(response.whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative overflow-hidden bg-[#0f172a] text-white">
      {/* Subtle tonal depth gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(217,119,6,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(30,41,59,0.9),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Value Proposition & MCX Coverage */}
          <div className="lg:col-span-7 lg:pt-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
              {siteConfig.brand.name} • MCX Commodity Research Desk
            </p>

            <h1 className="mt-4 font-display text-3xl font-bold leading-[1.14] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {siteConfig.hero.subheadline}
            </p>

            <ul className="mt-7 space-y-3.5">
              {siteConfig.hero.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                id="hero-live-call-cta"
                type="button"
                onClick={() =>
                  openLeadModal(undefined, "Get Today's Live MCX Research Call")
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#d97706] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#b45309] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Get Today&apos;s Live Call</span>
              </button>

              <Link
                href="#packages"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-[#1e293b]/70 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-[#1e293b]"
              >
                <span>View Research Packages</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Institutional Trust Badges */}
            <div className="mt-10 grid gap-3 border-t border-slate-800 pt-7 sm:grid-cols-2">
              {siteConfig.hero.trustBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="rounded-lg border border-slate-800 bg-[#1e293b]/60 px-4 py-3"
                >
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    {badge.label}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold tabular-nums text-amber-300">
                    {badge.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Inline Lead Capture Form Card */}
          <div className="lg:col-span-5">
            <div className="a11y-border rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-elevated sm:p-7">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Enquire Today for Research Packages
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Receive package details, research methodology walkthroughs, and MCX onboarding guidance from our desk.
                </p>
              </div>

              {result ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
                    Enquiry Received
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-amber-700">
                    Reference: {result.referenceId}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {result.message}
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5">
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
                      onClick={() => setResult(null)}
                      className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="hero-full-name"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="hero-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-email"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="hero-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-phone"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
                    >
                      10-Digit Indian Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <div className="mt-1.5 flex">
                      <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-300 bg-slate-50 px-3 text-sm font-medium text-slate-600">
                        +91
                      </span>
                      <input
                        id="hero-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        required
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                        }
                        placeholder="Enter 10-digit mobile number"
                        className="w-full rounded-r-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hero-package"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
                    >
                      Select Research Package
                    </label>
                    <select
                      id="hero-package"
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
                    id="hero-form-submit"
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
                      <>
                        <span>Request Callback &amp; Package Details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>Data kept strictly confidential</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                      <span>Subject to market risks</span>
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
