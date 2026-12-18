'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

const SESSION_STORAGE_KEY = 'apexbullion_lead_modal_shown';

interface ToastState {
  message: string;
  mode: 'live' | 'demo';
}

interface LeadContextValue {
  isModalOpen: boolean;
  preselectedPackage: string;
  modalHeadline: string;
  openLeadModal: (packageName?: string, headline?: string) => void;
  closeLeadModal: () => void;
  showToast: (message: string, mode: 'live' | 'demo') => void;
}

const LeadContext = createContext<LeadContextValue | undefined>(undefined);

export function LeadProvider({ children }: { children: React.ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preselectedPackage, setPreselectedPackage] = useState<string>(
    siteConfig.packages[0].name
  );
  const [modalHeadline, setModalHeadline] = useState<string>(
    "Get Today's Live MCX Research Call"
  );
  const [toast, setToast] = useState<ToastState | null>(null);

  const markSessionShown = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, '1');
    } catch {
      // Ignore storage access restrictions in private browsing
    }
  }, []);

  const openLeadModal = useCallback(
    (packageName?: string, headline?: string) => {
      if (packageName) {
        setPreselectedPackage(packageName);
      }
      setModalHeadline(
        headline ||
          (packageName
            ? `Enquire About ${packageName}`
            : "Get Today's Live MCX Research Call")
      );
      setIsModalOpen(true);
      markSessionShown();
    },
    [markSessionShown]
  );

  const closeLeadModal = useCallback(() => {
    setIsModalOpen(false);
    markSessionShown();
  }, [markSessionShown]);

  const showToast = useCallback((message: string, mode: 'live' | 'demo') => {
    setToast({ message, mode });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 7000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Auto-open Lead Modal once per session after 8 seconds
  useEffect(() => {
    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem(SESSION_STORAGE_KEY) === '1';
    } catch {
      alreadyShown = false;
    }

    if (alreadyShown) return;

    const timer = window.setTimeout(() => {
      try {
        if (sessionStorage.getItem(SESSION_STORAGE_KEY) === '1') return;
        sessionStorage.setItem(SESSION_STORAGE_KEY, '1');
      } catch {
        // Ignore
      }
      setModalHeadline("Request a Free Demo MCX Research Call");
      setIsModalOpen(true);
    }, 8000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <LeadContext.Provider
      value={{
        isModalOpen,
        preselectedPackage,
        modalHeadline,
        openLeadModal,
        closeLeadModal,
        showToast,
      }}
    >
      {children}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-50 max-w-md rounded-xl border border-emerald-200 bg-white p-4 shadow-elevated"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div className="flex-1 text-sm">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-slate-900">Enquiry Submitted</p>
                {toast.mode === 'demo' && (
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-800">
                    Demo Mode
                  </span>
                )}
              </div>
              <p className="mt-1 leading-relaxed text-slate-600">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </LeadContext.Provider>
  );
}

export function useLeadModal() {
  const ctx = useContext(LeadContext);
  if (!ctx) {
    throw new Error('useLeadModal must be used within a LeadProvider');
  }
  return ctx;
}
