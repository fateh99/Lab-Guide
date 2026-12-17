import React, { useState, useMemo, useCallback, Suspense, lazy } from 'react';
import {
  Layers,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  BookOpen,
  Sparkles,
  Scale,
  ExternalLink,
  Play,
  ArrowRight,
  ArrowLeft,
  X,
  CheckCircle2,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import { Instrument, CategoryTheme } from '../types/models';
import { isPlayableInLabCraft, getLabCraftSimulationUrl } from '../config/labcraftLink';
import { getLazyIsometricSvgComponent } from './isometric/isometricRegistry';
import { resolveModuleDetails, type IsoModuleSpec } from './isometric/types';

// Lazy-loaded overview, comparison, and AI modals (fetched strictly when opened)
const HplcOverviewModal = lazy(() =>
  import('./HplcOverviewModal').then((m) => ({ default: m.HplcOverviewModal }))
);
const UhplcOverviewModal = lazy(() =>
  import('./UhplcOverviewModal').then((m) => ({ default: m.UhplcOverviewModal }))
);
const HplcVsUhplcComparisonModal = lazy(() =>
  import('./HplcVsUhplcComparisonModal').then((m) => ({ default: m.HplcVsUhplcComparisonModal }))
);
const GcOverviewModal = lazy(() =>
  import('./GcOverviewModal').then((m) => ({ default: m.GcOverviewModal }))
);
const IcOverviewModal = lazy(() =>
  import('./IcOverviewModal').then((m) => ({ default: m.IcOverviewModal }))
);
const IcpOverviewModal = lazy(() =>
  import('./IcpOverviewModal').then((m) => ({ default: m.IcpOverviewModal }))
);
const UvVisOverviewModal = lazy(() =>
  import('./UvVisOverviewModal').then((m) => ({ default: m.UvVisOverviewModal }))
);
const FtirOverviewModal = lazy(() =>
  import('./FtirOverviewModal').then((m) => ({ default: m.FtirOverviewModal }))
);
const AasOverviewModal = lazy(() =>
  import('./AasOverviewModal').then((m) => ({ default: m.AasOverviewModal }))
);
const RamanOverviewModal = lazy(() =>
  import('./RamanOverviewModal').then((m) => ({ default: m.RamanOverviewModal }))
);
const PhysicalTestingOverviewModal = lazy(() =>
  import('./PhysicalTestingOverviewModal').then((m) => ({ default: m.PhysicalTestingOverviewModal }))
);
const BalanceOverviewModal = lazy(() =>
  import('./BalanceOverviewModal').then((m) => ({ default: m.BalanceOverviewModal }))
);
const SamplePrepOverviewModal = lazy(() =>
  import('./SamplePrepOverviewModal').then((m) => ({ default: m.SamplePrepOverviewModal }))
);
const AiLabSpecialistModal = lazy(() =>
  import('./AiLabSpecialistModal').then((m) => ({ default: m.AiLabSpecialistModal }))
);

interface IsometricInstrumentViewerProps {
  instrument?: Instrument;
  allInstruments?: Instrument[];
  theme: CategoryTheme;
  isArabic: boolean;
  isDarkMode?: boolean;
  onEnterStructuralView: () => void;
  onSelectInstrument?: (id: string) => void;
  onOpenAdmin?: () => void;
}

const BALANCE_IDS = new Set([
  'generic_analytical_balance',
  'generic_micro_balance',
  'generic_precision_top_loading_balance',
  'generic_moisture_analyzer_balance',
  'generic_gravimetric_diluter',
  'generic_calibration_weights',
]);

const PHYSICAL_TESTING_IDS = new Set([
  'generic_dissolution',
  'generic_hardness',
  'generic_viscometer',
  'generic_particle_size',
  'generic_disintegration',
  'generic_friability',
  'generic_density_refractometer',
  'generic_melting_point',
  'generic_weight_variation_balance',
  'generic_media_degasser',
  'generic_polarimeter',
  'generic_tapped_density_sieve',
  'generic_vacuum_leak_tester',
]);

const SvgLoadingFallback: React.FC<{ isArabic: boolean }> = ({ isArabic }) => (
  <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-500 dark:text-slate-400">
    <div className="w-8 h-8 rounded-full border-2 border-teal-500/30 border-t-teal-600 animate-spin" />
    <span className="text-xs font-medium">
      {isArabic ? 'جاري تحميل المخطط الهندسي...' : 'Loading isometric blueprint...'}
    </span>
  </div>
);

export const IsometricInstrumentViewer: React.FC<IsometricInstrumentViewerProps> = ({
  instrument,
  theme,
  isArabic,
  isDarkMode = false,
  onEnterStructuralView,
  onSelectInstrument,
}) => {
  const instrumentId = instrument?.id || 'generic_hplc';
  const [isExploded, setIsExploded] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(1);
  const [modules, setModules] = useState<IsoModuleSpec[]>([]);
  const [selectedModule, setSelectedModule] = useState<IsoModuleSpec | null>(null);

  const [showOverviewModal, setShowOverviewModal] = useState<boolean>(false);
  const [showComparisonModal, setShowComparisonModal] = useState<boolean>(false);
  const [showAiSpecialist, setShowAiSpecialist] = useState<boolean>(false);

  const LazyBlueprintSvg = useMemo(
    () => getLazyIsometricSvgComponent(instrumentId),
    [instrumentId]
  );

  const handleModulesReady = useCallback((loadedModules: IsoModuleSpec[]) => {
    setModules(loadedModules);
    setSelectedModule((prev) => {
      if (!prev) return null;
      return loadedModules.find((m) => m.id === prev.id) || null;
    });
  }, []);

  const handleSelectModule = useCallback((mod: IsoModuleSpec) => {
    setSelectedModule((prev) => (prev?.id === mod.id ? null : mod));
  }, []);

  const resolvedDetails = useMemo(
    () => (selectedModule ? resolveModuleDetails(selectedModule, instrument) : null),
    [selectedModule, instrument]
  );

  const handleZoomIn = () => setZoom((z) => Math.min(1.55, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.8, Number((z - 0.15).toFixed(2))));
  const handleResetView = () => {
    setZoom(1);
    setIsExploded(false);
    setSelectedModule(null);
  };

  const title = isArabic
    ? instrument?.nameAr || 'جهاز تحليل مخبري'
    : instrument?.nameEn || 'Analytical Instrument';
  const technique = isArabic
    ? instrument?.techniqueAr || ''
    : instrument?.techniqueEn || '';

  const showHplcCompare = instrumentId === 'generic_hplc' || instrumentId === 'generic_uhplc';
  const playableLabCraft = Boolean(instrument?.id && isPlayableInLabCraft(instrument.id));

  const renderOverviewModal = () => {
    if (!showOverviewModal) return null;
    switch (instrumentId) {
      case 'generic_gc':
        return (
          <GcOverviewModal
            isOpen={showOverviewModal}
            onClose={() => setShowOverviewModal(false)}
            isArabic={isArabic}
            isDarkMode={isDarkMode}
            theme={theme}
          />
        );
      case 'generic_ic':
        return (
          <IcOverviewModal
            isOpen={showOverviewModal}
            onClose={() => setShowOverviewModal(false)}
            isArabic={isArabic}
            isDarkMode={isDarkMode}
            theme={theme}
          />
        );
      case 'generic_icp':
        return (
          <IcpOverviewModal
            isOpen={showOverviewModal}
            onClose={() => setShowOverviewModal(false)}
            isArabic={isArabic}
            isDarkMode={isDarkMode}
            theme={theme}
          />
        );
      case 'generic_uhplc':
        return (
          <UhplcOverviewModal
            isOpen={showOverviewModal}
            onClose={() => setShowOverviewModal(false)}
            isArabic={isArabic}
            isDarkMode={isDarkMode}
            theme={theme}
            onOpenComparison={() => setShowComparisonModal(true)}
          />
        );
      case 'generic_uv_vis':
        return (
          <UvVisOverviewModal
            isOpen={showOverviewModal}
            onClose={() => setShowOverviewModal(false)}
            isArabic={isArabic}
            isDarkMode={isDarkMode}
            theme={theme}
          />
        );
      case 'generic_ftir':
        return (
          <FtirOverviewModal
            isOpen={showOverviewModal}
            onClose={() => setShowOverviewModal(false)}
            isArabic={isArabic}
            isDarkMode={isDarkMode}
            theme={theme}
          />
        );
      case 'generic_aas':
        return (
          <AasOverviewModal
            isOpen={showOverviewModal}
            onClose={() => setShowOverviewModal(false)}
            isArabic={isArabic}
            isDarkMode={isDarkMode}
            theme={theme}
          />
        );
      case 'generic_raman':
        return (
          <RamanOverviewModal
            isOpen={showOverviewModal}
            onClose={() => setShowOverviewModal(false)}
            isArabic={isArabic}
            isDarkMode={isDarkMode}
            theme={theme}
          />
        );
      case 'generic_hplc':
        return (
          <HplcOverviewModal
            isOpen={showOverviewModal}
            onClose={() => setShowOverviewModal(false)}
            isArabic={isArabic}
            isDarkMode={isDarkMode}
            theme={theme}
          />
        );
      default:
        if (BALANCE_IDS.has(instrumentId)) {
          return (
            <BalanceOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
              instrument={instrument}
            />
          );
        }
        if (PHYSICAL_TESTING_IDS.has(instrumentId)) {
          return (
            <PhysicalTestingOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
              instrumentId={instrumentId}
            />
          );
        }
        return (
          <SamplePrepOverviewModal
            isOpen={showOverviewModal}
            onClose={() => setShowOverviewModal(false)}
            isArabic={isArabic}
            isDarkMode={isDarkMode}
            theme={theme}
            instrumentId={instrumentId}
          />
        );
    }
  };

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      className="w-full h-full flex flex-col bg-[#F8FAFC] dark:bg-[#090D16] text-slate-900 dark:text-slate-100 overflow-hidden"
    >
      {/* TOP ENGINEERING TOOLBAR */}
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-3 sm:px-5 py-2.5 bg-white dark:bg-[#111827] border-b border-slate-200 dark:border-slate-800">
        {/* Title & Technique (Clean unboxed typography) */}
        <div className="min-w-0 flex items-center gap-2.5">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
            {title}
          </h3>
          {technique && (
            <span className="hidden md:inline text-xs text-slate-500 dark:text-slate-400 truncate max-w-[220px]">
              · {technique}
            </span>
          )}
        </div>

        {/* Functional Controls */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* GPU-Accelerated Explode View Toggle */}
          <button
            type="button"
            onClick={() => setIsExploded((v) => !v)}
            aria-pressed={isExploded}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isExploded
                ? 'bg-[#0D9488] text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-teal-950/50 hover:text-[#0D9488]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>
              {isExploded
                ? isArabic
                  ? 'تجميع الجهاز'
                  : 'Assemble View'
                : isArabic
                ? 'تفكيك الجهاز'
                : 'Explode View'}
            </span>
          </button>

          {/* Zoom Controls */}
          <div className="inline-flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 border border-slate-200/80 dark:border-slate-700">
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label={isArabic ? 'تصغير' : 'Zoom out'}
              className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-300">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label={isArabic ? 'تكبير' : 'Zoom in'}
              className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label={isArabic ? 'إعادة ضبط العرض' : 'Reset view'}
              className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:text-[#0D9488] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Overview Scientific Guide Modal */}
          <button
            type="button"
            onClick={() => setShowOverviewModal(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-[#0D9488] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {isArabic ? 'الدليل العلمي' : 'Guide'}
            </span>
          </button>

          {showHplcCompare && (
            <button
              type="button"
              onClick={() => setShowComparisonModal(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-[#0D9488] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Scale className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {isArabic ? 'HPLC مقابل UHPLC' : 'HPLC vs UHPLC'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowAiSpecialist(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-[#0D9488] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
            <span className="hidden lg:inline">
              {isArabic ? 'خبير الجهاز' : 'Specialist'}
            </span>
          </button>

          {/* Enter Structural Anatomy View */}
          <button
            type="button"
            onClick={onEnterStructuralView}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-teal-600 text-white hover:bg-slate-800 dark:hover:bg-teal-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{isArabic ? 'عرض الأجزاء والتشريح' : 'Inspect Components'}</span>
            {isArabic ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* MAIN ASYMMETRIC BLUEPRINT WORKSPACE */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        {/* LEFT / CENTER: ISOMETRIC 3D VECTOR BLUEPRINT STAGE */}
        <div
          onClick={() => setSelectedModule(null)}
          className="relative flex-1 min-h-[290px] sm:min-h-[340px] flex flex-col bg-[#F4F7F9] dark:bg-[#090D16] bg-blueprint-grid overflow-hidden"
        >
          {/* Subtle top-left helper instruction */}
          <div className="px-4 pt-3 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 pointer-events-none">
            <span>
              {isArabic
                ? 'انقر على أي وحدة في الرسم الهندسي لعرض شرحها ووظيفتها الدستورية'
                : 'Click any isometric assembly to inspect its engineering & compendial role'}
            </span>
            <span className="font-mono tabular-nums hidden sm:inline">
              {isExploded ? 'EXPLODED · 30° ISO' : 'ASSEMBLED · 30° ISO'}
            </span>
          </div>

          {/* Interactive SVG Container (Pure CSS GPU Zoom — zero RAF loops) */}
          <div className="flex-1 min-h-0 flex items-center justify-center p-2 sm:p-4 overflow-hidden">
            <div
              className="w-full h-full max-w-[680px] max-h-[460px] flex items-center justify-center"
              style={{
                transform: `scale(${zoom}) translate3d(0, 0, 0)`,
                transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                willChange: 'transform',
              }}
            >
              <Suspense fallback={<SvgLoadingFallback isArabic={isArabic} />}>
                <LazyBlueprintSvg
                  instrumentId={instrumentId}
                  isDarkMode={isDarkMode}
                  isExploded={isExploded}
                  selectedModuleId={selectedModule?.id || null}
                  onSelectModule={handleSelectModule}
                  onModulesReady={handleModulesReady}
                />
              </Suspense>
            </div>
          </div>

          {/* Interactive Module Selector Bar (fast one-tap selection on mobile & desktop) */}
          {modules.length > 0 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="shrink-0 px-3 sm:px-4 py-2.5 bg-white/90 dark:bg-[#111827]/90 border-t border-slate-200 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto"
            >
              {modules.map((mod) => {
                const active = selectedModule?.id === mod.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => handleSelectModule(mod)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                      active
                        ? 'bg-teal-50 dark:bg-teal-950/60 text-[#0D9488] dark:text-teal-300 border-[#0D9488]'
                        : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#0D9488]/60'
                    }`}
                  >
                    <span className="font-mono text-[10px] font-bold text-[#0D9488]">
                      {mod.code}
                    </span>
                    <span className="max-w-[140px] truncate">
                      {isArabic ? mod.nameAr : mod.nameEn}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT / BOTTOM: ENGINEERING & PHARMACOPOEIAL EXPLANATION CARD */}
        <aside className="w-full lg:w-[360px] xl:w-[390px] shrink-0 max-h-[42%] lg:max-h-none border-t lg:border-t-0 lg:border-s border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-y-auto">
          {resolvedDetails ? (
            <div className="p-4 sm:p-5 space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono font-bold text-[#0D9488] mb-0.5">
                    {resolvedDetails.module.code} · {isArabic ? 'وحدة رئيسية محددة' : 'Selected Assembly'}
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {isArabic ? resolvedDetails.titleAr : resolvedDetails.titleEn}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {isArabic ? resolvedDetails.titleEn : resolvedDetails.titleAr}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedModule(null)}
                  aria-label={isArabic ? 'إغلاق البطاقة' : 'Close panel'}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Engineering Explanation */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                  <Cpu className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>{isArabic ? 'الشرح الهندسي وآلية العمل' : 'Engineering Design & Mechanism'}</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {isArabic ? resolvedDetails.engineeringAr : resolvedDetails.engineeringEn}
                </p>
              </div>

              {/* Compendial / Pharmacopoeial Function */}
              <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>{isArabic ? 'الوظيفة الدستورية والتحليلية' : 'Pharmacopoeial & Analytical Role'}</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {isArabic ? resolvedDetails.compendialAr : resolvedDetails.compendialEn}
                </p>
              </div>

              {/* Technical Specs (Tabular Monospace) */}
              {resolvedDetails.specs.length > 0 && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {isArabic ? 'المواصفات التقنية الرئيسية' : 'Key Technical Parameters'}
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg">
                    {resolvedDetails.specs.map((sp, i) => (
                      <div key={i} className="px-3 py-2 flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-500 dark:text-slate-400">
                          {isArabic ? sp.labelAr : sp.labelEn}
                        </span>
                        <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100 text-end">
                          {isArabic ? sp.valueAr : sp.valueEn}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Compendial References (Unboxed clean metadata) */}
              {resolvedDetails.references.length > 0 && (
                <div className="pt-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {isArabic ? 'المرجع الدستوري: ' : 'Compendial Ref: '}
                  <span className="text-[#0D9488] font-semibold">
                    {resolvedDetails.references.join(' · ')}
                  </span>
                </div>
              )}

              {/* Deep Dive CTA */}
              <button
                type="button"
                onClick={onEnterStructuralView}
                className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold bg-[#0D9488] hover:bg-[#0F766E] text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>
                  {isArabic ? 'فتح التشريح التفصيلي والأعطال لهذا الجهاز' : 'Open Full Anatomy & Troubleshooting'}
                </span>
                {isArabic ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </div>
          ) : (
            <div className="p-4 sm:p-5 space-y-4">
              <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
                <div className="text-[11px] font-mono text-[#0D9488] font-semibold mb-1">
                  {isArabic ? 'مخطط هندسي منظور · 3D SVG' : 'Isometric Blueprint · 3D Vector'}
                </div>
                <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  {isArabic ? instrument?.descriptionAr : instrument?.descriptionEn}
                </p>
              </div>

              {/* Interactive Checklist of Modules */}
              {modules.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {isArabic
                      ? `الوحدات الرئيسية (${modules.length}) — اختر وحدة للشرح:`
                      : `Primary Assemblies (${modules.length}) — Click to inspect:`}
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                    {modules.map((mod) => (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setSelectedModule(mod)}
                        className="w-full px-3 py-2.5 text-start flex items-center justify-between gap-2 hover:bg-teal-50/60 dark:hover:bg-teal-950/30 transition-colors cursor-pointer"
                      >
                        <div className="min-w-0 flex items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#0D9488] shrink-0">
                            {mod.code}
                          </span>
                          <span className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                            {isArabic ? mod.nameAr : mod.nameEn}
                          </span>
                        </div>
                        {isArabic ? (
                          <ArrowLeft className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Workflow summary */}
              {((isArabic ? instrument?.workflowStepsAr : instrument?.workflowStepsEn)?.length ?? 0) > 0 && (
                <div className="pt-2 space-y-1.5">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {isArabic ? 'مسار التشغيل التحليلي' : 'Analytical Workflow'}
                  </div>
                  <ol className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    {(isArabic ? instrument!.workflowStepsAr : instrument!.workflowStepsEn)
                      .slice(0, 4)
                      .map((step, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" />
                          <span>{step}</span>
                        </li>
                      ))}
                  </ol>
                </div>
              )}

              {playableLabCraft && instrument?.id && (
                <a
                  href={getLabCraftSimulationUrl(instrument.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 rounded-lg text-xs font-semibold border border-[#0D9488]/40 text-[#0D9488] hover:bg-teal-50 dark:hover:bg-teal-950/40 transition-colors flex items-center justify-center gap-2"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>
                    {isArabic ? 'تدرّب عملياً على الجهاز (LabCraft)' : 'Launch Interactive Simulation (LabCraft)'}
                  </span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          )}
        </aside>
      </div>

      {/* LAZY MODALS (Mounted strictly when opened) */}
      {showOverviewModal && <Suspense fallback={null}>{renderOverviewModal()}</Suspense>}

      {showComparisonModal && (
        <Suspense fallback={null}>
          <HplcVsUhplcComparisonModal
            isOpen={showComparisonModal}
            onClose={() => setShowComparisonModal(false)}
            isArabic={isArabic}
            isDarkMode={isDarkMode}
            onSelectInstrument={onSelectInstrument}
          />
        </Suspense>
      )}

      {showAiSpecialist && (
        <Suspense fallback={null}>
          <AiLabSpecialistModal
            isOpen={showAiSpecialist}
            onClose={() => setShowAiSpecialist(false)}
            instrumentName={title}
            instrumentId={instrument?.id}
            isArabic={isArabic}
            accentColor={theme.accent}
          />
        </Suspense>
      )}
    </div>
  );
};
