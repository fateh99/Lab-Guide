import React from 'react';
import { AlertTriangle, RotateCw, Trash2 } from 'lucide-react';
import { safeLocalStorage } from '../utils/safeStorage';
import {
  clearCachesAndReload,
  isChunkLoadError,
  trySafeChunkReload,
} from '../utils/chunkRecovery';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  isDarkMode: boolean;
}

function detectSafeDarkMode(): boolean {
  try {
    if (typeof document !== 'undefined' && document.documentElement) {
      if (document.documentElement.classList.contains('dark')) {
        return true;
      }
      if (document.documentElement.getAttribute('data-theme') === 'light') {
        return false;
      }
    }
    if (typeof window !== 'undefined') {
      try {
        const saved = safeLocalStorage.getItem('lab_guide_theme_mode');
        if (saved === 'dark') return true;
        if (saved === 'light') return false;
      } catch {
        // Ignore blocked storage in strict privacy / sandboxed WebViews
      }
      try {
        if (typeof window.matchMedia === 'function') {
          return window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
      } catch {
        // Ignore matchMedia errors
      }
    }
  } catch {
    // Fallback safely
  }
  return true;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      isDarkMode: detectSafeDarkMode(),
    };
  }

  static getDerivedStateFromError(_error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      isDarkMode: detectSafeDarkMode(),
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    try {
      console.error('Digital Lab ErrorBoundary caught an unexpected error:', error, errorInfo);
    } catch {
      // No-op if console is restricted
    }
    if (isChunkLoadError(error)) {
      trySafeChunkReload();
    }
  }

  handleClearCacheAndReload = (): void => {
    void clearCachesAndReload();
  };

  handleReload = (): void => {
    try {
      if (typeof window !== 'undefined' && window.location) {
        window.location.reload();
      }
    } catch {
      try {
        if (typeof window !== 'undefined' && window.location) {
          window.location.href = window.location.href;
        }
      } catch {
        // Ignore fallback failure
      }
    }
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isDark = this.state.isDarkMode;

    return (
      <div
        dir="rtl"
        lang="ar"
        className={`fixed inset-0 w-full min-h-[100dvh] flex items-center justify-center p-4 sm:p-6 transition-colors duration-200 ${
          isDark ? 'bg-[#090D16] text-slate-100' : 'bg-[#F4F7F9] text-slate-900'
        }`}
      >
        <div
          className={`w-full max-w-md rounded-2xl border p-6 sm:p-8 shadow-xl text-center ${
            isDark
              ? 'bg-[#131B2E] border-slate-800 shadow-black/40'
              : 'bg-white border-slate-200 shadow-slate-200/70'
          }`}
        >
          <div
            className={`mx-auto mb-5 w-14 h-14 rounded-2xl flex items-center justify-center border ${
              isDark
                ? 'bg-amber-500/10 border-amber-500/25 text-amber-400'
                : 'bg-amber-50 border-amber-200 text-amber-600'
            }`}
          >
            <AlertTriangle className="w-7 h-7" />
          </div>

          <h1
            className={`text-lg sm:text-xl font-bold leading-snug mb-2.5 ${
              isDark ? 'text-slate-100' : 'text-slate-900'
            }`}
          >
            حدث خطأ غير متوقع أثناء تحميل المخبر الرقمي
          </h1>

          <p
            className={`text-sm leading-relaxed mb-6 ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            نعتذر عن هذا الخلل التقني العابر. يمكنك إعادة تحميل الصفحة الآن لاستعادة عمل المخبر بسلاسة.
          </p>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={this.handleReload}
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl font-bold text-sm text-white bg-teal-600 hover:bg-teal-500 active:scale-[0.99] transition-all shadow-md shadow-teal-600/20 cursor-pointer"
            >
              <RotateCw className="w-4 h-4" />
              <span>إعادة تحميل الصفحة (Reload)</span>
            </button>
            <button
              type="button"
              onClick={this.handleClearCacheAndReload}
              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs border transition-colors cursor-pointer ${
                isDark
                  ? 'border-slate-700 text-slate-300 hover:bg-slate-800/70'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>مسح الذاكرة المؤقتة وإعادة المحاولة (Reset Cache)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
