import { Bell, Compass, Headset, ShieldAlert } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

const PILLAR_ICONS = [Headset, Bell, ShieldAlert];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Overview & Research Workflow */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-700">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>About &amp; Research Methodology</span>
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              {siteConfig.about.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {siteConfig.about.summary}
            </p>

            <div className="mt-8 space-y-5">
              {siteConfig.about.workflowSteps.map((item) => (
                <div
                  key={item.step}
                  className="a11y-border flex gap-4 rounded-xl border border-slate-200/90 bg-[#f8fafc] p-5 shadow-card"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0f172a] font-display text-sm font-bold tabular-nums text-amber-400">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3 Core Research Pillars */}
          <div className="lg:col-span-5 lg:pt-8">
            <div className="rounded-2xl border border-slate-800 bg-[#0f172a] p-6 text-white shadow-elevated sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400">
                Core Desk Standards
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                Built Around Risk Control &amp; Execution Clarity
              </h3>

              <div className="mt-6 space-y-5">
                {siteConfig.about.pillars.map((pillar, index) => {
                  const Icon = PILLAR_ICONS[index] || ShieldAlert;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-slate-800 bg-[#1e293b]/75 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-white">
                          <Icon className="h-4 w-4 text-amber-400" aria-hidden="true" />
                          {pillar.title}
                        </span>
                        <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                          {pillar.metric}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
