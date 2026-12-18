import type { Metadata } from 'next';
import { LegalPageShell } from '@/components/LegalPageShell';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: `Terms and conditions governing access to ${siteConfig.brand.name} MCX commodity research services.`,
};

export default function TermsPage() {
  return (
    <LegalPageShell
      title="Terms & Conditions"
      subtitle="Standard terms governing website usage, research subscription onboarding, intellectual property, and limitation of liability."
      lastUpdated="Demo Placeholder — Update Before Launch"
      activePath="/terms/"
    >
      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          1. Acceptance of Terms
        </h2>
        <p className="mt-2">
          By accessing this website or submitting an enquiry for research services offered
          under {siteConfig.brand.name} ({siteConfig.regulatory.registeredName}), you
          acknowledge that you have read, understood, and agreed to be bound by these Terms
          &amp; Conditions, our Disclaimer, and our Privacy &amp; Refund Policy.
        </p>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          2. Nature of Research Services
        </h2>
        <p className="mt-2">
          All research alerts, technical levels, market commentaries, and positional notes
          are published strictly as independent market research opinions for educational and
          informational decision-making. We do not execute trades on behalf of clients,
          manage trading terminals, or provide personalized portfolio management services.
        </p>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          3. Client KYC &amp; Onboarding Compliance
        </h2>
        <p className="mt-2">
          Prior to activation of any paid research package, prospective subscribers are
          required to complete mandatory KYC verification and accept the Most Important Terms
          and Conditions (MITC) as prescribed under applicable SEBI Research Analyst
          regulations.
        </p>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          4. Intellectual Property &amp; Non-Redistribution
        </h2>
        <p className="mt-2">
          Research alerts, reports, charts, and subscriber communications issued by{' '}
          {siteConfig.brand.name} are proprietary intellectual property meant exclusively for
          the registered subscriber. Forwarding, reselling, scraping, or publishing our
          research alerts on Telegram channels, WhatsApp groups, or social media is strictly
          prohibited and may result in immediate termination of service without refund.
        </p>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          5. Limitation of Liability &amp; Governing Law
        </h2>
        <p className="mt-2">
          Trading in MCX commodity futures carries inherent financial risk. Neither{' '}
          {siteConfig.regulatory.registeredName} nor its analysts shall be held liable for
          direct, indirect, incidental, or consequential trading losses arising from reliance
          on research publications, telecommunications delays, or exchange outages. These
          terms are governed by the laws of India, with jurisdiction subject to courts at
          Gurugram, Haryana (placeholder jurisdiction).
        </p>
      </section>
    </LegalPageShell>
  );
}
