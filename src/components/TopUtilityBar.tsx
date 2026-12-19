import { Clock, Mail, Phone } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export function TopUtilityBar() {
  return (
    <div className="border-b border-slate-800 bg-[#0f172a] text-xs text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-slate-200">
            <Clock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span className="hidden sm:inline">{siteConfig.contact.hours}</span>
            <span className="sm:hidden">{siteConfig.contact.shortHours}</span>
          </span>

          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-amber-400"
          >
            <Phone className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span className="tabular-nums font-medium">{siteConfig.contact.phoneDisplay}</span>
          </a>

          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="hidden items-center gap-1.5 transition-colors hover:text-amber-400 md:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span>{siteConfig.contact.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
