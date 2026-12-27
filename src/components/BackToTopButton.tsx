import React, { useRef } from 'react';
import { ArrowUp } from 'lucide-react';

interface BackToTopButtonProps {
  isAr: boolean;
  /** Optional extra spacing/styling */
  className?: string;
  /** Set true inside containers that already reserve bottom clearance for the floating widget */
  compactBottom?: boolean;
}

/**
 * Smoothly scrolls the active page container (`<main>` in App.tsx, falling back to `window`)
 * back to the very top while respecting `prefers-reduced-motion` on Android & iOS Safari.
 */
export function scrollPageToTop(originEl: HTMLElement | null): void {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';
  const scrollParent = originEl?.closest('main') as HTMLElement | null;

  if (scrollParent) {
    try {
      scrollParent.scrollTo({ top: 0, behavior });
    } catch {
      scrollParent.scrollTop = 0;
    }
    // iOS Safari safety fallback when smooth scroll isn't supported or scroll is stuck
    if (behavior === 'auto') {
      scrollParent.scrollTop = 0;
    }
  }

  if (typeof window !== 'undefined') {
    const winY =
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;
    if (!scrollParent || winY > 0) {
      try {
        window.scrollTo({ top: 0, behavior });
      } catch {
        window.scrollTo(0, 0);
      }
    }
  }
}

export const BackToTopButton: React.FC<BackToTopButtonProps> = ({
  isAr,
  className = '',
  compactBottom = false,
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <div
      className={`mt-8 pt-6 ${compactBottom ? 'pb-2' : 'pb-20 sm:pb-6'} px-12 sm:px-0 border-t border-slate-200/80 dark:border-white/10 flex justify-center ${className}`}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => scrollPageToTop(buttonRef.current)}
        aria-label={isAr ? 'العودة للأعلى' : 'Back to Top'}
        className="group w-full sm:w-auto sm:min-w-[210px] inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl bg-white dark:bg-[#131B2E] border border-teal-500/30 dark:border-teal-400/25 hover:border-teal-600/60 dark:hover:border-teal-400/55 hover:bg-teal-50/70 dark:hover:bg-teal-500/10 text-[#0F2B46] dark:text-teal-200 text-xs sm:text-sm font-bold shadow-xs transition-all duration-200 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
      >
        <span className="w-7 h-7 rounded-xl bg-teal-500/10 dark:bg-teal-400/15 text-teal-700 dark:text-teal-300 group-hover:bg-teal-600 group-hover:text-white inline-flex items-center justify-center shrink-0 transition-colors">
          <ArrowUp className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </span>
        <span>{isAr ? 'العودة للأعلى' : 'Back to Top'}</span>
      </button>
    </div>
  );
};
