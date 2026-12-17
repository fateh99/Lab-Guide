import React, { useState } from 'react';
import { Download, Share, PlusSquare, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  language: 'ar' | 'en';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = React.memo(({ language }) => {
  const { isInstallable, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [showIOSModal, setShowIOSModal] = useState(false);

  // Never show once installed or running in standalone/APK mode
  if (isInstalled) return null;
  if (!isInstallable && !isIOS) return null;

  const isAr = language === 'ar';

  const handleClick = async () => {
    if (isInstallable) {
      await promptInstall();
    } else if (isIOS) {
      setShowIOSModal(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="adaptive-hover-btn flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-xl bg-teal-600/12 hover:bg-teal-600/20 dark:bg-teal-500/15 dark:hover:bg-teal-500/25 border border-teal-600/30 dark:border-teal-400/30 text-teal-700 dark:text-teal-300 text-[11px] font-bold transition cursor-pointer shrink-0"
        title={isAr ? 'تثبيت التطبيق على الجهاز' : 'Install Lab Guide App'}
        aria-label={isAr ? 'تثبيت التطبيق' : 'Install App'}
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span className="hidden sm:inline">{isAr ? 'تثبيت' : 'Install'}</span>
      </button>

      {showIOSModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/75"
          onClick={() => setShowIOSModal(false)}
        >
          <div
            className="relative w-full max-w-sm bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] rounded-2xl p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowIOSModal(false)}
              aria-label={isAr ? 'إغلاق' : 'Close'}
              className="absolute top-3.5 left-3.5 p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
              {isAr ? 'تثبيت Lab Guide على آيفون / آيباد' : 'Install Lab Guide on iOS'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
              {isAr
                ? 'أضف التطبيق إلى الشاشة الرئيسية لتجربة كاملة وسريعة بدون شريط المتصفح:'
                : 'Add Lab Guide to your Home Screen for fast, full-screen access:'}
            </p>

            <ol className="space-y-2.5 text-xs text-slate-700 dark:text-slate-200 mb-4">
              <li className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-teal-500/15 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                  <Share className="w-3.5 h-3.5" />
                </span>
                <span>
                  {isAr
                    ? '1. اضغط على زر المشاركة (Share) في شريط Safari.'
                    : '1. Tap the Share button in Safari.'}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-teal-500/15 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                  <PlusSquare className="w-3.5 h-3.5" />
                </span>
                <span>
                  {isAr
                    ? '2. اختر "إضافة إلى الشاشة الرئيسية" ثم اضغط إضافة.'
                    : '2. Select "Add to Home Screen" and tap Add.'}
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSModal(false)}
              className="w-full py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs transition cursor-pointer"
            >
              {isAr ? 'حسناً' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
});
