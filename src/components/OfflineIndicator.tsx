import React, { useState, useEffect } from 'react';
import { WifiOff } from 'lucide-react';

interface OfflineIndicatorProps {
  language: 'ar' | 'en';
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = React.memo(({ language }) => {
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const goOffline = () => setIsOffline(true);
    const goOnline = () => setIsOffline(false);

    window.addEventListener('offline', goOffline);
    window.addEventListener('online', goOnline);
    return () => {
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('online', goOnline);
    };
  }, []);

  if (!isOffline) return null;

  const isAr = language === 'ar';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#090D16] dark:bg-[#131B2E] text-slate-100 border border-teal-500/40 shadow-lg text-xs font-semibold pointer-events-none"
    >
      <WifiOff className="w-3.5 h-3.5 text-amber-400 shrink-0" />
      <span>
        {isAr
          ? 'وضع عدم الاتصال — الأقسام المحمّلة سابقاً تعمل بسلاسة'
          : 'Offline mode — previously opened modules remain available'}
      </span>
    </div>
  );
});
