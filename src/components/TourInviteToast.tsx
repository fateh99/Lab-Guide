import React, { useEffect, useState } from 'react';
import { Compass, X } from 'lucide-react';

export interface TourInviteToastProps {
  language: 'ar' | 'en';
  onStartTour: () => void;
  onDismiss: () => void;
}

/**
 * Compact, non-intrusive first-visit toast inviting users on LandingView
 * to start the full interactive platform tour without blocking scroll or taps.
 */
export const TourInviteToast: React.FC<TourInviteToastProps> = ({
  language,
  onStartTour,
  onDismiss,
}) => {
  const isAr = language === 'ar';
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleDismiss = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onDismiss();
      return;
    }
    setVisible(false);
    window.setTimeout(onDismiss, 180);
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-[max(16px,env(safe-area-inset-bottom))] start-3 end-[76px] sm:bottom-5 sm:start-5 sm:end-auto sm:w-[376px] z-[48]"
    >
      <div
        className={`pointer-events-auto rounded-2xl bg-white dark:bg-[#0E1729] border border-teal-500/35 dark:border-teal-400/30 shadow-lg shadow-slate-900/12 dark:shadow-black/45 p-3 transition-all duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
          visible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-3'
        }`}
      >
        <div className="flex items-start gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-teal-500/12 dark:bg-teal-400/15 text-teal-700 dark:text-teal-300 border border-teal-500/20 flex items-center justify-center shrink-0 mt-0.5">
            <Compass className="w-4 h-4" />
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs sm:text-[13px] font-bold text-[#0F172A] dark:text-slate-100 leading-snug">
                {isAr
                  ? 'جديد هنا؟ خذ جولة سريعة على كامل المنصة'
                  : 'New here? Take a quick tour of the full platform'}
              </p>
              <button
                type="button"
                onClick={handleDismiss}
                aria-label={isAr ? 'إغلاق الاقتراح' : 'Dismiss tour suggestion'}
                className="p-0.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2 mt-2.5">
              <button
                type="button"
                onClick={onStartTour}
                className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 active:bg-teal-700 text-white text-[11px] sm:text-xs font-extrabold shadow-xs transition cursor-pointer whitespace-nowrap"
              >
                {isAr ? 'ابدأ الجولة' : 'Start Tour'}
              </button>
              <button
                type="button"
                onClick={handleDismiss}
                className="px-2.5 py-1.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 text-[11px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap"
              >
                {isAr ? 'لاحقاً' : 'Later'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
