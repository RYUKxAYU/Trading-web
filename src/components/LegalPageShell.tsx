import React from 'react';
import Link from 'next/link';
import { ArrowLeft, FileText, ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

interface LegalPageShellProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  activePath: string;
  children: React.ReactNode;
}

export function LegalPageShell({
  title,
  subtitle,
  lastUpdated,
  activePath,
  children,
}: LegalPageShellProps) {
  return (
    <div className="bg-[#f8fafc] pb-16">
      {/* Page Banner */}
      <div className="border-b border-slate-800 bg-[#0f172a] py-12 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 transition-colors hover:text-amber-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <h1 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            {subtitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-amber-300">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              {siteConfig.regulatory.sebiRegNo}
            </span>
            <span>Entity: {siteConfig.regulatory.registeredName}</span>
            <span>Last Updated: {lastUpdated}</span>
          </div>
        </div>
      </div>

      {/* Main Legal Body + Navigation Tabs */}
      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
        <nav
          aria-label="Legal & Compliance Pages"
          className="mb-8 flex flex-wrap gap-2"
        >
          {siteConfig.legalLinks.map((item) => {
            const isActive = activePath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-[#0f172a] bg-[#0f172a] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="a11y-border rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 lg:p-10">
          <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
            <strong>Placeholder Notice:</strong> {siteConfig.regulatory.demoNotice} Replace
            all entity, SEBI registration, and policy clauses in{' '}
            <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
              src/data/siteConfig.ts
            </code>{' '}
            and legal templates after review with your Compliance Officer.
          </div>

          <div className="space-y-8 text-sm leading-relaxed text-slate-700">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
