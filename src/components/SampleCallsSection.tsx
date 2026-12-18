'use client';

import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  BellRing,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useLeadModal } from '@/components/LeadContext';

export function SampleCallsSection() {
  const { openLeadModal } = useLeadModal();
  const featuredCall = siteConfig.sampleCalls[0];

  return (
    <section id="sample-calls" className="border-y border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-700">
              <BellRing className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Alert Format &amp; Transparency</span>
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Illustrative Sample MCX Research Calls
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Preview how each research alert is structured—including exact contract, action, entry zone, target levels, and mandatory stop-loss. Both target-achieved and stop-loss outcomes are shown for realistic context.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 lg:self-auto">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <span>Illustrative Sample Only • Not Live Advice</span>
          </div>
        </div>

        {/* Highlighted Alert Format Preview */}
        <div className="mt-8 rounded-2xl border border-slate-800 bg-[#0f172a] p-5 text-white sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="rounded bg-amber-500/20 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                Sample Alert Format
              </span>
              <span className="text-xs text-slate-400">
                ID: {featuredCall.id} • {featuredCall.date}
              </span>
            </div>
            <span className="text-xs font-medium text-slate-400">
              Illustrative Sample Only
            </span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Instrument</p>
              <p className="mt-1 font-display text-base font-bold text-white">
                {featuredCall.instrument}
              </p>
              <p className="text-xs text-slate-400">{featuredCall.contract}</p>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Action</p>
              <span className="mt-1 inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2.5 py-1 text-xs font-bold text-emerald-300">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                {featuredCall.action}
              </span>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Entry Zone</p>
              <p className="mt-1 text-sm font-semibold tabular-nums text-white">
                {featuredCall.entryZone}
              </p>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Target</p>
              <p className="mt-1 text-sm font-semibold tabular-nums text-emerald-300">
                {featuredCall.target}
              </p>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Stop-Loss</p>
              <p className="mt-1 text-sm font-semibold tabular-nums text-amber-300">
                {featuredCall.stopLoss}
              </p>
            </div>
          </div>

          <p className="mt-4 border-t border-slate-800 pt-3.5 text-xs leading-relaxed text-slate-300">
            <span className="font-semibold text-amber-300">Research Rationale: </span>
            {featuredCall.rationale}
          </p>
        </div>

        {/* Desktop Table of 3 Closed Illustrative Setups */}
        <div className="a11y-border mt-8 hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <th className="px-5 py-3.5">Instrument</th>
                <th className="px-5 py-3.5">Action</th>
                <th className="px-5 py-3.5">Entry Zone</th>
                <th className="px-5 py-3.5">Target</th>
                <th className="px-5 py-3.5">Stop-Loss</th>
                <th className="px-5 py-3.5">Illustrative Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {siteConfig.sampleCalls.map((call) => {
                const isTargetHit = call.status === 'Target Achieved';
                const isBuy = call.action === 'BUY';

                return (
                  <tr key={call.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{call.instrument}</p>
                      <p className="text-xs text-slate-500">
                        {call.contract} • {call.date}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold ${
                          isBuy
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {isBuy ? (
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {call.action}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-medium tabular-nums text-slate-800">
                      {call.entryZone}
                    </td>
                    <td className="px-5 py-4 font-semibold tabular-nums text-emerald-700">
                      {call.target}
                    </td>
                    <td className="px-5 py-4 font-semibold tabular-nums text-slate-700">
                      {call.stopLoss}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                          isTargetHit
                            ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                            : 'bg-slate-100 text-slate-700 ring-1 ring-slate-300'
                        }`}
                      >
                        {isTargetHit ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        )}
                        {call.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards of 3 Closed Illustrative Setups */}
        <div className="mt-6 grid gap-4 md:hidden">
          {siteConfig.sampleCalls.map((call) => {
            const isTargetHit = call.status === 'Target Achieved';
            const isBuy = call.action === 'BUY';
            return (
              <div
                key={call.id}
                className="a11y-border rounded-xl border border-slate-200 bg-slate-50/50 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-display font-bold text-slate-900">
                      {call.instrument}
                    </p>
                    <p className="text-xs text-slate-500">
                      {call.contract} • {call.date}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      isTargetHit
                        ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                        : 'bg-slate-100 text-slate-700 ring-1 ring-slate-300'
                    }`}
                  >
                    {call.status}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-3 text-xs">
                  <div>
                    <span className="text-slate-500">Action</span>
                    <p
                      className={`mt-0.5 font-bold ${
                        isBuy ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {call.action}
                    </p>
                  </div>
                  <div>
                    <span className="text-slate-500">Entry Zone</span>
                    <p className="mt-0.5 font-semibold tabular-nums text-slate-900">
                      {call.entryZone}
                    </p>
                  </div>
                  <div>
                    <span className="text-slate-500">Target</span>
                    <p className="mt-0.5 font-semibold tabular-nums text-emerald-700">
                      {call.target}
                    </p>
                  </div>
                  <div>
                    <span className="text-slate-500">Stop-Loss</span>
                    <p className="mt-0.5 font-semibold tabular-nums text-slate-800">
                      {call.stopLoss}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note + CTA */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl bg-slate-50 px-5 py-4 text-xs text-slate-600 sm:flex-row sm:items-center">
          <p className="max-w-3xl leading-relaxed">
            <strong className="text-slate-800">Disclaimer:</strong> The examples above are strictly illustrative demonstration records showing alert structure and risk discipline. Past or illustrative setups do not guarantee future results in MCX derivatives.
          </p>
          <button
            type="button"
            onClick={() =>
              openLeadModal(undefined, "Get Today's Live MCX Research Call")
            }
            className="shrink-0 rounded-lg bg-[#0f172a] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1e293b]"
          >
            Request Sample Research Brief
          </button>
        </div>
      </div>
    </section>
  );
}
