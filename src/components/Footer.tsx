import Link from 'next/link';
import {
  AlertTriangle,
  BarChart3,
  Building2,
  Clock,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export function Footer() {
  return (
    <footer
      id="compliance"
      className="border-t border-slate-800 bg-[#0f172a] text-slate-300"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top Columns: Brand, Quick Links, Legal Pages, Contact */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1e293b] text-amber-400 ring-1 ring-slate-700">
                <BarChart3 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <span className="block font-display text-lg font-bold text-white">
                  {siteConfig.brand.name}
                </span>
                <span className="block text-xs text-amber-400">
                  {siteConfig.brand.tagline}
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {siteConfig.brand.description}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-md border border-slate-700/80 bg-[#1e293b]/70 px-3 py-1.5 text-xs text-slate-300">
              <Clock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>{siteConfig.contact.hours}</span>
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-amber-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Compliance Sub-pages */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Regulatory &amp; Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-amber-400"
                  >
                    <FileText className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={siteConfig.regulatory.sebiScoresUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-amber-400"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>SEBI SCORES Portal</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.regulatory.smartOdrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-amber-400"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>SMART ODR Portal</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Research Desk Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-amber-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span className="tabular-nums">{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-amber-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span className="leading-relaxed">{siteConfig.regulatory.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Structured Regulatory Details Grid */}
        <div className="mt-12 rounded-xl border border-slate-800 bg-[#1e293b]/70 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/80 pb-3">
            <h3 className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
              <ShieldCheck className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span>Regulatory &amp; Registration Details (Placeholder)</span>
            </h3>
            <span className="text-[11px] font-medium text-amber-300">
              Update in src/data/siteConfig.ts
            </span>
          </div>

          <dl className="mt-4 grid gap-4 text-xs sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <dt className="text-slate-400">Registered Name</dt>
              <dd className="mt-1 font-semibold text-white">
                {siteConfig.regulatory.registeredName}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">SEBI Registration No.</dt>
              <dd className="mt-1 font-semibold tabular-nums text-amber-300">
                {siteConfig.regulatory.sebiRegNo}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">BSE Enlistment No.</dt>
              <dd className="mt-1 font-semibold tabular-nums text-white">
                {siteConfig.regulatory.bseEnlistment}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">Validity</dt>
              <dd className="mt-1 font-semibold text-white">
                {siteConfig.regulatory.validity}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1 text-slate-400">
                <Building2 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>Registered Office</span>
              </dt>
              <dd className="mt-1 font-medium leading-relaxed text-slate-200">
                {siteConfig.regulatory.address}
              </dd>
            </div>
          </dl>
        </div>

        {/* Standard SEBI Market Risk Disclaimer Box */}
        <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-950/25 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-400"
              aria-hidden="true"
            />
            <div className="space-y-1.5 text-xs leading-relaxed text-slate-300">
              <p className="font-semibold text-amber-200">
                Mandatory Market Risk Disclosure
              </p>
              <p>{siteConfig.regulatory.standardDisclaimer}</p>
              <p className="text-slate-400">{siteConfig.regulatory.demoNotice}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {siteConfig.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-slate-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
