import React from 'react';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  FlaskConical,
  Activity,
  Layers,
  Sparkles,
  ShieldCheck,
  BookOpen,
  Cpu,
  Flame,
  CheckCircle2,
  Box,
  Award,
} from 'lucide-react';
import { NumberTicker, SpotlightCard } from './MotionPrimitives';
import { useResponsiveViewport } from '../hooks/useResponsiveViewport';

interface LandingViewProps {
  onStartSimulation: () => void;
  language: 'ar' | 'en';
}

export const LandingView: React.FC<LandingViewProps> = React.memo(({
  onStartSimulation,
  language,
}) => {
  const isAr = language === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const { isMobile } = useResponsiveViewport();

  return (
    <div className="relative z-10 w-full min-h-full flex flex-col justify-between px-4 sm:px-6 lg:px-8 pt-2 sm:pt-5 pb-4 sm:pb-8 max-w-7xl mx-auto transition-colors duration-200">

      {/* Hero Header Section */}
      <div className="flex-1 flex flex-col items-center justify-center text-center max-w-3xl mx-auto w-full py-1 sm:py-3">

        {/* Hero Core Block with Centered Biotech Emblem Watermark */}
        <div className="relative isolate flex flex-col items-center w-full py-2.5 sm:py-7">
          <img
            src="/biotech-emblem.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[270px] sm:w-[370px] max-w-[88vw] aspect-square object-contain pointer-events-none select-none z-0 bg-transparent border-0 opacity-[0.14] mix-blend-multiply dark:opacity-[0.13] dark:mix-blend-screen [mask-image:radial-gradient(circle,black_50%,transparent_74%)] [-webkit-mask-image:radial-gradient(circle,black_50%,transparent_74%)]"
          />

          {/* Clean typographic kicker harmonized with emblem */}
          <p className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2 text-[11.5px] sm:text-[13px] font-semibold text-teal-800 dark:text-teal-300 tracking-tight mb-2 sm:mb-3.5 clinical-stagger-item">
            <Sparkles className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400 shrink-0" />
            <span>
              {isAr
                ? 'المنصة التعليمية التفاعلية ثلاثية الأبعاد للأجهزة والمختبرات'
                : 'Interactive 3D Spatial Laboratory & Analytical Encyclopedia'}
            </span>
          </p>

          {/* Headline */}
          <h1
            className="relative z-10 text-[1.72rem] sm:text-5xl lg:text-[3.4rem] font-black text-[#0f172a] dark:text-white tracking-tight leading-[1.2] sm:leading-[1.22] mb-2.5 sm:mb-4 clinical-stagger-item [text-wrap:balance]"
            style={{ '--stagger-index': 1 } as React.CSSProperties}
          >
            {isAr ? (
              <>
                استكشف المختبرات الحقيقية <br />
                <span className="bg-gradient-to-r from-[#0C4A6E] via-teal-700 to-cyan-600 dark:from-sky-400 dark:via-teal-300 dark:to-cyan-300 bg-clip-text text-transparent">
                  وتشريح الأجهزة بتقنية 3D
                </span>
              </>
            ) : (
              <>
                Explore Real Laboratories <br />
                <span className="bg-gradient-to-r from-[#0C4A6E] via-teal-700 to-cyan-600 dark:from-sky-400 dark:via-teal-300 dark:to-cyan-300 bg-clip-text text-transparent">
                  & 3D Instrument Anatomy
                </span>
              </>
            )}
          </h1>

          {/* Subtitle */}
          <p
            className="relative z-10 text-[13px] sm:text-base lg:text-lg font-medium text-[#334155] dark:text-slate-200 max-w-2xl leading-[1.55] sm:leading-relaxed mb-4 sm:mb-7 clinical-stagger-item"
            style={{ '--stagger-index': 2 } as React.CSSProperties}
          >
            {isAr
              ? 'بوابتك البصرية المتخصصة لمحاكاة المختبرات من الداخل وفق دساتير الأدوية العالمية (USP / EP / ISO). صُممت لطلاب الكليات العلمية، فنيي الرقابة النوعية (QC/QA)، وعشاق التقنيات التحليلية الطبية.'
              : 'Your spatial visual gateway to inside laboratories engineered under USP, EP, and ISO 17025 standards. Built for science students, QC/QA professionals, and analytical instrumentation specialists.'}
          </p>

          {/* Primary Action Button */}
          <div
            className="relative z-10 flex items-center justify-center w-full sm:w-auto clinical-stagger-item"
            style={{ '--stagger-index': 3 } as React.CSSProperties}
          >
            <button
              data-tour="landing-3d-start"
              onClick={onStartSimulation}
              className="adaptive-hover-btn shiny-spec-badge w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-2xl bg-gradient-to-r from-[#0B3C5D] via-sky-700 to-teal-600 hover:from-[#0E4D75] hover:via-sky-600 hover:to-teal-500 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-teal-900/20 dark:shadow-teal-500/15 border border-cyan-400/20 flex items-center justify-center gap-2.5 transition-all cursor-pointer"
            >
              <span>{isAr ? 'ابدأ الجولة المخبرية التفاعلية' : 'Enter 3D Laboratory Simulation'}</span>
              <Arrow className="w-5 h-5 shrink-0" />
            </button>
          </div>
        </div>

        {/* Key Compendial Metrics */}
        <div data-tour="landing-metrics" className="relative z-10 grid grid-cols-3 gap-2 sm:gap-5 mt-3 sm:mt-6 w-full max-w-2xl text-center">
          <SpotlightCard
            staggerIndex={2}
            spotlightColor="rgba(2, 132, 199, 0.12)"
            spotlightBorderColor="rgba(56, 189, 248, 0.45)"
            className="adaptive-hover-card flex flex-col items-center justify-center bg-white/85 dark:bg-[#0E1729]/85 border border-slate-200/80 dark:border-teal-400/15 shadow-sm shadow-slate-900/5 dark:shadow-black/25 rounded-2xl p-2.5 sm:p-4"
          >
            <span className="block whitespace-nowrap text-lg sm:text-2xl font-black text-sky-700 dark:text-sky-400 font-mono tabular-nums leading-tight">
              <NumberTicker value={129} durationMs={720} />
            </span>
            <span className="block text-[10.5px] sm:text-xs text-[#334155] dark:text-slate-300 font-medium leading-tight mt-0.5">
              {isAr ? 'جهاز تفاعلي 3D' : 'Interactive 3D Devices'}
            </span>
          </SpotlightCard>

          <SpotlightCard
            staggerIndex={3}
            spotlightColor="rgba(20, 184, 166, 0.12)"
            spotlightBorderColor="rgba(45, 212, 191, 0.45)"
            className="adaptive-hover-card flex flex-col items-center justify-center bg-white/85 dark:bg-[#0E1729]/85 border border-slate-200/80 dark:border-teal-400/15 shadow-sm shadow-slate-900/5 dark:shadow-black/25 rounded-2xl p-2.5 sm:p-4"
          >
            <span className="block whitespace-nowrap text-lg sm:text-2xl font-black text-teal-600 dark:text-teal-400 font-mono tabular-nums leading-tight">
              <NumberTicker value={34} durationMs={650} />
            </span>
            <span className="block text-[10.5px] sm:text-xs text-[#334155] dark:text-slate-300 font-medium leading-tight mt-0.5">
              {isAr ? 'غرفة مخبرية 3D' : '3D Lab Rooms'}
            </span>
          </SpotlightCard>

          <SpotlightCard
            staggerIndex={4}
            spotlightColor="rgba(14, 116, 144, 0.12)"
            spotlightBorderColor="rgba(34, 211, 238, 0.42)"
            className="adaptive-hover-card flex flex-col items-center justify-center bg-white/85 dark:bg-[#0E1729]/85 border border-slate-200/80 dark:border-teal-400/15 shadow-sm shadow-slate-900/5 dark:shadow-black/25 rounded-2xl p-2.5 sm:p-4"
          >
            <span className="shiny-spec-badge inline-flex items-center justify-center whitespace-nowrap px-1 sm:px-2 py-0.5 rounded-lg text-[13px] min-[390px]:text-[15px] sm:text-lg lg:text-xl font-black text-amber-600 dark:text-amber-400 font-mono tabular-nums leading-tight">
              USP / ISO
            </span>
            <span className="block text-[10.5px] sm:text-xs text-[#334155] dark:text-slate-300 font-medium leading-tight mt-0.5">
              {isAr ? 'مرجعية عالمية' : 'Global Standards'}
            </span>
          </SpotlightCard>
        </div>

        {/* Slot reserved for optional lightweight static 2-WebP instrument preview strip (zero WebGL/Three.js) */}
      </div>

      {/* Sector Preview Cards (Desktop only: hidden on Mobile <= 768px) */}
      {!isMobile && (
        <div className="mt-8 sm:mt-10 pt-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {isAr ? 'القطاعات المخبرية المتاحة في المنصة' : 'Available Laboratory Sectors'}
            </h2>
            <button
              onClick={onStartSimulation}
              className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>{isAr ? 'عرض الكل' : 'View all'}</span>
              <Arrow className="w-3.5 h-3.5" />
            </button>
          </div>

          <div data-tour="landing-sectors" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* 1. Chemical Lab */}
            <SpotlightCard
              staggerIndex={0}
              spotlightColor="rgba(2, 132, 199, 0.14)"
              spotlightBorderColor="rgba(56, 189, 248, 0.45)"
              onClick={onStartSimulation}
              className="adaptive-hover-card group p-4 rounded-2xl bg-white/85 dark:bg-[#0E1729]/85 border border-slate-200/80 dark:border-teal-400/15 hover:border-sky-500/45 dark:hover:border-sky-400/45 shadow-xs hover:shadow-md shadow-slate-900/5 transition cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <FlaskConical className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-1">
                {isAr ? 'المختبرات الكيميائية' : 'Chemical Laboratories'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                {isAr
                  ? 'الكروماتوغرافيا السائلة والغازية، غرف التحضير والموازين الدقيقة، ودراسات الثبات.'
                  : 'Liquid and gas chromatography, sample prep, analytical balance rooms, and stability testing.'}
              </p>
            </SpotlightCard>

            {/* 2. Physical Testing Lab */}
            <SpotlightCard
              staggerIndex={1}
              spotlightColor="rgba(13, 148, 136, 0.14)"
              spotlightBorderColor="rgba(45, 212, 191, 0.45)"
              onClick={onStartSimulation}
              className="adaptive-hover-card group p-4 rounded-2xl bg-white/85 dark:bg-[#0E1729]/85 border border-slate-200/80 dark:border-teal-400/15 hover:border-teal-500/45 dark:hover:border-teal-400/45 shadow-xs hover:shadow-md shadow-slate-900/5 transition cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-1">
                {isAr ? 'المختبرات الفيزيائية' : 'Physical Testing Labs'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                {isAr
                  ? 'فحوصات الذوبان، الصلابة، التفتت، اللزوجة، والكثافة وفق المعايير الدستورية.'
                  : 'Dissolution, tablet hardness, friability, viscosity, and density tests under EP/USP.'}
              </p>
            </SpotlightCard>

            {/* 3. Microbiology Lab */}
            <SpotlightCard
              staggerIndex={2}
              spotlightColor="rgba(16, 185, 129, 0.14)"
              spotlightBorderColor="rgba(52, 211, 153, 0.45)"
              onClick={onStartSimulation}
              className="adaptive-hover-card group p-4 rounded-2xl bg-white/85 dark:bg-[#0E1729]/85 border border-slate-200/80 dark:border-teal-400/15 hover:border-emerald-500/45 dark:hover:border-emerald-400/45 shadow-xs hover:shadow-md shadow-slate-900/5 transition cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-1">
                {isAr ? 'مختبرات الأحياء الدقيقة' : 'Microbiology Labs'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                {isAr
                  ? 'غرف العقامة، أجهزة التعقيم، غرف الحواضن، واختبارات التلوث الجرثومي BSL-2.'
                  : 'Sterility rooms, autoclaves, incubation chambers, and BSL-2 bio-burden testing.'}
              </p>
            </SpotlightCard>

            {/* 4. Advanced Medical & Analytical */}
            <SpotlightCard
              staggerIndex={3}
              spotlightColor="rgba(99, 102, 241, 0.15)"
              spotlightBorderColor="rgba(129, 140, 248, 0.48)"
              onClick={onStartSimulation}
              className="adaptive-hover-card group p-4 rounded-2xl bg-white/85 dark:bg-[#0E1729]/85 border border-slate-200/80 dark:border-teal-400/15 hover:border-indigo-500/45 dark:hover:border-indigo-400/45 shadow-xs hover:shadow-md shadow-slate-900/5 transition cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-1">
                {isAr ? 'الأجهزة الطبية والتحاليل الوراثية' : 'Medical Devices & Genetic Diagnostics'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed break-words">
                {isAr
                  ? 'العمليات والعناية المشددة، المخبر الهرموني، ومخابر الوراثة والبيولوجيا الجزيئية (PCR / qPCR / الفصل الكهربائي).'
                  : 'OR/ICU critical care, hormone CLIA labs, and Genetics & Molecular Biology PCR/Electrophoresis.'}
              </p>
            </SpotlightCard>
          </div>
        </div>
      )}

      {/* Compact Designer Signature Badge */}
      <footer
        data-testid="designer-signature-card"
        className="mt-3 sm:mt-7 mb-14 sm:mb-0 flex flex-col items-center gap-1.5 w-full"
      >
        <div className="inline-flex max-w-full rounded-2xl p-[1px] bg-gradient-to-r from-[#0B3C5D]/35 via-teal-500/50 to-cyan-500/35 shadow-sm shadow-teal-900/10">
          <div className="rounded-[15px] bg-white/90 dark:bg-[#0E1729]/90 px-4 py-2 flex flex-col items-center text-center gap-0.5">
            <div className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-xs sm:text-[13px] leading-snug">
              <span className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-300 font-bold">
                <Award className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                <span>{isAr ? 'مصمم الموقع' : 'Website Designer'}</span>
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600 font-bold">·</span>
              <span className="font-black text-slate-900 dark:text-white tracking-tight">
                {isAr ? 'المهندس محمد فاتح مكتبي' : 'Eng. Mohammad Fateh Maktabi'}
              </span>
            </div>

            <p className="text-[10.5px] sm:text-xs font-medium text-slate-600 dark:text-slate-300 leading-tight">
              {isAr
                ? 'إجازة في الهندسة التقنية - تقانات حيوية'
                : 'B.Sc. in Technical Engineering - Biotechnology'}
            </p>
          </div>
        </div>
        <p className="text-[11px] leading-snug text-slate-500 dark:text-slate-400 text-center max-w-lg px-2">
          {isAr
            ? 'منصة تعليمية مرجعية — لا تغني عن أدلة التشغيل الرسمية أو نصوص الدساتير المعتمدة.'
            : 'Educational reference tool — does not replace official OEM manuals or pharmacopoeial monographs.'}
        </p>
      </footer>
    </div>
  );
});
