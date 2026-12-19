'use client';

import { ArrowUpRight, Check, Layers } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useLeadModal } from '@/components/LeadContext';

export function PackagesSection() {
  const { openLeadModal } = useLeadModal();

  return (
    <section id="packages" className="bg-[#f8fafc] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-700">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>MCX Research Offerings</span>
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Structured Commodity Research Packages
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Select a dedicated segment or multi-commodity desk aligned with your trading horizon and capital allocation. Every plan includes defined risk parameters.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {siteConfig.packages.map((pkg) => (
            <article
              key={pkg.id}
              className={`a11y-border group flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-elevated sm:p-7 ${
                pkg.featured
                  ? 'border-amber-300 ring-1 ring-amber-200/70'
                  : 'border-slate-200/90'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                    {pkg.segment}
                  </span>
                  <span className="rounded-md bg-amber-50 px-2.5 py-1 text-xs font-semibold tabular-nums text-amber-800 ring-1 ring-amber-200/80">
                    {pkg.frequency}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                  {pkg.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {pkg.subtitle}
                </p>

                {/* Subscription Pricing Tiers */}
                <div className="mt-5 grid grid-cols-3 gap-2.5 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3">
                  {pkg.pricing.map((tier) => (
                    <div
                      key={tier.duration}
                      className="rounded-lg bg-white px-2.5 py-2.5 text-center shadow-sm ring-1 ring-slate-200/70"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        {tier.duration}
                      </p>
                      <p className="mt-1 font-display text-sm font-bold tabular-nums text-slate-900 sm:text-base">
                        {tier.price}
                      </p>
                    </div>
                  ))}
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                  {pkg.deliverables.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">Ideal for:</span>{' '}
                  {pkg.idealFor}
                </p>

                <button
                  id={`enquire-btn-${pkg.id}`}
                  type="button"
                  onClick={() => openLeadModal(pkg.name, `Enquire: ${pkg.name}`)}
                  className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 ${
                    pkg.featured
                      ? 'bg-[#0f172a] text-white hover:bg-[#1e293b]'
                      : 'border border-slate-300 bg-white text-slate-900 hover:border-[#0f172a] hover:bg-[#0f172a] hover:text-white'
                  }`}
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
