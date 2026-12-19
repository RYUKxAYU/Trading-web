import Link from 'next/link';
import {
  BarChart3,
  Clock,
  FileText,
  Mail,
  Phone,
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
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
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
