import React from 'react';

interface SkeletonProps {
  label?: string;
  compact?: boolean;
  fullHeight?: boolean;
}

export const ViewSkeleton: React.FC<SkeletonProps> = React.memo(({ label, fullHeight = false }) => (
  <div
    className={`w-full max-w-5xl mx-auto px-4 py-6 space-y-5 animate-pulse ${
      fullHeight ? 'min-h-[65vh] flex flex-col justify-center' : ''
    }`}
    aria-busy="true"
  >
    <div className="p-6 rounded-3xl bg-white/80 dark:bg-[#131B2E]/80 border border-[#E2E8F0] dark:border-[#1E293B] space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-teal-500/15" />
        <div className="space-y-2 flex-1 max-w-md">
          <div className="h-3 w-28 rounded-md bg-slate-200 dark:bg-slate-800" />
          <div className="h-5 w-3/4 rounded-lg bg-slate-200 dark:bg-slate-700" />
        </div>
      </div>
      <div className="h-3 w-full max-w-xl rounded-md bg-slate-200/80 dark:bg-slate-800/80" />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[0, 1, 2, 3].map((idx) => (
        <div
          key={idx}
          className="h-40 rounded-3xl bg-white/75 dark:bg-[#131B2E]/75 border border-[#E2E8F0] dark:border-[#1E293B] p-5 space-y-3"
        >
          <div className="h-4 w-2/3 rounded-md bg-slate-200 dark:bg-slate-700" />
          <div className="h-3 w-full rounded-md bg-slate-200/75 dark:bg-slate-800/80" />
          <div className="h-3 w-4/5 rounded-md bg-slate-200/75 dark:bg-slate-800/80" />
        </div>
      ))}
    </div>

    {label && (
      <div className="text-center text-[11px] font-mono font-bold tracking-wider text-slate-400 dark:text-slate-500">
        {label}
      </div>
    )}
  </div>
));

export const PanelSkeleton: React.FC<SkeletonProps> = React.memo(({ label, compact = false }) => (
  <div
    className={`w-full rounded-3xl bg-white/80 dark:bg-[#131B2E]/80 border border-[#E2E8F0] dark:border-[#1E293B] flex flex-col items-center justify-center gap-3 ${
      compact ? 'min-h-[220px] p-5' : 'min-h-[360px] p-8'
    }`}
    aria-busy="true"
  >
    <div className="w-8 h-8 rounded-full border-2 border-teal-500 border-t-transparent animate-spin" />
    {label && (
      <span className="text-xs font-mono font-bold tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </span>
    )}
  </div>
));

export const Modal3DSkeleton: React.FC<{ isAr?: boolean }> = React.memo(({ isAr = true }) => (
  <div
    className="w-full h-full min-h-[380px] flex flex-col items-center justify-center gap-3 bg-[#F4F7F9] dark:bg-[#090D16] bg-blueprint-dots"
    aria-busy="true"
  >
    <div className="w-10 h-10 rounded-full border-3 border-teal-500 border-t-transparent animate-spin" />
    <span className="text-xs font-mono font-bold tracking-wider text-slate-500 dark:text-slate-400">
      {isAr ? 'جاري تهيئة المحرك ثلاثي الأبعاد 3D...' : 'INITIALIZING 3D WEBGL ENGINE...'}
    </span>
  </div>
));
