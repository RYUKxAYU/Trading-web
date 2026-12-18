import type { Metadata } from 'next';
import { LegalPageShell } from '@/components/LegalPageShell';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Privacy Policy & Refund / Cancellation Policy',
  description: `Data privacy practices and subscription cancellation / refund policy for ${siteConfig.brand.name}.`,
};

export default function PrivacyRefundPage() {
  return (
    <LegalPageShell
      title="Privacy Policy & Refund / Cancellation Policy"
      subtitle="How we collect, protect, and use enquiry information, along with our clear fee, cancellation, and refund terms."
      lastUpdated="Demo Placeholder — Update Before Launch"
      activePath="/privacy-refund/"
    >
      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          Part A — Privacy Policy
        </h2>
        <p className="mt-2">
          {siteConfig.brand.name} respects the privacy of website visitors and research
          subscribers. When you submit an enquiry form on this website, we collect only the
          contact details you voluntarily provide (such as full name, email address, Indian
          mobile number, and preferred MCX research segment).
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Purpose of Collection:</strong> Your contact information is used solely
            to respond to your research enquiry, share requested sample briefs, complete
            regulatory KYC onboarding, and deliver subscribed research alerts.
          </li>
          <li>
            <strong>No Sale of Personal Data:</strong> We never sell, rent, or trade client
            mobile numbers or email addresses to third-party telemarketers or brokerage
            affiliates.
          </li>
          <li>
            <strong>DND / Communication Consent:</strong> By submitting your phone number on
            our enquiry forms, you authorize our research desk to contact you via phone,
            SMS, email, or WhatsApp regarding your requested package, even if your number is
            registered on the National Do Not Call (DND) registry.
          </li>
          <li>
            <strong>Data Security &amp; Retention:</strong> Subscriber records and KYC
            documents are maintained securely in accordance with statutory record-retention
            mandates. To request data updates or removal, contact{' '}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-semibold text-amber-700 underline hover:text-amber-800"
            >
              {siteConfig.contact.email}
            </a>
            .
          </li>
        </ul>
      </section>

      <section className="border-t border-slate-200 pt-8">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Part B — No-Refund &amp; Cancellation Policy (Placeholder)
        </h2>
        <p className="mt-2">
          We encourage every prospective subscriber to evaluate our research methodology,
          sample alert format, risk disclosures, and Terms &amp; Conditions carefully prior
          to paying any subscription fee.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Non-Refundable Research Fees (Standard Policy):</strong> Because
            research insights and real-time market alerts are intangible informational
            services delivered immediately upon activation, subscription fees paid are
            generally non-refundable and non-transferable once services commence, except as
            explicitly mandated under applicable SEBI regulations (e.g., pro-rata refund of
            unexpired advance fees in the event of regulatory suspension or premature
            termination by the Research Analyst).
          </li>
          <li>
            <strong>Cancellation of Renewal:</strong> Subscriptions do not auto-renew
            without explicit subscriber confirmation. You may decline renewal at the end of
            your active billing cycle without penalty.
          </li>
          <li>
            <strong>Duplicate Payment Resolution:</strong> In the event of an accidental
            duplicate transaction verified via bank settlement records, the excess amount
            will be refunded to the original payment source within 7–10 working days.
          </li>
          <li>
            <strong>Billing Support:</strong> For payment receipts, GST invoices, or
            cancellation queries, write to{' '}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-semibold text-amber-700 underline hover:text-amber-800"
            >
              {siteConfig.contact.email}
            </a>{' '}
            during MCX market hours ({siteConfig.contact.hours}).
          </li>
        </ul>
      </section>
    </LegalPageShell>
  );
}
