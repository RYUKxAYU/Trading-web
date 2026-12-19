'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BarChart3, Menu, PhoneCall, X } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useLeadModal } from '@/components/LeadContext';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openLeadModal } = useLeadModal();

  const handleOpenDemoModal = () => {
    setMobileOpen(false);
    openLeadModal(undefined, 'Get a Free Demo MCX Research Call');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 rounded-lg"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0f172a] text-amber-400 shadow-sm transition-colors group-hover:bg-[#1e293b]">
            <BarChart3 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold leading-tight text-slate-900 sm:text-base lg:text-lg">
              {siteConfig.brand.name}
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              {siteConfig.brand.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Anchor Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0f172a]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            id="navbar-demo-cta"
            type="button"
            onClick={handleOpenDemoModal}
            className="inline-flex items-center gap-2 rounded-lg bg-[#d97706] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#b45309] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>Get Free Demo Call</span>
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          id="mobile-menu-toggle"
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 border-t border-slate-100 pt-4">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Regulatory &amp; Legal
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {siteConfig.legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={handleOpenDemoModal}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#d97706] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#b45309]"
            >
              <span>Get Free Demo Call</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
