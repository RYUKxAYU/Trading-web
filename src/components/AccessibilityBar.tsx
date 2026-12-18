'use client';

import { useEffect, useState } from 'react';
import { Accessibility, Contrast, RotateCcw, Type, X } from 'lucide-react';

const STORAGE_KEY = 'apexbullion_a11y_prefs';

interface A11yPrefs {
  largeText: boolean;
  highContrast: boolean;
}

export function AccessibilityBar() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>({
    largeText: false,
    highContrast: false,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<A11yPrefs>;
        setPrefs({
          largeText: Boolean(parsed.largeText),
          highContrast: Boolean(parsed.highContrast),
        });
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('a11y-large-text', prefs.largeText);
    root.classList.toggle('a11y-high-contrast', prefs.highContrast);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage restrictions
    }
  }, [prefs]);

  const hasCustomPrefs = prefs.largeText || prefs.highContrast;

  return (
    <div className="fixed bottom-5 left-5 z-40">
      {open && (
        <div
          id="accessibility-panel"
          role="region"
          aria-label="Accessibility Controls"
          className="mb-2.5 w-64 rounded-xl border border-slate-200 bg-white p-4 shadow-elevated"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Accessibility Tools
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close accessibility panel"
              className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 space-y-3">
            <div>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Type className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                Font Size
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setPrefs((p) => ({ ...p, largeText: false }))}
                  aria-pressed={!prefs.largeText}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    !prefs.largeText
                      ? 'border-[#0f172a] bg-[#0f172a] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Default
                </button>
                <button
                  type="button"
                  onClick={() => setPrefs((p) => ({ ...p, largeText: true }))}
                  aria-pressed={prefs.largeText}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    prefs.largeText
                      ? 'border-[#0f172a] bg-[#0f172a] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Large (A+)
                </button>
              </div>
            </div>

            <div>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Contrast className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                Display Contrast
              </span>
              <button
                type="button"
                onClick={() =>
                  setPrefs((p) => ({ ...p, highContrast: !p.highContrast }))
                }
                aria-pressed={prefs.highContrast}
                className={`mt-1.5 flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  prefs.highContrast
                    ? 'border-[#0f172a] bg-[#0f172a] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>High Contrast Mode</span>
                <span>{prefs.highContrast ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            {hasCustomPrefs && (
              <button
                type="button"
                onClick={() => setPrefs({ largeText: false, highContrast: false })}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Defaults</span>
              </button>
            )}
          </div>
        </div>
      )}

      <button
        id="accessibility-toggle-btn"
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="accessibility-panel"
        aria-label="Toggle accessibility display options"
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2.5 text-xs font-semibold shadow-elevated transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 ${
          hasCustomPrefs
            ? 'border-amber-500 bg-[#0f172a] text-amber-300'
            : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
        }`}
      >
        <Accessibility className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Accessibility</span>
      </button>
    </div>
  );
}
