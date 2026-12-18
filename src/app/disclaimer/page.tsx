import type { Metadata } from 'next';
import { LegalPageShell } from '@/components/LegalPageShell';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Disclaimer & Disclosures',
  description: `Mandatory SEBI market risk disclaimer and research disclosures for ${siteConfig.brand.name}.`,
};

export default function DisclaimerPage() {
  return (
    <LegalPageShell
      title="Disclaimer & Research Disclosures"
      subtitle="Mandatory market risk disclosures, regulatory statements, and conflict-of-interest declarations for commodity and MCX market research services."
      lastUpdated="Demo Placeholder — Update Before Launch"
      activePath="/disclaimer/"
    >
      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          1. Standard Market Risk Warning
        </h2>
        <p className="mt-2">{siteConfig.regulatory.standardDisclaimer}</p>
        <p className="mt-3">
          Commodity futures and options traded on the Multi Commodity Exchange of India (MCX)
          involve substantial leverage and price volatility. Sharp intraday or overnight gaps
          triggered by global bullion, crude oil, base metal, or currency fluctuations can
          result in losses exceeding initial margin deposits.
        </p>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          2. Entity &amp; Registration Particulars (Placeholder)
        </h2>
        <div className="mt-3 overflow-hidden rounded-xl border border-slate-200">
          <dl className="divide-y divide-slate-200 text-xs sm:text-sm">
            <div className="grid grid-cols-1 gap-1 bg-slate-50/70 px-4 py-3 sm:grid-cols-3">
              <dt className="font-semibold text-slate-700">Registered Name</dt>
              <dd className="text-slate-900 sm:col-span-2">
                {siteConfig.regulatory.registeredName}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3">
              <dt className="font-semibold text-slate-700">SEBI Registration Number</dt>
              <dd className="font-medium tabular-nums text-slate-900 sm:col-span-2">
                {siteConfig.regulatory.sebiRegNo}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 bg-slate-50/70 px-4 py-3 sm:grid-cols-3">
              <dt className="font-semibold text-slate-700">BSE Enlistment Number</dt>
              <dd className="tabular-nums text-slate-900 sm:col-span-2">
                {siteConfig.regulatory.bseEnlistment}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3">
              <dt className="font-semibold text-slate-700">Registration Validity</dt>
              <dd className="text-slate-900 sm:col-span-2">
                {siteConfig.regulatory.validity}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 bg-slate-50/70 px-4 py-3 sm:grid-cols-3">
              <dt className="font-semibold text-slate-700">Registered Office</dt>
              <dd className="text-slate-900 sm:col-span-2">
                {siteConfig.regulatory.address}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          3. No Assured or Guaranteed Returns
        </h2>
        <p className="mt-2">
          {siteConfig.brand.name} does not offer profit-sharing plans, portfolio management,
          Demat account handling, or guaranteed return commitments. Any illustrative calls,
          historical notes, or sample setups displayed on this website are strictly educational
          examples of research formatting and must not be construed as an assurance of future
          profitability.
        </p>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          4. Disclosures Under SEBI (Research Analysts) Regulations (Placeholder)
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            <strong>Business Activity:</strong> {siteConfig.regulatory.registeredName} is
            engaged in publishing independent technical and macroeconomic research on MCX
            commodity derivatives.
          </li>
          <li>
            <strong>Disciplinary History:</strong> Placeholder — No material disciplinary
            action or regulatory suspension has been taken by SEBI against the demo entity.
          </li>
          <li>
            <strong>Conflict of Interest:</strong> Neither the research entity nor its
            associates hold proprietary trading positions conflicting with published research
            recommendations during restricted windows (placeholder disclosure).
          </li>
          <li>
            <strong>Third-Party Liability:</strong> Clients are solely responsible for order
            execution, brokerage charges, slippage, margin compliance, and position sizing
            with their respective exchange-registered brokers.
          </li>
        </ul>
      </section>
    </LegalPageShell>
  );
}
