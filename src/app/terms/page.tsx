import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';
import { LegalPageShell } from '@/components/LegalPageShell';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: `Terms of Use, Copyright Policy, and Linking Policy aligned with official SEBI website policy standards for ${siteConfig.brand.name}.`,
};

export default function TermsPage() {
  return (
    <LegalPageShell
      title="Terms & Conditions"
      subtitle="Terms of Use, Copyright Policy, Hyperlinking Policy, and Research Onboarding terms modeled on official SEBI Website Policy standards."
      lastUpdated="Aligned with Official SEBI Website Policy"
      activePath="/terms/"
    >
      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          1. Terms of Use
        </h2>
        <p className="mt-2">
          This Website is designed, developed, and hosted by {siteConfig.brand.name} (
          {siteConfig.regulatory.registeredName}). Though all efforts have been made to
          ensure the accuracy and currency of the content on this Website, the same should
          not be construed as a statement of law or used for any legal purposes.
        </p>
        <p className="mt-3">
          {siteConfig.brand.name} accepts no responsibility in relation to the accuracy,
          completeness, usefulness, or otherwise, of the contents. Users are advised to
          verify/check any information with the relevant print versions and/or other
          source(s), and to obtain appropriate professional advice before acting on the
          information provided on this Website.
        </p>
        <p className="mt-3">
          In no event will {siteConfig.brand.name} or {siteConfig.regulatory.registeredName}{' '}
          be liable for any expense, loss, or damage including, without limitation, indirect
          or consequential loss or damage, or any expense, loss, or damage whatsoever
          arising from use, or loss of use, of data, arising out of or in connection with
          the use of this Website.
        </p>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          2. Nature of MCX Research Services &amp; KYC Compliance
        </h2>
        <p className="mt-2">
          All commodity research insights, technical levels, and market commentaries
          published by {siteConfig.brand.name} are independent research opinions for
          informational purposes only. We do not execute trades on behalf of clients, manage
          trading terminals, or offer guaranteed returns.
        </p>
        <p className="mt-3">
          Prior to activating any paid research package, prospective subscribers must
          complete mandatory KYC verification and accept the Most Important Terms and
          Conditions (MITC) as prescribed under applicable SEBI (Research Analysts)
          Regulations.
        </p>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          3. Copyright Policy
        </h2>
        <p className="mt-2">
          Material featured on this Website may be reproduced only after taking proper prior
          permission by writing to us at{' '}
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="font-semibold text-amber-700 underline hover:text-amber-800"
          >
            {siteConfig.contact.email}
          </a>
          . However, the material has to be reproduced accurately and must not be used in a
          derogatory manner or in a misleading context. Wherever the material is being
          published or issued to others, the source must be prominently acknowledged.
        </p>
        <p className="mt-3">
          Permission to reproduce material shall not extend to any content identified as
          being the copyright of a third party. Authorisation to reproduce such material
          must be obtained from the respective copyright holders concerned. Subscriber
          research alerts are confidential and may not be forwarded, resold, or broadcast
          without written authorisation.
        </p>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          4. Linking Policy
        </h2>
        <div className="mt-3 space-y-4">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900">
              <a
                href="https://www.sebi.gov.in/website-policy.html#terms"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-amber-700 underline decoration-amber-400/70 underline-offset-4 transition-colors hover:text-amber-800"
              >
                <span>Portals</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </h3>
            <p className="mt-1.5">
              At some places on this Website, you may find links to other websites/portals.
              These links have been placed for public convenience only.{' '}
              {siteConfig.brand.name} is not responsible for the contents or reliability of
              the linked websites and does not necessarily endorse the views expressed in
              them. Mere presence of a link or its listing on this Website should not be
              assumed as endorsement of any kind. We cannot guarantee that these links will
              work all the time and we have no control over the availability of linked
              pages.
            </p>
          </div>
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900">
              <a
                href="https://www.sebi.gov.in/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-amber-700 underline decoration-amber-400/70 underline-offset-4 transition-colors hover:text-amber-800"
              >
                <span>Other Website</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </h3>
            <p className="mt-1.5">
              We do not object to you linking directly to the public information hosted on
              this Website and no prior permission is required for the same. However, we
              would like you to inform us about any links provided to this Website so that
              you can be informed of any changes or updates therein. Also, we do not permit
              our pages to be loaded into frames on your site; the pages belonging to this
              Website must load into a newly opened browser window of the User.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-slate-900">
          5. Governing Law &amp; Jurisdiction
        </h2>
        <p className="mt-2">
          These terms and conditions shall be governed by and construed in accordance with
          the Indian Laws. Any dispute arising under these terms and conditions shall be
          subject to the exclusive jurisdiction of the courts of India.
        </p>
        <p className="mt-3 text-xs text-slate-500">
          Policy framework reference:{' '}
          <a
            href="https://www.sebi.gov.in/website-policy.html#terms"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-amber-700 underline hover:text-amber-800"
          >
            Official SEBI Website Policy (sebi.gov.in/website-policy.html#terms)
          </a>
        </p>
      </section>
    </LegalPageShell>
  );
}
