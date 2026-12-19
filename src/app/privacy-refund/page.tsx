import type { Metadata } from 'next';
import { LegalPageShell } from '@/components/LegalPageShell';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Privacy Policy & Refund / Cancellation Policy',
  description: `Privacy Policy aligned with official SEBI website policy standards, plus subscription cancellation and refund terms for ${siteConfig.brand.name}.`,
};

export default function PrivacyRefundPage() {
  return (
    <LegalPageShell
      title="Privacy Policy & Refund / Cancellation Policy"
      subtitle="Data privacy practices modeled on official SEBI Website Policy standards, along with clear subscription fee, cancellation, and refund terms."
      lastUpdated="Aligned with Official SEBI Website Policy"
      activePath="/privacy-refund/"
    >
      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          Part A — Privacy Policy
        </h2>
        <p className="mt-2">
          If the {siteConfig.brand.name} Website requests you to provide personal
          information (such as your full name, email address, Indian mobile number, or
          preferred MCX research segment on our enquiry forms), you will be informed of the
          particular purposes for which the information is gathered and adequate security
          measures will be taken to protect your personal information.
        </p>

        <ul className="mt-4 list-disc space-y-3 pl-5">
          <li>
            <strong>No Sale or Third-Party Sharing:</strong> We do not sell or share any
            personally identifiable information volunteered on this Website to any third
            party (public or private).
          </li>
          <li>
            <strong>Protection of Personal Data:</strong> Any information provided to this
            Website will be protected from loss, misuse, unauthorized access or disclosure,
            alteration, or destruction.
          </li>
          <li>
            <strong>Site Visit &amp; Technical Information:</strong> We may gather certain
            non-personal technical information about the User, such as Internet Protocol
            (IP) addresses, domain name, browser type, operating system, the date and time
            of the visit, and the pages visited. We make no attempt to link these addresses
            with the identity of individuals visiting our site unless an attempt to damage
            the site has been detected.
          </li>
          <li>
            <strong>Enquiry &amp; Communication Consent:</strong> Information submitted
            through enquiry forms is used solely to respond to your research request,
            complete mandatory regulatory KYC onboarding, and deliver subscribed research
            communications. By submitting your mobile number, you authorize our research
            desk to contact you via call, SMS, email, or WhatsApp regarding your enquiry.
          </li>
          <li>
            <strong>Data Access &amp; Deletion Requests:</strong> To update or request
            removal of your voluntarily submitted contact details, write to{' '}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-semibold text-amber-700 underline hover:text-amber-800"
            >
              {siteConfig.contact.email}
            </a>
            .
          </li>
        </ul>

        <p className="mt-4 text-xs text-slate-500">
          Privacy framework reference:{' '}
          <a
            href="https://www.sebi.gov.in/website-policy.html#privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-amber-700 underline hover:text-amber-800"
          >
            Official SEBI Website Privacy Policy (sebi.gov.in/website-policy.html)
          </a>
        </p>
      </section>

      <section className="border-t border-slate-200 pt-8">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Part B — No-Refund &amp; Cancellation Policy
        </h2>
        <p className="mt-2">
          We encourage every prospective subscriber to evaluate our research methodology,
          risk disclosures, and Terms &amp; Conditions carefully prior to paying any
          subscription fee.
        </p>
        <ul className="mt-3 list-disc space-y-2.5 pl-5">
          <li>
            <strong>Non-Refundable Research Fees (Standard Policy):</strong> Because
            research insights and real-time market alerts are intangible informational
            services delivered immediately upon activation, subscription fees paid are
            generally non-refundable and non-transferable once services commence, except as
            explicitly mandated under applicable SEBI regulations (such as pro-rata refund
            of unexpired advance fees in the event of regulatory suspension or premature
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
