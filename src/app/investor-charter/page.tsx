import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';
import { LegalPageShell } from '@/components/LegalPageShell';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Investor Charter & Grievance Redressal',
  description: `Investor Charter, investor rights & responsibilities, and monthly complaint redressal board for ${siteConfig.brand.name}.`,
};

export default function InvestorCharterPage() {
  return (
    <LegalPageShell
      title="Investor Charter & Grievance Redressal"
      subtitle="Transparency charter outlining research standards, investor rights, escalation matrix, and the monthly complaint status disclosure table."
      lastUpdated="Demo Placeholder — Update Monthly"
      activePath="/investor-charter/"
    >
      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          1. Vision &amp; Mission Statement
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            <strong>Vision:</strong> Invest and trade with knowledge, discipline, and
            transparent risk awareness.
          </li>
          <li>
            <strong>Mission:</strong> Enable commodity market participants to access
            structured, conflict-free research inputs backed by clear risk levels and
            regulatory compliance.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          2. Details of Business Transacted by Research Analyst
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            Publish timely research recommendations on MCX Bullion, Energy, and Base Metals
            contracts with defined entry zones, targets, and stop-loss levels.
          </li>
          <li>
            Maintain independent technical and macroeconomic evaluation free from undue
            commercial bias.
          </li>
          <li>
            Provide complete upfront disclosures regarding registration particulars, fee
            structure, and material conflicts of interest.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          3. Investor Do&apos;s and Don&apos;ts
        </h2>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
            <h3 className="font-display text-sm font-bold text-emerald-900">Do&apos;s</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-slate-700">
              <li>Always verify the SEBI registration number on the official SEBI portal.</li>
              <li>Read all disclosures, risk warnings, and terms before subscribing.</li>
              <li>Pay fees only through official banking channels in the registered entity name.</li>
              <li>Respect stop-loss levels and trade strictly within your risk capacity.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
            <h3 className="font-display text-sm font-bold text-rose-900">Don&apos;ts</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-slate-700">
              <li>Never share your broker login credentials, Demat PIN, or OTP with anyone.</li>
              <li>Do not fall for promises of guaranteed or fixed returns in MCX markets.</li>
              <li>Do not transfer funds into personal bank accounts for research fees.</li>
              <li>Avoid over-leveraging or averaging losing commodity futures positions.</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            4. Monthly Grievance Redressal / Complaint Board (Placeholder)
          </h2>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
            {siteConfig.grievanceBoard.reportingMonth}
          </span>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 font-bold text-slate-700">
                <th className="px-4 py-3">Received From</th>
                <th className="px-3 py-3 text-right">Pending (Last Month)</th>
                <th className="px-3 py-3 text-right">Received</th>
                <th className="px-3 py-3 text-right">Resolved</th>
                <th className="px-3 py-3 text-right">Total Pending</th>
                <th className="px-3 py-3 text-right">Pending &gt; 3 Months</th>
                <th className="px-3 py-3 text-right">Avg. Resolution Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {siteConfig.grievanceBoard.rows.map((row) => {
                const isTotal = row.source === 'Grand Total';
                return (
                  <tr
                    key={row.source}
                    className={isTotal ? 'bg-slate-50 font-bold text-slate-900' : 'text-slate-700'}
                  >
                    <td className="px-4 py-3">{row.source}</td>
                    <td className="px-3 py-3 text-right">{row.pendingLastMonth}</td>
                    <td className="px-3 py-3 text-right">{row.received}</td>
                    <td className="px-3 py-3 text-right">{row.resolved}</td>
                    <td className="px-3 py-3 text-right">{row.totalPending}</td>
                    <td className="px-3 py-3 text-right">{row.pendingOver3Months}</td>
                    <td className="px-3 py-3 text-right">{row.avgResolutionDays}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          5. Grievance Escalation Matrix
        </h2>
        <p className="mt-2">
          For service queries or investor grievances, please write to{' '}
          <a
            href={`mailto:${siteConfig.contact.complianceEmail}`}
            className="font-semibold text-amber-700 underline hover:text-amber-800"
          >
            {siteConfig.contact.complianceEmail}
          </a>{' '}
          or call{' '}
          <a
            href={siteConfig.contact.phoneHref}
            className="font-semibold tabular-nums text-amber-700 underline hover:text-amber-800"
          >
            {siteConfig.contact.phoneDisplay}
          </a>{' '}
          (Compliance Officer: {siteConfig.regulatory.complianceOfficer}).
        </p>
        <p className="mt-3">
          If your grievance is not resolved satisfactorily within 21 calendar days, you may
          lodge a complaint on SEBI&apos;s official SCORES portal or initiate online dispute
          resolution via SMART ODR:
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <a
            href={siteConfig.regulatory.sebiScoresUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
          >
            <span>SEBI SCORES Portal</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={siteConfig.regulatory.smartOdrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
          >
            <span>SMART ODR Portal</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>
    </LegalPageShell>
  );
}
